import { create } from "zustand";
import { Message } from "../types";

interface MessageState {
  messages: Message[];
  isLoading: boolean;

  fetchMessages: (conversationId: string) => Promise<void>;
  sendMessage: (
    conversationId: string,
    senderId: string,
    senderName: string,
    senderRole: string,
    content: string,
    attachment?: { name: string; url: string; size?: string }
  ) => Promise<void>;
}

export const useMessageStore = create<MessageState>((set, get) => ({
  messages: [],
  isLoading: false,

  fetchMessages: async (conversationId) => {
    try {
      const res = await fetch(`/api/messages?conversationId=${conversationId}`);
      if (!res.ok) throw new Error("Failed to fetch messages");
      const data = await res.json();
      set({ messages: data });
    } catch (err: any) {
      console.error(err);
    }
  },

  sendMessage: async (conversationId, senderId, senderName, senderRole, content, attachment) => {
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          conversationId,
          senderId,
          senderName,
          senderRole,
          content,
          attachment
        })
      });
      if (!res.ok) throw new Error("Failed to send message");
      await get().fetchMessages(conversationId);
    } catch (err: any) {
      console.error(err);
    }
  }
}));
