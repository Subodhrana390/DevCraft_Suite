import { create } from "zustand";
import { Invoice } from "../types";

interface BillingState {
  invoices: Invoice[];
  isLoading: boolean;
  error: string | null;

  fetchInvoices: (clientId: string) => Promise<void>;
  payInvoice: (invoiceId: string, paymentMethod: "stripe" | "razorpay", clientId: string) => Promise<boolean>;
}

export const useBillingStore = create<BillingState>((set, get) => ({
  invoices: [],
  isLoading: false,
  error: null,

  fetchInvoices: async (clientId) => {
    set({ isLoading: true, error: null });
    try {
      const res = await fetch(`/api/invoices?clientId=${clientId}`);
      if (!res.ok) throw new Error("Failed to fetch invoices");
      const data = await res.json();
      set({ invoices: data });
    } catch (err: any) {
      set({ error: err.message });
    } finally {
      set({ isLoading: false });
    }
  },

  payInvoice: async (invoiceId, paymentMethod, clientId) => {
    set({ isLoading: true });
    try {
      const res = await fetch("/api/invoices", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: invoiceId, paymentMethod })
      });
      if (!res.ok) throw new Error("Failed to pay invoice");
      await get().fetchInvoices(clientId);
      return true;
    } catch (err: any) {
      console.error(err);
      return false;
    } finally {
      set({ isLoading: false });
    }
  }
}));
