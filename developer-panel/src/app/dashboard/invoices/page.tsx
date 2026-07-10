"use client";

import React, { useState } from "react";
import { CreditCard, Download, CheckCircle } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "../../../store/authStore";
import Button from "../../../components/ui/Button";
import Dialog from "../../../components/ui/Dialog";
import Loader from "../../../components/ui/Loader";
import { Invoice } from "../../../types";

export default function ClientInvoicesPage() {
  const { user } = useAuthStore();
  const queryClient = useQueryClient();
  
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // Fetch all invoices
  const { data: invoices = [], isLoading } = useQuery<Invoice[]>({
    queryKey: ["invoices"],
    queryFn: async () => {
      const res = await fetch("/api/invoices");
      if (!res.ok) throw new Error("Failed to fetch invoices");
      return res.json();
    },
    enabled: !!user
  });

  // Mutation to pay invoice
  const payInvoiceMutation = useMutation({
    mutationFn: async ({ invoiceId, paymentMethod }: { invoiceId: string; paymentMethod: string }) => {
      const res = await fetch("/api/invoices", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: invoiceId, paymentMethod })
      });
      if (!res.ok) throw new Error("Failed to process payment");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["invoices"] });
      setPaymentSuccess(true);
      setTimeout(() => {
        setPaymentSuccess(false);
        setSelectedInvoice(null);
      }, 1500);
    }
  });

  const handlePayment = (method: "stripe" | "razorpay") => {
    if (!selectedInvoice) return;
    payInvoiceMutation.mutate({ invoiceId: selectedInvoice.id, paymentMethod: method });
  };

  const clientInvoices = invoices;

  return (
    <div className="flex flex-col gap-8 font-sans">
      
      {/* Header */}
      <div>
        <h2 className="font-display text-[26px] font-bold text-primary-dev mb-1">
          Invoices & Payments
        </h2>
        <p className="text-[14px] text-body-dev">
          Manage invoices and billing transactions for active projects.
        </p>
      </div>

      {isLoading && clientInvoices.length === 0 ? (
        <Loader className="py-20" />
      ) : (
        /* Invoice Table Panel */
        <div className="border border-border-dev bg-surface rounded-[8px] overflow-hidden shadow-sm">
          <div className="p-4 border-b border-border-dev/60 bg-surface/50">
            <h3 className="font-display font-bold text-[16px] text-primary-dev">
              Billing History
            </h3>
          </div>

          {clientInvoices.length > 0 ? (
            <div className="overflow-x-auto custom-scrollbar">
              <table className="w-full text-left font-sans border-collapse">
                <thead>
                  <tr className="border-b border-border-dev/60 font-mono text-[11px] text-muted-dev uppercase tracking-widest bg-ink/10">
                    <th className="p-4"># Number</th>
                    <th className="p-4">Date</th>
                    <th className="p-4">Description</th>
                    <th className="p-4 text-right">Amount</th>
                    <th className="p-4 text-center">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-dev/40 text-[14px]">
                  {clientInvoices.map((inv) => {
                    const isPaid = inv.status === "paid";
                    return (
                      <tr key={inv.id} className="hover:bg-ink/10 transition-colors">
                        <td className="p-4 font-mono text-primary-dev truncate max-w-[120px]">{inv.id}</td>
                        <td className="p-4 text-muted-dev">{inv.date}</td>
                        <td className="p-4 text-primary-dev/90 max-w-sm truncate">{inv.description}</td>
                        <td className="p-4 text-right text-primary-dev font-bold">
                          ₹{inv.amount.toLocaleString("en-IN")}
                        </td>
                        <td className="p-4 text-center">
                          <span
                            className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded-[4px] border ${
                              isPaid
                                ? "bg-signal/15 border-signal/30 text-signal"
                                : "bg-warning-dev/15 border-warning-dev/30 text-warning-dev"
                            }`}
                          >
                            {inv.status.toUpperCase()}
                          </span>
                        </td>
                        <td className="p-4 text-right flex justify-end gap-2">
                          {!isPaid && (
                            <Button
                              size="sm"
                              variant="primary"
                              className="text-[12px] py-1"
                              onClick={() => setSelectedInvoice(inv)}
                            >
                              <CreditCard size={13} className="mr-1.5" /> Pay Now
                            </Button>
                          )}
                          <a href="#" className="p-2 border border-border-dev/60 hover:border-primary-dev text-muted-dev hover:text-primary-dev rounded-[4px] transition-colors" title="Download invoice statement">
                            <Download size={13} />
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12 text-muted-dev text-[14px]">
              No billing records registered in this cycle.
            </div>
          )}
        </div>
      )}

      {/* Checkout Selection Dialog */}
      <Dialog
        isOpen={!!selectedInvoice}
        onClose={() => !payInvoiceMutation.isPending && setSelectedInvoice(null)}
        title={paymentSuccess ? "Payment Successful" : "Complete Milestone Payment"}
        maxWidth="sm"
      >
        {paymentSuccess ? (
          <div className="text-center py-8 flex flex-col items-center gap-4 font-sans">
            <div className="h-12 w-12 rounded-full bg-signal/20 text-signal flex items-center justify-center">
              <CheckCircle size={24} />
            </div>
            <h4 className="font-display font-bold text-[18px] text-primary-dev">Transaction Authorized</h4>
            <p className="text-[14px] text-body-dev">
              Thank you. Invoice status updated to PAID. An email receipt was sent to your records.
            </p>
          </div>
        ) : selectedInvoice ? (
          <div className="flex flex-col gap-6 font-sans">
            <div className="flex flex-col gap-1 text-center bg-ink/30 border border-border-dev/60 p-4 rounded-[6px]">
              <span className="font-mono text-[11px] text-muted-dev uppercase tracking-wider">PAYABLE TOTAL</span>
              <span className="font-display text-[26px] font-bold text-primary-dev">
                ₹{selectedInvoice.amount.toLocaleString("en-IN")}
              </span>
              <span className="text-[12px] text-muted-dev mt-1">{selectedInvoice.description}</span>
            </div>

            <div className="flex flex-col gap-3">
              <span className="font-mono text-[11px] text-muted-dev tracking-widest block uppercase">
                // SELECT GATEWAY METHOD
              </span>
              <Button
                variant="primary"
                className="py-3 bg-[#635BFF] hover:bg-[#635BFF]/90 font-sans border-none"
                disabled={payInvoiceMutation.isPending}
                onClick={() => handlePayment("stripe")}
              >
                {payInvoiceMutation.isPending ? "Connecting to Stripe..." : "Pay with Stripe Card"}
              </Button>
              <Button
                variant="primary"
                className="py-3 bg-[#0F1C3F] hover:bg-[#0f1c3f]/90 border border-accent-dev/40 font-sans"
                disabled={payInvoiceMutation.isPending}
                onClick={() => handlePayment("razorpay")}
              >
                {payInvoiceMutation.isPending ? "Connecting to Razorpay..." : "Pay with UPI / Razorpay"}
              </Button>
            </div>

            <div className="text-center text-[11px] text-muted-dev">
              Secured by Stripe & Razorpay. PCI-DSS compliant.
            </div>
          </div>
        ) : null}
      </Dialog>

    </div>
  );
}
