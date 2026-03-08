"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, MessageSquare, Trash2, Settings, Database } from "lucide-react";
import { useChatStore } from "@/lib/store/chatStore";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const { isSidebarOpen, toggleSidebar, clearMessages } = useChatStore();

  return (
    <>
      {/* Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            onClick={toggleSidebar}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: isSidebarOpen ? 0 : -300 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={cn(
          "fixed left-0 top-0 h-full z-50",
          "w-72 glass border-r border-white/10",
          "flex flex-col",
          className
        )}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg">
              <MessageSquare className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold gradient-text">Nexus AI</h2>
              <p className="text-xs text-muted-foreground">By Rafly</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleSidebar}
            className="h-8 w-8 hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Sidebar Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Model Info Card */}
          <div>
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              Model Info
            </h3>
            <div className="p-4 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-white/10">
              <h4 className="text-sm font-semibold mb-2">NVIDIA Qwen3.5-122B</h4>
              <p className="text-xs text-muted-foreground mb-3">
                Advanced AI Model with 122B parameters
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 rounded bg-white/10 text-xs">16K tokens</span>
                <span className="px-2 py-1 rounded bg-white/10 text-xs">Temp: 0.6</span>
                <span className="px-2 py-1 rounded bg-white/10 text-xs">Top P: 0.95</span>
              </div>
            </div>
          </div>

          {/* Clear Chat */}
          <div>
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              Chat Session
            </h3>
            <Button
              variant="outline"
              className="w-full justify-start border-red-500/30 text-red-400 hover:bg-red-500/10 hover:text-red-300"
              onClick={clearMessages}
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Clear Chat History
            </Button>
          </div>
        </div>
      </motion.aside>
    </>
  );
}
