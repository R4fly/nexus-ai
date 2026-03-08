"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Send, Loader2 } from "lucide-react";
import { useChatStore } from "@/lib/store/chatStore";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";
import { v4 as uuidv4 } from "uuid";

const chatSchema = z.object({
  message: z
    .string()
    .max(4000, "Message is too long (max 4000 characters)"),
});

type ChatFormData = z.infer<typeof chatSchema>;

export function ChatInput() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentBotMessageId, setCurrentBotMessageId] = useState<string | null>(null);
  const {
    addMessage,
    setLoading,
    updateLastBotMessage,
    setError,
    modelParams,
    saveToMongoDB,
  } = useChatStore();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ChatFormData>({
    resolver: zodResolver(chatSchema),
  });

  const onSubmit = async (data: ChatFormData) => {
    if (!data.message.trim()) return;

    setIsSubmitting(true);
    setLoading(true);
    setError(null);

    const userMessage = {
      id: uuidv4(),
      role: "user" as const,
      content: data.message.trim(),
      timestamp: new Date(),
    };

    // Add user message to store
    addMessage(userMessage);

    // Reset form
    reset();

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [userMessage],
          modelParams,
          saveToMongoDB,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Create placeholder for bot message
      const botMessageId = uuidv4();
      setCurrentBotMessageId(botMessageId);
      
      addMessage({
        id: botMessageId,
        role: "assistant",
        content: "",
        timestamp: new Date(),
      });

      // Read the stream
      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) {
        throw new Error("No response body");
      }

      let done = false;
      let accumulatedContent = "";

      while (!done) {
        const { value, done: readerDone } = await reader.read();
        done = readerDone;

        if (value) {
          const text = decoder.decode(value);
          const lines = text.split("\n").filter((line) => line.trim() !== "");

          for (const line of lines) {
            if (line.startsWith("data: ")) {
              try {
                const parsed = JSON.parse(line.slice(6));
                if (parsed.content !== undefined && parsed.content !== "") {
                  // Accumulate content instead of replacing
                  accumulatedContent += parsed.content;
                  updateLastBotMessage(accumulatedContent);
                }
                if (parsed.error) {
                  setError(parsed.error);
                }
                if (parsed.done) {
                  done = true;
                  setCurrentBotMessageId(null);
                }
              } catch (e) {
                // Skip invalid JSON
              }
            }
          }
        }
      }
    } catch (error) {
      console.error("Error sending message:", error);
      setError(
        error instanceof Error ? error.message : "Failed to send message"
      );
      setCurrentBotMessageId(null);
    } finally {
      setLoading(false);
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full">
      <div className="flex items-center gap-3 p-4 md:p-6">
        <div className="flex-1 relative">
          <textarea
            {...register("message")}
            placeholder="Type your message..."
            className={cn(
              "w-full h-[50px] md:h-[56px] px-4 py-3 pr-12 rounded-xl md:rounded-2xl resize-none",
              "bg-card/80 backdrop-blur-sm border-white/10",
              "focus-visible:ring-2 focus-visible:ring-primary/50",
              "placeholder:text-muted-foreground/70",
              "text-sm md:text-base leading-relaxed",
              "overflow-y-auto",
              "flex items-center",
              errors.message && "border-red-500"
            )}
            disabled={isSubmitting}
            rows={1}
            style={{ minHeight: "50px", maxHeight: "200px" }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(onSubmit)();
              }
            }}
            onInput={(e) => {
              const target = e.target as HTMLTextAreaElement;
              target.style.height = "auto";
              target.style.height = `${Math.min(target.scrollHeight, 200)}px`;
            }}
          />
          {errors.message && (
            <p className="absolute -top-6 left-0 text-xs text-red-500">
              {errors.message.message}
            </p>
          )}
        </div>
        <Button
          type="submit"
          size="icon"
          disabled={isSubmitting}
          className={cn(
            "h-[50px] w-[50px] md:h-[56px] md:w-[56px] rounded-xl md:rounded-2xl flex-shrink-0",
            "bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90",
            "transition-all duration-300 btn-glow",
            isSubmitting && "opacity-70 cursor-not-allowed"
          )}
        >
          {isSubmitting ? (
            <Loader2 className="h-6 w-6 animate-spin" />
          ) : (
            <Send className="h-6 w-6" />
          )}
        </Button>
      </div>
    </form>
  );
}
