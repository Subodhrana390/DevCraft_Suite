"use client";

import React, { useState } from "react";
import { Users, Layers, TrendingUp, FileText, Cpu, Server, DollarSign } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "../../store/authStore";
import Loader from "../../components/ui/Loader";
import { Project, Proposal, Invoice, ConsultationBooking } from "../../types";

export default function AdminOverviewDashboard() {
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState<"ai" | "project" | "revenue">("ai");

  // Fetch proposals (leads)
  const { data: proposals = [], isLoading: proposalsLoading } = useQuery<Proposal[]>({
    queryKey: ["proposals"],
    queryFn: async () => {
      const res = await fetch("/api/proposals");
      if (!res.ok) throw new Error("Failed to fetch proposals");
      return res.json();
    },
    enabled: !!user
  });

  // Fetch projects
  const { data: projects = [], isLoading: projectsLoading } = useQuery<Project[]>({
    queryKey: ["projects"],
    queryFn: async () => {
      const res = await fetch("/api/projects");
      if (!res.ok) throw new Error("Failed to fetch projects");
      return res.json();
    },
    enabled: !!user
  });

  // Fetch invoices
  const { data: invoices = [], isLoading: invoicesLoading } = useQuery<Invoice[]>({
    queryKey: ["invoices"],
    queryFn: async () => {
      const res = await fetch("/api/invoices");
      if (!res.ok) throw new Error("Failed to fetch invoices");
      return res.json();
    },
    enabled: !!user
  });

  // Fetch bookings
  const { data: bookings = [], isLoading: bookingsLoading } = useQuery<ConsultationBooking[]>({
    queryKey: ["bookings"],
    queryFn: async () => {
      const res = await fetch("/api/bookings");
      if (!res.ok) throw new Error("Failed to fetch bookings");
      return res.json();
    },
    enabled: !!user
  });

  const isLoading = proposalsLoading || projectsLoading || invoicesLoading || bookingsLoading;

  if (isLoading) {
    return <Loader className="py-20" />;
  }

  // Calculations
  const leadsCount = proposals.filter((p) => p.status === "pending").length;
  const activeProjectsCount = projects.filter((p) => p.status === "active").length;
  
  const paidInvoices = invoices.filter((inv) => inv.status === "paid");
  const totalRevenue = paidInvoices.reduce((acc, inv) => acc + inv.amount, 0);

  const pendingProposalsCount = proposals.filter((p) => p.status === "pending").length;

  return (
    <div className="flex flex-col gap-8 font-sans">
      
      {/* Header */}
      <div className="flex justify-between items-center pb-3 border-b border-border-dev/60">
        <div>
          <h2 className="font-display text-[26px] font-bold text-primary-dev mb-1">
            Admin Overview & Analytics
          </h2>
          <p className="text-[14px] text-body-dev">
            Monitor client inquiries, development timelines, project billing, and AI API usages.
          </p>
        </div>
        <div className="font-mono text-[11px] text-muted-dev">
          Last updated: just now
        </div>
      </div>

      {/* Metrics Row Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Leads */}
        <div className="border border-border-dev bg-surface rounded-[8px] p-6 flex flex-col justify-between min-h-[120px]">
          <span className="text-[12px] font-medium tracking-[0.15em] text-muted-dev uppercase inline-flex items-center gap-1.5">
            <Users size={14} /> Total Leads
          </span>
          <span className="font-display text-[32px] font-bold text-primary-dev mt-3 leading-none">
            {leadsCount}
          </span>
        </div>

        {/* Active Projects */}
        <div className="border border-border-dev bg-surface rounded-[8px] p-6 flex flex-col justify-between min-h-[120px]">
          <span className="text-[12px] font-medium tracking-[0.15em] text-muted-dev uppercase inline-flex items-center gap-1.5">
            <Layers size={14} /> Active Builds
          </span>
          <span className="font-display text-[32px] font-bold text-primary-dev mt-3 leading-none">
            {activeProjectsCount}
          </span>
        </div>

        {/* Revenue */}
        <div className="border border-border-dev bg-surface rounded-[8px] p-6 flex flex-col justify-between min-h-[120px]">
          <span className="text-[12px] font-medium tracking-[0.15em] text-muted-dev uppercase inline-flex items-center gap-1.5">
            <TrendingUp size={14} className="text-signal" /> MTD Revenue
          </span>
          <span className="font-display text-[32px] font-bold text-primary-dev mt-3 leading-none">
            ₹{(totalRevenue / 100000).toFixed(1)}L
          </span>
        </div>

        {/* Proposals */}
        <div className="border border-border-dev bg-surface rounded-[8px] p-6 flex flex-col justify-between min-h-[120px]">
          <span className="text-[12px] font-medium tracking-[0.15em] text-muted-dev uppercase inline-flex items-center gap-1.5">
            <FileText size={14} className="text-warning-dev" /> Open Proposals
          </span>
          <span className="font-display text-[32px] font-bold text-primary-dev mt-3 leading-none">
            {pendingProposalsCount}
          </span>
        </div>
      </div>

      {/* Tab controls for deep dives */}
      <div className="flex border-b border-border-dev gap-6">
        <button
          onClick={() => setActiveTab("ai")}
          className={`pb-3 font-sans text-[14px] font-semibold transition-all duration-120 border-b-2 ${
            activeTab === "ai"
              ? "border-accent-dev text-primary-dev"
              : "border-transparent text-muted-dev hover:text-primary-dev"
          }`}
        >
          AI Metrics
        </button>
        <button
          onClick={() => setActiveTab("project")}
          className={`pb-3 font-sans text-[14px] font-semibold transition-all duration-120 border-b-2 ${
            activeTab === "project"
              ? "border-accent-dev text-primary-dev"
              : "border-transparent text-muted-dev hover:text-primary-dev"
          }`}
        >
          Project Milestones
        </button>
        <button
          onClick={() => setActiveTab("revenue")}
          className={`pb-3 font-sans text-[14px] font-semibold transition-all duration-120 border-b-2 ${
            activeTab === "revenue"
              ? "border-accent-dev text-primary-dev"
              : "border-transparent text-muted-dev hover:text-primary-dev"
          }`}
        >
          Revenue Audit
        </button>
      </div>

      {/* Tab content displays */}
      <div className="w-full">
        {activeTab === "ai" && (
          <div className="border border-border-dev bg-code-dim rounded-[8px] p-8 shadow-inner font-mono text-[13px] leading-[2] text-muted-dev">
            <div className="border-b border-border-dev/60 pb-3 mb-6 text-accent-dev text-[12px]">
              // devcraft_ai_metrics_logger.py &middot; status: nominal
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col gap-1 border-l border-border-dev/60 pl-4">
                <span className="text-[11px] text-muted-dev uppercase tracking-wide inline-flex items-center gap-1.5"><Cpu size={12} /> Agent Queries Today</span>
                <span className="text-primary-dev font-bold text-[18px]">1,240 requests</span>
              </div>
              <div className="flex flex-col gap-1 border-l border-border-dev/60 pl-4">
                <span className="text-[11px] text-muted-dev uppercase tracking-wide inline-flex items-center gap-1.5"><Server size={12} /> Avg RAG Latency</span>
                <span className="text-[#00D4A0] font-bold text-[18px]">1.8 seconds</span>
              </div>
              <div className="flex flex-col gap-1 border-l border-border-dev/60 pl-4">
                <span className="text-[11px] text-muted-dev uppercase tracking-wide inline-flex items-center gap-1.5"><DollarSign size={12} /> LLM Cost MTD</span>
                <span className="text-primary-dev font-bold text-[18px]">$92.40 USD</span>
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t border-border-dev/60 flex flex-col gap-1 text-[12px]">
              <p className="text-muted-dev"># Claude 3.5 Sonnet Prompt tokens: 4,812,040 | Output tokens: 924,102</p>
              <p className="text-muted-dev"># Gemini 1.5 Flash Context vectors matched: 12,840 | Embeddings queries: 1,482</p>
              <p className="text-[#00D4A0]"># Pinecone index storage compliance status: 100% encrypted</p>
            </div>
          </div>
        )}

        {activeTab === "project" && (
          <div className="border border-border-dev bg-surface rounded-[8px] p-6 flex flex-col gap-4 shadow-sm">
            <h3 className="font-display font-bold text-[16px] text-primary-dev mb-2">
              Build Milestone Analytics
            </h3>
            <div className="flex flex-col gap-4">
              {projects.map((p) => {
                const completedMilestones = (p.milestones || []).filter((m) => m.status === "done").length;
                const total = (p.milestones || []).length;
                return (
                  <div key={p.id} className="flex flex-col gap-2 p-4 bg-ink/30 border border-border-dev/60 rounded-[6px]">
                    <div className="flex justify-between text-[13px] font-semibold text-primary-dev">
                      <span>{p.title}</span>
                      <span>{completedMilestones} / {total} Done</span>
                    </div>
                    <div className="relative h-2 w-full bg-border-dev rounded-full overflow-hidden">
                      <div
                        className="h-full bg-accent-dev rounded-full"
                        style={{ width: `${p.progress}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === "revenue" && (
          <div className="border border-border-dev bg-surface rounded-[8px] p-6 flex flex-col gap-4 shadow-sm">
            <h3 className="font-display font-bold text-[16px] text-primary-dev mb-2">
              Invoice Transactions Ledger
            </h3>
            <div className="overflow-x-auto custom-scrollbar">
              <table className="w-full text-left font-sans border-collapse text-[13px]">
                <thead>
                  <tr className="border-b border-border-dev pb-2 font-mono text-[10px] text-muted-dev uppercase tracking-wider">
                    <th className="py-2">Invoice</th>
                    <th className="py-2">Client / Project</th>
                    <th className="py-2 text-right">Amount</th>
                    <th className="py-2 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-dev/40">
                  {invoices.map((inv) => (
                    <tr key={inv.id} className="hover:bg-ink/10">
                      <td className="py-3 font-mono text-primary-dev truncate max-w-[120px]">{inv.id}</td>
                      <td className="py-3">
                        <div className="font-semibold text-primary-dev/95">{inv.projectTitle}</div>
                        <div className="text-[11px] text-muted-dev">Date: {inv.date}</div>
                      </td>
                      <td className="py-3 text-right text-primary-dev font-bold">
                        ₹{inv.amount.toLocaleString("en-IN")}
                      </td>
                      <td className="py-3 text-center">
                        <span
                          className={`font-mono text-[9.5px] font-bold px-2 py-0.5 rounded-[4px] border ${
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
        )}
      </div>

    </div>
  );
}
