"use client";

import { ChatContainer } from "@/components/chat/ChatContainer";
import { MessageList } from "@/components/chat/MessageList";
import { ChatInput } from "@/components/chat/ChatInput";
import { ScrollToBottomButton } from "@/components/chat/ScrollToBottomButton";
import { Sidebar } from "@/components/chat/Sidebar";
import { useChatStore } from "@/lib/store/chatStore";
import { Bot, Menu, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Home() {
  const { clearMessages, error, messages, toggleSidebar } = useChatStore();

  return (
    <ChatContainer>
      {/* Sidebar */}
      <Sidebar />

      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="sticky top-0 z-40 glass border-b border-white/10"
      >
        <div className="max-w-5xl mx-auto px-4 py-4 md:px-6 md:py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleSidebar}
                className="h-10 w-10 hover:bg-white/10"
              >
                <Menu className="w-5 h-5" />
              </Button>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold gradient-text">
                  Nexus AI
                </h1>
                <p className="text-xs text-muted-foreground">
                  By Rafly • Powered by NVIDIA
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              {messages.length > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearMessages}
                  className="h-9 px-3 hover:bg-red-500/10 hover:text-red-500"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Clear
                </Button>
              )}
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col max-w-5xl mx-auto w-full">
        {/* Error Banner */}
        {error && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="px-4 pt-4 md:px-6"
          >
            <div className="bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3 text-sm text-red-400">
              <strong>Error:</strong> {error}
            </div>
          </motion.div>
        )}

        {/* Message List */}
        <MessageList />

        {/* Chat Input */}
        <motion.footer
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="sticky bottom-0 glass border-t border-white/10"
        >
          <ChatInput />
        </motion.footer>
      </main>

      {/* Scroll to Bottom Button */}
      <ScrollToBottomButton />
    </ChatContainer>
  );
}
