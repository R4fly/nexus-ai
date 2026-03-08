"use client";

import { useState, useCallback } from "react";
import { useChatStore, Message } from "@/lib/store/chatStore";
import { v4 as uuidv4 } from "uuid";

interface UseChatStreamOptions {
  modelParams?: {
    max_tokens: number;
    temperature: number;
    top_p: number;
    frequency_penalty: number;
    presence_penalty: number;
  };
  saveToMongoDB?: boolean;
}

export function useChatStream(options: UseChatStreamOptions = {}) {
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const { addMessage, updateLastBotMessage, setLoading } = useChatStore();

  const sendMessage = useCallback(
    async (content: string) => {
      if (!content.trim()) return;

      setIsStreaming(true);
      setError(null);
      setLoading(true);

      const userMessage: Message = {
        id: uuidv4(),
        role: "user",
        content: content.trim(),
        timestamp: new Date(),
      };

      addMessage(userMessage);

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            messages: [userMessage],
            modelParams: options.modelParams,
            saveToMongoDB: options.saveToMongoDB,
          }),
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        // Create placeholder for bot message
        const botMessageId = uuidv4();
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
                  if (parsed.content !== undefined) {
                    updateLastBotMessage(parsed.content);
                  }
                  if (parsed.error) {
                    setError(parsed.error);
                  }
                } catch (e) {
                  // Skip invalid JSON
                }
              }
            }
          }
        }
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "Failed to send message";
        setError(errorMessage);
        console.error("Error in useChatStream:", err);
      } finally {
        setIsStreaming(false);
        setLoading(false);
      }
    },
    [addMessage, updateLastBotMessage, setLoading, options]
  );

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    sendMessage,
    isStreaming,
    error,
    clearError,
  };
}
