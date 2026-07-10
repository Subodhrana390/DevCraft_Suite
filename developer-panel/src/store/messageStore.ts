import { create } from "zustand";

interface MessageUIState {
  activeConversationId: string | null;
  setActiveConversationId: (id: string | null) => void;
}

export const useMessageStore = create<MessageUIState>((set) => ({
  activeConversationId: null,
  setActiveConversationId: (id) => set({ activeConversationId: id })
}));
