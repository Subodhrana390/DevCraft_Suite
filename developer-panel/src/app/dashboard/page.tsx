"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Layers, FileText, CheckCircle2, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "../../store/authStore";
import Button from "../../components/ui/Button";
import CountUp from "../../components/ui/CountUp";
import Loader from "../../components/ui/Loader";
import { Project, Proposal, Invoice } from "../../types";
import { useReducedMotion } from "../../hooks/useReducedMotion";

export default function DeveloperDashboardOverview() {
  const { user } = useAuthStore();
  const reducedMotion = useReducedMotion();

  // Fetch projects assigned to the developer (or all if admin)
  const { data: projects = [], isLoading: projectsLoading } = useQuery<Project[]>({
    queryKey: ["projects", user?.name],
    queryFn: async () => {
      const url = user?.role === "admin" ? "/api/projects" : `/api/projects?developerName=${encodeURIComponent(user?.name || "")}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch projects");
      return res.json();
    },
    enabled: !!user
  });

  // Fetch all proposals
  const { data: proposals = [], isLoading: proposalsLoading } = useQuery<Proposal[]>({
    queryKey: ["proposals"],
    queryFn: async () => {
      const res = await fetch("/api/proposals");
      if (!res.ok) throw new Error("Failed to fetch proposals");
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

  // Compute metrics dynamically
  const activeProjects = projects;
  const pendingProposals = proposals.filter((p) => p.status === "pending");
  const unpaidInvoices = invoices.filter((inv) => inv.status === "due");
  const unpaidTotal = unpaidInvoices.reduce((acc, inv) => acc + inv.amount, 0);

  const activeMilestonesCount = activeProjects.reduce((acc, p) => {
    return acc + (p.milestones || []).filter((m) => m.status === "active").length;
  }, 0);

  const isLoadingAll = projectsLoading || proposalsLoading || invoicesLoading;

  if (isLoadingAll) {
    return <Loader className="py-20" />;
  }

  return (
    <div className="flex flex-col gap-8 font-sans">
      
      {/* Greetings */}
      <div>
        <h2 className="font-display text-[28px] font-bold text-primary-dev mb-1">
          Good morning, {user?.name.split(" ")[0]}
        </h2>
        <p className="text-[14px] text-body-dev">
          Here&apos;s where your assigned project builds and scoping sheets stand today.
        </p>
      </div>

      {/* Grid of 4 quick widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Active Projects count */}
        <div className="border border-border-dev bg-surface rounded-[8px] p-6 flex flex-col justify-between min-h-[120px]">
          <span className="text-[12px] font-medium tracking-[0.1em] text-muted-dev uppercase inline-flex items-center gap-1.5">
            <Layers size={14} /> Assigned Projects
          </span>
          <span className="font-display text-[32px] font-bold text-primary-dev mt-3 leading-none">
            <CountUp end={activeProjects.length} />
          </span>
        </div>

        {/* Proposals pending count */}
        <div className="border border-border-dev bg-surface rounded-[8px] p-6 flex flex-col justify-between min-h-[120px]">
          <span className="text-[12px] font-medium tracking-[0.1em] text-muted-dev uppercase inline-flex items-center gap-1.5">
            <FileText size={14} /> Pending Proposals
          </span>
          <span className="font-display text-[32px] font-bold text-primary-dev mt-3 leading-none">
            <CountUp end={pendingProposals.length} />
          </span>
        </div>

        {/* Active Milestones count */}
        <div className="border border-border-dev bg-surface rounded-[8px] p-6 flex flex-col justify-between min-h-[120px]">
          <span className="text-[12px] font-medium tracking-[0.1em] text-muted-dev uppercase inline-flex items-center gap-1.5">
            <CheckCircle2 size={14} className="text-signal" /> Active Milestones
          </span>
          <span className="font-display text-[32px] font-bold text-primary-dev mt-3 leading-none">
            <CountUp end={activeMilestonesCount} />
          </span>
        </div>

        {/* Invoices Balance due */}
        <div className="border border-border-dev bg-surface rounded-[8px] p-6 flex flex-col justify-between min-h-[120px]">
          <span className="text-[12px] font-medium tracking-[0.1em] text-muted-dev uppercase inline-flex items-center gap-1.5">
            <AlertCircle size={14} className="text-warning-dev" /> Balance Due
          </span>
          <span className="font-display text-[32px] font-bold text-primary-dev mt-3 leading-none">
            <CountUp end={unpaidTotal} prefix="₹" />
          </span>
        </div>
      </div>

      {/* Main progress monitoring layouts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Active Projects Tracker list (Span 2) */}
        <div className="lg:col-span-2 border border-border-dev bg-surface rounded-[8px] p-6 flex flex-col gap-6 shadow-sm">
          <div className="flex justify-between items-center pb-3 border-b border-border-dev/60">
            <h3 className="font-display text-[18px] font-bold text-primary-dev">
              Active Projects
            </h3>
            <Link href="/dashboard/projects" className="text-[13px] font-semibold text-accent-dev hover:underline">
              Manage all &rarr;
            </Link>
          </div>

          {activeProjects.length > 0 ? (
            <div className="flex flex-col gap-6">
              {activeProjects.map((p, idx) => {
                const activeMilestone = p.milestones?.find((m) => m.status === "active")?.title || "None";
                const isReview = p.status === "in_review";
                const isCompletedMilestone = p.status === "completed" || p.progress === 100;
                return (
                  <div key={p.id} className="flex flex-col gap-3 p-4 bg-ink/30 border border-border-dev/60 rounded-[8px]">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-display font-bold text-[16px] text-primary-dev">
                          {p.title}
                        </h4>
                        <span className="font-mono text-[11px] text-muted-dev block mt-1 uppercase">
                          Next: {activeMilestone}
                        </span>
                      </div>
                      <span
                        className={`font-mono text-[11px] px-2.5 py-0.5 rounded-[4px] border ${
                          isReview
                            ? "border-warning-dev/40 bg-warning-dev/10 text-warning-dev"
                            : "border-signal/40 bg-signal/10 text-signal"
                        }`}
                      >
                        {isReview ? "IN REVIEW" : "ON TRACK"}
                      </span>
                    </div>

                    {/* Progress slider track */}
                    <div className="flex items-center gap-4">
                      <div className="relative h-2 w-full bg-border-dev rounded-full overflow-hidden">
                        <motion.div
                          initial={{ scaleX: 0 }}
                          animate={{
                            scaleX: 1,
                            opacity: isCompletedMilestone ? [1, 1, 0.6, 1] : 1
                          }}
                          transition={{
                            scaleX: {
                              duration: reducedMotion ? 0 : 0.6,
                              delay: reducedMotion ? 0 : idx * 0.1,
                              ease: [0.22, 1, 0.36, 1]
                            },
                            opacity: {
                              duration: reducedMotion ? 0 : 0.4,
                              delay: reducedMotion ? 0 : idx * 0.1 + 0.6,
                              times: [0, 0.1, 0.5, 1],
                              ease: "easeInOut"
                            }
                          }}
                          style={{ width: `${p.progress}%`, transformOrigin: "left" }}
                          className="h-full bg-accent-dev rounded-full will-change-transform"
                        />
                      </div>
                      <span className="font-mono text-[13px] font-bold text-primary-dev w-10 text-right">
                        {p.progress}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-dev text-[14px]">
              No active assigned projects. Contact your administrator or project manager for build mappings.
            </div>
          )}
        </div>

        {/* Proposals & Inquiry checklist (Span 1) */}
        <div className="lg:col-span-1 border border-border-dev bg-surface rounded-[8px] p-6 flex flex-col gap-6 shadow-sm">
          <div className="flex justify-between items-center pb-3 border-b border-border-dev/60">
            <h3 className="font-display text-[18px] font-bold text-primary-dev">
              Scoping Proposals
            </h3>
          </div>

          <div className="flex flex-col gap-4">
            {pendingProposals.length > 0 ? (
              pendingProposals.slice(0, 5).map((prop) => (
                <div key={prop.id} className="flex flex-col gap-3 p-4 bg-ink/30 border border-border-dev/60 rounded-[8px] hover:border-accent-dev/40 transition-colors">
                  <div>
                    <h4 className="font-display font-bold text-[14px] text-primary-dev">
                      {prop.title}
                    </h4>
                    <span className="font-mono text-[11px] text-muted-dev block mt-0.5 uppercase">
                      Est. Cost: {prop.estimatedCost}
                    </span>
                  </div>
                  <Link href="/dashboard/projects" className="w-full">
                    <Button size="sm" variant="secondary" className="w-full text-[12px] py-1.5">
                      Review Scope &rarr;
                    </Button>
                  </Link>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-muted-dev text-[13px]">
                No pending proposals to scope at this time.
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
