import { create } from "zustand";

interface BillingUIState {
  selectedInvoiceId: string | null;
  setSelectedInvoiceId: (id: string | null) => void;
}

export const useBillingStore = create<BillingUIState>((set) => ({
  selectedInvoiceId: null,
  setSelectedInvoiceId: (id) => set({ selectedInvoiceId: id })
}));
