import { create } from "zustand";

interface BlogUIState {
  selectedPostId: string | null;
  setSelectedPostId: (id: string | null) => void;
}

export const useBlogStore = create<BlogUIState>((set) => ({
  selectedPostId: null,
  setSelectedPostId: (id) => set({ selectedPostId: id })
}));
