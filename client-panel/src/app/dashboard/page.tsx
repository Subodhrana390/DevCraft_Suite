"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Layers, FileText, CheckCircle2, AlertCircle, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { useAuthStore } from "../../store/authStore";
import { useProjectStore } from "../../store/projectStore";
import { useBillingStore } from "../../store/billingStore";
import Button from "../../components/ui/Button";
import CountUp from "../../components/ui/CountUp";
import Dialog from "../../components/ui/Dialog";
import Input from "../../components/ui/Input";
import Loader from "../../components/ui/Loader";
import { useReducedMotion } from "../../hooks/useReducedMotion";

export default function ClientDashboardOverview() {
  const { user } = useAuthStore();
  const reducedMotion = useReducedMotion();

  // Zustand stores
  const { projects, proposals, fetchProjects, fetchProposals, submitRequest, isLoading: projectsLoading } = useProjectStore();
  const { invoices, fetchInvoices, isLoading: invoicesLoading } = useBillingStore();

  // Fetch data on mount
  useEffect(() => {
    if (user?.id) {
      fetchProjects(user.id);
      fetchProposals(user.id);
      fetchInvoices(user.id);
    }
  }, [user?.id, fetchProjects, fetchProposals, fetchInvoices]);

  // Dialog/Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formTitle, setFormTitle] = useState("");
  const [formDesc, setFormDesc] = useState("");
  const [formBudget, setFormBudget] = useState("");
  const [formTimeline, setFormTimeline] = useState("");
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Compute metrics dynamically
  const clientProjects = projects.filter((p) => p.clientId === user?.id);
  const clientRequests = proposals.filter((p) => p.status === "pending");
  const unpaidInvoices = invoices.filter((inv) => inv.status === "due");
  const unpaidTotal = unpaidInvoices.reduce((acc, inv) => acc + inv.amount, 0);

  const activeMilestonesCount = clientProjects.reduce((acc, p) => {
    return acc + (p.milestones || []).filter((m) => m.status === "active").length;
  }, 0);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formDesc.trim()) {
      setFormError("Project Title and Description are required.");
      return;
    }
    if (!user?.id) {
      setFormError("User session not found.");
      return;
    }
    setFormError("");
    setIsSubmitting(true);
    try {
      await submitRequest({
        clientId: user.id,
        title: formTitle,
        description: formDesc,
        budget: formBudget || "TBD",
        timeline: formTimeline || "TBD"
      });
      setIsModalOpen(false);
      setFormTitle("");
      setFormDesc("");
      setFormBudget("");
      setFormTimeline("");
    } catch (err: any) {
      setFormError(err.message || "An error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const isLoadingAll = projectsLoading || invoicesLoading;

  return (
    <div className="flex flex-col gap-8 font-sans">
      
      {/* Greetings & Action Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="font-display text-[28px] font-bold text-primary-dev mb-1">
            Good morning, {user?.name.split(" ")[0]}
          </h2>
          <p className="text-[14px] text-body-dev">
            Here&apos;s where your project builds and scoping sheets stand today.
          </p>
        </div>
        <Button
          onClick={() => setIsModalOpen(true)}
          variant="primary"
          className="py-2.5 px-5 flex items-center gap-2 text-[14px]"
        >
          <Plus size={16} /> Request New Project
        </Button>
      </div>

      {isLoadingAll && clientProjects.length === 0 ? (
        <Loader className="py-20" />
      ) : (
        <>
          {/* Grid of 4 quick widgets */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Active Projects count */}
            <div className="border border-border-dev bg-surface rounded-[8px] p-6 flex flex-col justify-between min-h-[120px]">
              <span className="text-[12px] font-medium tracking-[0.1em] text-muted-dev uppercase inline-flex items-center gap-1.5">
                <Layers size={14} /> Active Projects
              </span>
              <span className="font-display text-[32px] font-bold text-primary-dev mt-3 leading-none">
                <CountUp end={clientProjects.length} />
              </span>
            </div>

            {/* Proposals pending count */}
            <div className="border border-border-dev bg-surface rounded-[8px] p-6 flex flex-col justify-between min-h-[120px]">
              <span className="text-[12px] font-medium tracking-[0.1em] text-muted-dev uppercase inline-flex items-center gap-1.5">
                <FileText size={14} /> Pending Proposals
              </span>
              <span className="font-display text-[32px] font-bold text-primary-dev mt-3 leading-none">
                <CountUp end={clientRequests.length} />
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

              {clientProjects.length > 0 ? (
                <div className="flex flex-col gap-6">
                  {clientProjects.map((p, idx) => {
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
                  No active projects. Submit requirements to launch your first delivery cycle.
                </div>
              )}
            </div>

            {/* Proposals & Inquiry checklist (Span 1) */}
            <div className="lg:col-span-1 border border-border-dev bg-surface rounded-[8px] p-6 flex flex-col gap-6 shadow-sm">
              <div className="flex justify-between items-center pb-3 border-b border-border-dev/60">
                <h3 className="font-display text-[18px] font-bold text-primary-dev">
                  Scoping Sheets
                </h3>
              </div>

              <div className="flex flex-col gap-4">
                {clientRequests.length > 0 ? (
                  clientRequests.map((prop) => (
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
                    No pending proposals. Book a scoping session or write your project details to request one.
                  </div>
                )}
              </div>
            </div>

          </div>
        </>
      )}

      {/* Project Request Dialog Form */}
      <Dialog
        isOpen={isModalOpen}
        onClose={() => !isSubmitting && setIsModalOpen(false)}
        title="Request New Project Scoping"
        maxWidth="md"
      >
        <form onSubmit={handleFormSubmit} className="flex flex-col gap-5 font-sans">
          <p className="text-[13px] text-body-dev/80 leading-normal">
            Submit your core requirements, target budget, and delivery timelines. Our engineers will draft a detailed Scoping Proposal (tech stack, milestones, breakdown costs) within 24 hours.
          </p>

          {formError && (
            <div className="text-warning-dev border border-warning-dev/30 bg-warning-dev/10 p-3 rounded text-[13px] font-semibold text-center">
              {formError}
            </div>
          )}

          <Input
            label="Project Title"
            value={formTitle}
            onChange={(e) => setFormTitle(e.target.value)}
            placeholder="e.g. Acme E-Commerce Mobile App"
            disabled={isSubmitting}
            required
          />

          <div className="flex flex-col gap-1.5 text-left">
            <label className="text-[12px] font-mono text-muted-dev uppercase tracking-wider">
              Project Description / Requirements
            </label>
            <textarea
              value={formDesc}
              onChange={(e) => setFormDesc(e.target.value)}
              placeholder="Detail your requirements, target user base, features, and integrations..."
              rows={4}
              disabled={isSubmitting}
              required
              className="w-full px-4 py-3 bg-surface border border-border-dev rounded-[8px] text-primary-dev text-[14px] focus:outline-none focus:border-accent-dev resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Target Budget"
              value={formBudget}
              onChange={(e) => setFormBudget(e.target.value)}
              placeholder="e.g. ₹5L–15L or TBD"
              disabled={isSubmitting}
            />

            <Input
              label="Target Timeline"
              value={formTimeline}
              onChange={(e) => setFormTimeline(e.target.value)}
              placeholder="e.g. 2–3 Months or TBD"
              disabled={isSubmitting}
            />
          </div>

          <div className="flex gap-3 mt-4 border-t border-border-dev pt-4">
            <Button
              type="button"
              variant="secondary"
              className="flex-1 py-2.5"
              onClick={() => setIsModalOpen(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              className="flex-1 py-2.5"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting Request..." : "Submit Scoping Request"}
            </Button>
          </div>
        </form>
      </Dialog>

    </div>
  );
}
