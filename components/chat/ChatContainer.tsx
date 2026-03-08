"use client";

import { ReactNode } from "react";
import { useChatStore } from "@/lib/store/chatStore";
import { cn } from "@/lib/utils/cn";

interface ChatContainerProps {
  children: ReactNode;
  className?: string;
}

export function ChatContainer({ children, className }: ChatContainerProps) {
  const { isSidebarOpen } = useChatStore();

  return (
    <div
      className={cn(
        "relative min-h-screen w-full",
        "gradient-bg",
        "flex flex-col",
        "transition-all duration-300 ease-in-out",
        isSidebarOpen && "lg:ml-72",
        className
      )}
    >
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col flex-1">
        {children}
      </div>
    </div>
  );
}
