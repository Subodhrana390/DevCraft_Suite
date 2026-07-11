import { create } from "zustand";

interface LeadUIState {
  selectedBookingId: string | null;
  setSelectedBookingId: (id: string | null) => void;
}

export const useLeadStore = create<LeadUIState>((set) => ({
  selectedBookingId: null,
  setSelectedBookingId: (id) => set({ selectedBookingId: id })
}));
