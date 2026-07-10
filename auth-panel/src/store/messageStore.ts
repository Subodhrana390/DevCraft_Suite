import { create } from "zustand";
import { Message } from "../types";
import { mockMessages } from "../lib/dummyData";

interface MessageState {
  messages: Message[];
  sendMessage: (projectId: string, senderId: string, senderName: string, senderRole: Message["senderRole"], content: string, attachment?: Message["attachment"]) => void;
}

export const useMessageStore = create<MessageState>((set) => ({
  messages: mockMessages,

  sendMessage: (projectId, senderId, senderName, senderRole, content, attachment) => {
    const newMessage: Message = {
      id: `msg-${Math.floor(Math.random() * 10000)}`,
      conversationId: projectId,
      senderId,
      senderName,
      senderRole,
      content,
      timestamp: new Date().toISOString(),
      attachment
    };
    set((state) => ({
      messages: [...state.messages, newMessage]
    }));
  }
}));
