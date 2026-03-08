import mongoose, { Document, Schema } from "mongoose";

export interface IMessage extends Document {
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: Date;
}

const MessageSchema = new Schema<IMessage>({
  role: {
    type: String,
    enum: ["user", "assistant", "system"],
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

export interface IChatSession extends Document {
  sessionId: string;
  messages: IMessage[];
  createdAt: Date;
  updatedAt: Date;
  modelParams?: {
    max_tokens: number;
    temperature: number;
    top_p: number;
    frequency_penalty: number;
    presence_penalty: number;
  };
}

const ChatSessionSchema = new Schema<IChatSession>({
  sessionId: {
    type: String,
    required: true,
    unique: true,
    index: true,
  },
  messages: {
    type: [MessageSchema],
    default: [],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
  modelParams: {
    max_tokens: { type: Number, default: 2048 },
    temperature: { type: Number, default: 0.7 },
    top_p: { type: Number, default: 0.9 },
    frequency_penalty: { type: Number, default: 0 },
    presence_penalty: { type: Number, default: 0 },
  },
});

ChatSessionSchema.index({ createdAt: -1 });

// Update the updatedAt timestamp before saving using timestamps option instead
ChatSessionSchema.set("timestamps", true);

export const ChatSession =
  mongoose.models.ChatSession ||
  mongoose.model<IChatSession>("ChatSession", ChatSessionSchema);

export const Message =
  mongoose.models.Message || mongoose.model<IMessage>("Message", MessageSchema);
