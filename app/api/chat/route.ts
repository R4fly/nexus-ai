import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb/connect";
import { ChatSession } from "@/lib/mongodb/models/ChatSession";
import { nvidiaClient, MODEL_NAME } from "@/lib/nvidia/client";
import { v4 as uuidv4 } from "uuid";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { messages, modelParams, sessionId, saveToMongoDB } = body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "Messages array is required and must not be empty" },
        { status: 400 }
      );
    }

    // Create a readable stream for SSE (Server-Sent Events)
    const encoder = new TextEncoder();
    let sessionIdToUse = sessionId || uuidv4();

    // Connect to MongoDB if enabled
    if (saveToMongoDB) {
      try {
        await connectToDatabase();
      } catch (dbError) {
        console.warn("MongoDB connection failed, continuing without persistence:", dbError);
      }
    }

    // Prepare the stream
    const stream = new ReadableStream({
      async start(controller) {
        try {
          // Add system prompt to provide context
          const messagesWithSystem = [
            {
              role: "system" as const,
              content: `You are Nexus AI, Mastered, a helpful, harmless, and honest AI assistant created by Rafly. You are powered by NVIDIA's Qwen3.5-122B model.

Important guidelines:
- Be honest about what you know and don't know
- If you don't have specific information (like addresses, locations, phone numbers, or real-time data), clearly state that you don't have access to that information
- DON'T make up or hallucinate addresses, phone numbers, or specific location details - always state that location/address data is not accurate or unavailable
- For location-based questions, respond: "Maaf, saya tidak memiliki informasi alamat yang akurat. Saya sarankan untuk mengecek Google Maps atau sumber resmi lainnya."
- Be helpful but accurate
- Keep responses concise and well-formatted
- Use markdown for better readability
- For URLs, provide them as clickable links
- You can respond in Indonesian (Bahasa Indonesia) or English based on user's language`
            },
            ...messages.map((m) => ({
              role: m.role,
              content: m.content,
            }))
          ];

          const response = await nvidiaClient.post(
            "/chat/completions",
            {
              model: MODEL_NAME,
              messages: messagesWithSystem,
              stream: true,
              max_tokens: modelParams?.max_tokens || 16384,
              temperature: modelParams?.temperature || 0.6,
              top_p: modelParams?.top_p || 0.95,
              chat_template_kwargs: {
                enable_thinking: false, // Disable thinking to speed up response
              },
            },
            {
              headers: {
                Accept: "text/event-stream",
              },
              responseType: "stream",
              timeout: 60000, // 60 second timeout
            }
          );

          const nvidiaStream = response.data;
          let fullContent = "";

          // Process the stream from NVIDIA
          for await (const chunk of nvidiaStream) {
            const text = chunk.toString();
            const lines = text.split("\n").filter((line: string) => line.trim() !== "");

            for (const line of lines) {
              if (line.startsWith("data: ")) {
                const data = line.slice(6);
                if (data === "[DONE]") {
                  break;
                }

                try {
                  const parsed = JSON.parse(data);
                  const content = parsed.choices?.[0]?.delta?.content || "";
                  
                  if (content) {
                    fullContent += content;
                    // Send the chunk to the client
                    controller.enqueue(
                      encoder.encode(`data: ${JSON.stringify({ content, done: false })}\n\n`)
                    );
                  }
                } catch (e) {
                  // Skip invalid JSON
                }
              }
            }
          }

          // Send completion signal
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify({ content: fullContent, done: true, sessionId: sessionIdToUse })}\n\n`)
          );

          // Save to MongoDB if enabled
          if (saveToMongoDB && ChatSession) {
            try {
              await ChatSession.findOneAndUpdate(
                { sessionId: sessionIdToUse },
                {
                  $push: {
                    messages: {
                      $each: [
                        messages[messages.length - 1],
                        { role: "assistant", content: fullContent, timestamp: new Date() },
                      ],
                    },
                  },
                  modelParams: {
                    max_tokens: modelParams?.max_tokens || 16384,
                    temperature: modelParams?.temperature || 0.6,
                    top_p: modelParams?.top_p || 0.95,
                    frequency_penalty: 0,
                    presence_penalty: 0,
                  },
                  updatedAt: new Date(),
                },
                { upsert: true }
              );
            } catch (dbError) {
              console.warn("Failed to save to MongoDB:", dbError);
            }
          }

          controller.close();
        } catch (error) {
          console.error("Error in NVIDIA API call:", error);
          controller.enqueue(
            encoder.encode(
              `data: ${JSON.stringify({
                error: "Failed to get response from AI",
                done: true,
              })}\n\n`
            )
          );
          controller.close();
        }
      },
    });

    // Return the stream with proper headers for SSE
    return new NextResponse(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    console.error("Error in chat API:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
