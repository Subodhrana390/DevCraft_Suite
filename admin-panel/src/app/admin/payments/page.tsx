"use client";

import React, { useState } from "react";
import { IndianRupee, Plus, CheckCircle } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "../../../store/authStore";
import Input from "../../../components/ui/Input";
import Select from "../../../components/ui/Select";
import Button from "../../../components/ui/Button";
import Loader from "../../../components/ui/Loader";
import { Project, Invoice } from "../../../types";

export default function AdminPaymentsPage() {
  const { user } = useAuthStore();
  const queryClient = useQueryClient();

  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [invoiceAmount, setInvoiceAmount] = useState("");
  const [invoiceDesc, setInvoiceDesc] = useState("");
  const [successMsg, setSuccessMsg] = useState(false);

  // Fetch projects list
  const { data: projects = [], isLoading: projectsLoading } = useQuery<Project[]>({
    queryKey: ["projects"],
    queryFn: async () => {
      const res = await fetch("/api/projects");
      if (!res.ok) throw new Error("Failed to fetch projects");
      return res.json();
    },
    enabled: !!user
  });

  // Fetch invoices list
  const { data: invoices = [], isLoading: invoicesLoading } = useQuery<Invoice[]>({
    queryKey: ["invoices"],
    queryFn: async () => {
      const res = await fetch("/api/invoices");
      if (!res.ok) throw new Error("Failed to fetch invoices");
      return res.json();
    },
    enabled: !!user
  });

  // Mutation to generate invoice
  const generateInvoiceMutation = useMutation({
    mutationFn: async (payload: { projectId: string; amount: number; description: string }) => {
      const res = await fetch("/api/invoices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error("Failed to generate invoice");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["invoices"] });
      setSuccessMsg(true);
      setSelectedProjectId("");
      setInvoiceAmount("");
      setInvoiceDesc("");
      setTimeout(() => setSuccessMsg(false), 2000);
    }
  });

  const selectOptions = [
    { label: "-- Select project reference --", value: "" },
    ...projects.map((p) => ({
      label: p.title,
      value: p.id
    }))
  ];

  const handleGenerateInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProjectId) {
      alert("Please select a project reference.");
      return;
    }
    const amt = parseFloat(invoiceAmount);
    if (isNaN(amt) || amt <= 0) {
      alert("Specify a valid numerical billing amount.");
      return;
    }
    if (!invoiceDesc.trim()) {
      alert("Provide a description of the billing phase.");
      return;
    }

    generateInvoiceMutation.mutate({
      projectId: selectedProjectId,
      amount: amt,
      description: invoiceDesc
    });
  };

  const isLoading = projectsLoading || invoicesLoading;
  const isPending = generateInvoiceMutation.isPending;

  return (
    <div className="flex flex-col gap-8 font-sans">
      
      {/* Header */}
      <div>
        <h2 className="font-display text-[26px] font-bold text-primary-dev mb-1">
          Payments & Billing
        </h2>
        <p className="text-[14px] text-body-dev">
          Generate milestone invoices, verify receipts, and check active income transactions.
        </p>
      </div>

      {isLoading && invoices.length === 0 ? (
        <Loader className="py-20" />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Invoice Generator Form (Col 5) */}
          <div className="lg:col-span-5 border border-border-dev bg-surface rounded-[8px] p-6 shadow-sm">
            <h3 className="font-display text-[18px] font-bold text-primary-dev pb-3 border-b border-border-dev/60 mb-6 inline-flex items-center gap-2">
              <Plus size={18} className="text-accent-dev" /> Generate Invoice
            </h3>

            {successMsg && (
              <div className="bg-signal/15 border border-signal/30 text-signal text-[13px] p-3 rounded-[6px] text-center mb-6 flex items-center justify-center gap-2">
                <CheckCircle size={16} /> Billing invoice issued and sent to client dashboard.
              </div>
            )}

            <form onSubmit={handleGenerateInvoice} className="flex flex-col gap-5">
              <Select
                label="Select Project Build"
                options={selectOptions}
                value={selectedProjectId}
                disabled={isPending}
                onChange={(e) => setSelectedProjectId(e.target.value)}
              />

              <Input
                label="Billing Amount (INR)"
                type="number"
                value={invoiceAmount}
                disabled={isPending}
                onChange={(e) => setInvoiceAmount(e.target.value)}
                placeholder="e.g. 50000"
              />

              <Input
                label="Invoice Description / Phase"
                value={invoiceDesc}
                disabled={isPending}
                onChange={(e) => setInvoiceDesc(e.target.value)}
                placeholder="e.g. Phase 3 Milestone Complete - Database Schema Config"
              />

              <Button type="submit" variant="primary" className="py-2.5 mt-2" disabled={isPending || successMsg}>
                {isPending ? "Issuing..." : "Issue Invoice"}
              </Button>
            </form>
          </div>

          {/* Ledger logs (Col 7) */}
          <div className="lg:col-span-7 border border-border-dev bg-surface rounded-[8px] p-6 shadow-sm">
            <h3 className="font-display text-[18px] font-bold text-primary-dev pb-3 border-b border-border-dev/60 mb-6 flex items-center gap-2">
              <IndianRupee size={18} className="text-accent-dev" /> Ledger Logs
            </h3>

            <div className="overflow-x-auto custom-scrollbar">
              <table className="w-full text-left text-[13px] border-collapse">
                <thead>
                  <tr className="border-b border-border-dev pb-2 font-mono text-[10px] text-muted-dev uppercase tracking-wider bg-ink/10">
                    <th className="p-3"># Invoice</th>
                    <th className="p-3">Client Project</th>
                    <th className="p-3 text-right">Amount</th>
                    <th className="p-3 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-dev/40">
                  {invoices.map((inv) => (
                    <tr key={inv.id} className="hover:bg-ink/10 transition-colors">
                      <td className="p-3 font-mono text-primary-dev truncate max-w-[120px]">{inv.id}</td>
                      <td className="p-3">
                        <div className="font-semibold text-primary-dev/90">{inv.projectTitle}</div>
                        <div className="text-[10px] text-muted-dev">Date: {inv.date}</div>
                      </td>
                      <td className="p-3 text-right text-primary-dev font-bold">
                        ₹{inv.amount.toLocaleString("en-IN")}
                      </td>
                      <td className="p-3 text-center">
                        <span
                          className={`font-mono text-[9px] font-bold px-2 py-0.5 rounded-[4px] border ${
                            inv.status === "paid"
                              ? "bg-signal/15 border-signal/30 text-signal"
                              : "bg-warning-dev/15 border-warning-dev/30 text-warning-dev"
                          }`}
                        >
                          {inv.status.toUpperCase()}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
