"use client";

import { motion } from "framer-motion";
import { Bot, User } from "lucide-react";
import { Message } from "@/lib/store/chatStore";
import { MarkdownContent } from "./CodeBlock";
import { cn } from "@/lib/utils/cn";

interface MessageBubbleProps {
  message: Message;
  index: number;
}

export function MessageBubble({ message, index }: MessageBubbleProps) {
  const isUser = message.role === "user";

  return (
    <div
      className={cn(
        "flex items-start gap-3 mb-6",
        isUser ? "flex-row-reverse" : "flex-row"
      )}
    >
      {/* Avatar */}
      <div
        className={cn(
          "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center",
          isUser
            ? "bg-gradient-to-br from-primary to-secondary"
            : "bg-gradient-to-br from-blue-500 to-purple-500"
        )}
      >
        {isUser ? (
          <User className="w-5 h-5 text-white" />
        ) : (
          <Bot className="w-5 h-5 text-white" />
        )}
      </div>

      {/* Message Content */}
      <div
        className={cn(
          "max-w-[90%] md:max-w-[85%] px-4 py-3 rounded-2xl shadow-lg",
          "break-words word-break overflow-wrap-break-word",
          isUser
            ? "bg-gradient-to-br from-primary to-primary/80 text-primary-foreground rounded-br-md"
            : "bg-card/80 backdrop-blur-sm border border-white/10 text-card-foreground rounded-bl-md"
        )}
      >
        <div className="text-sm leading-relaxed whitespace-pre-wrap">
          <MarkdownContent content={message.content} />
        </div>
        <div
          className={cn(
            "text-xs mt-2 opacity-60",
            isUser ? "text-right" : "text-left"
          )}
        >
          {new Date(message.timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </div>
      </div>
    </div>
  );
}
