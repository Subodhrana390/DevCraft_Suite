import { create } from "zustand";
import { Invoice } from "../types";
import { mockInvoices } from "../lib/dummyData";

interface BillingState {
  invoices: Invoice[];
  payInvoice: (invoiceId: string, paymentMethod: "stripe" | "razorpay") => Promise<boolean>;
  generateInvoice: (projectId: string, projectTitle: string, amount: number, description: string) => void;
}

export const useBillingStore = create<BillingState>((set) => ({
  invoices: mockInvoices,

  payInvoice: async (invoiceId, paymentMethod) => {
    // Simulate transaction delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    set((state) => ({
      invoices: state.invoices.map((inv) =>
        inv.id === invoiceId
          ? {
              ...inv,
              status: "paid",
              transactionId: `tx_${paymentMethod}_${Math.floor(Math.random() * 1000000000)}`
            }
          : inv
      )
    }));
    return true;
  },

  generateInvoice: (projectId, projectTitle, amount, description) => {
    const newInvoice: Invoice = {
      id: `inv-${Math.floor(Math.random() * 100) + 10}`,
      projectId,
      projectTitle,
      amount,
      currency: "INR",
      status: "due",
      date: new Date().toISOString().split("T")[0],
      description,
      dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString().split("T")[0] // +10 days
    };
    set((state) => ({
      invoices: [newInvoice, ...state.invoices]
    }));
  }
}));
