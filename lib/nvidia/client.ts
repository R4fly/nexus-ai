import axios from "axios";

const NVIDIA_API_KEY = process.env.NVIDIA_API_KEY || "";
const NVIDIA_API_URL = "https://integrate.api.nvidia.com/v1";

if (!NVIDIA_API_KEY) {
  console.warn("NVIDIA_API_KEY is not defined. API calls will fail.");
}

export const nvidiaClient = axios.create({
  baseURL: NVIDIA_API_URL,
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${NVIDIA_API_KEY}`,
    Accept: "text/event-stream",
  },
});

export interface NvidiaMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

export interface NvidiaModelParams {
  max_tokens: number;
  temperature: number;
  top_p: number;
  frequency_penalty?: number;
  presence_penalty?: number;
}

export interface NvidiaChatRequest {
  model: string;
  messages: NvidiaMessage[];
  stream: boolean;
  max_tokens?: number;
  temperature?: number;
  top_p?: number;
  chat_template_kwargs?: {
    enable_thinking: boolean;
  };
}

export const MODEL_NAME = "qwen/qwen3.5-122b-a10b";

export async function chatWithNVIDIA(
  messages: NvidiaMessage[],
  params: NvidiaModelParams,
  signal?: AbortSignal
) {
  const payload: NvidiaChatRequest = {
    model: MODEL_NAME,
    messages,
    stream: false,
    max_tokens: params.max_tokens || 16384,
    temperature: params.temperature || 0.6,
    top_p: params.top_p || 0.95,
  };

  const response = await nvidiaClient.post("/chat/completions", payload, {
    signal,
  });

  return response.data;
}

export async function chatWithNVIDIAStream(
  messages: NvidiaMessage[],
  params: NvidiaModelParams
) {
  const payload: NvidiaChatRequest = {
    model: MODEL_NAME,
    messages,
    stream: true,
    max_tokens: params.max_tokens || 16384,
    temperature: params.temperature || 0.6,
    top_p: params.top_p || 0.95,
    chat_template_kwargs: {
      enable_thinking: true,
    },
  };

  const response = await nvidiaClient.post("/chat/completions", payload, {
    responseType: "stream",
  });

  return response.data;
}
