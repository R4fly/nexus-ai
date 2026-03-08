import { create } from "zustand";
import { persist } from "zustand/middleware";

export type MessageRole = "user" | "assistant" | "system";

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: Date;
}

export interface ModelParams {
  max_tokens: number;
  temperature: number;
  top_p: number;
  frequency_penalty: number;
  presence_penalty: number;
}

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
  modelParams: ModelParams;
  saveToMongoDB: boolean;
  isSidebarOpen: boolean;
  
  // Actions
  addMessage: (message: Message) => void;
  updateLastBotMessage: (content: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearMessages: () => void;
  setModelParams: (params: Partial<ModelParams>) => void;
  toggleSaveToMongoDB: () => void;
  setMessages: (messages: Message[]) => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
}

const defaultModelParams: ModelParams = {
  max_tokens: 16384,
  temperature: 0.6,
  top_p: 0.95,
  frequency_penalty: 0,
  presence_penalty: 0,
};

export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => ({
      messages: [],
      isLoading: false,
      error: null,
      modelParams: defaultModelParams,
      saveToMongoDB: false,
      isSidebarOpen: true,

      addMessage: (message) =>
        set((state) => ({
          messages: [...state.messages, message],
        })),

      updateLastBotMessage: (content) =>
        set((state) => ({
          messages: state.messages.map((msg, index) =>
            index === state.messages.length - 1 && msg.role === "assistant"
              ? { ...msg, content }
              : msg
          ),
        })),

      setLoading: (loading) => set({ isLoading: loading }),

      setError: (error) => set({ error }),

      clearMessages: () => set({ messages: [] }),

      setModelParams: (params) =>
        set((state) => ({
          modelParams: { ...state.modelParams, ...params },
        })),

      toggleSaveToMongoDB: () =>
        set((state) => ({
          saveToMongoDB: !state.saveToMongoDB,
        })),

      setMessages: (messages) => set({ messages }),

      toggleSidebar: () =>
        set((state) => ({
          isSidebarOpen: !state.isSidebarOpen,
        })),

      setSidebarOpen: (open) => set({ isSidebarOpen: open }),
    }),
    {
      name: "nexus-chat-storage",
      partialize: (state) => ({
        modelParams: state.modelParams,
        saveToMongoDB: state.saveToMongoDB,
        isSidebarOpen: state.isSidebarOpen,
      }),
    }
  )
);
