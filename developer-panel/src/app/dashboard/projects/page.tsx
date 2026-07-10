"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, X, Eye, ArrowRight, Layers, FileText } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "../../../store/authStore";
import Button from "../../../components/ui/Button";
import Dialog from "../../../components/ui/Dialog";
import Loader from "../../../components/ui/Loader";
import { Project, Proposal } from "../../../types";

export default function ClientProjectsPage() {
  const { user } = useAuthStore();
  const queryClient = useQueryClient();

  const [selectedProposal, setSelectedProposal] = useState<Proposal | null>(null);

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

  // Fetch proposals
  const { data: proposals = [], isLoading: proposalsLoading } = useQuery<Proposal[]>({
    queryKey: ["proposals"],
    queryFn: async () => {
      const res = await fetch("/api/proposals");
      if (!res.ok) throw new Error("Failed to fetch proposals");
      return res.json();
    },
    enabled: !!user
  });

  const clientProjects = projects;
  const clientProposals = proposals.filter((p) => p.status === "pending");

  // Mutation to approve/reject scoping proposals
  const proposalActionMutation = useMutation({
    mutationFn: async ({ id, approve }: { id: string; approve: boolean }) => {
      const res = await fetch("/api/proposals", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: approve ? "approved" : "rejected" })
      });
      if (!res.ok) throw new Error("Failed to update proposal");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      queryClient.invalidateQueries({ queryKey: ["proposals"] });
      setSelectedProposal(null);
    }
  });

  const handleProposalAction = (id: string, approve: boolean) => {
    proposalActionMutation.mutate({ id, approve });
  };

  const isLoading = projectsLoading || proposalsLoading;

  return (
    <div className="flex flex-col gap-8 font-sans">
      
      {/* Header */}
      <div>
        <h2 className="font-display text-[26px] font-bold text-primary-dev mb-1">
          Projects & Proposals
        </h2>
        <p className="text-[14px] text-body-dev">
          Approve project scopes, track milestones, and view deliverable histories.
        </p>
      </div>

      {isLoading && clientProjects.length === 0 ? (
        <Loader className="py-20" />
      ) : (
        /* Grid: Active Projects on Left, Proposals on Right */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Active Projects List (Col 8) */}
          <div className="lg:col-span-8 border border-border-dev bg-surface rounded-[8px] p-6 flex flex-col gap-6 shadow-sm">
            <div className="flex items-center gap-2 pb-3 border-b border-border-dev/60">
              <Layers size={18} className="text-accent-dev" />
              <h3 className="font-display text-[18px] font-bold text-primary-dev">
                Active Projects
              </h3>
            </div>

            {clientProjects.length > 0 ? (
              <div className="flex flex-col gap-4">
                {clientProjects.map((p) => (
                  <div key={p.id} className="border border-border-dev bg-ink/20 rounded-[8px] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 hover:border-accent-dev/30 transition-colors">
                    <div className="flex flex-col gap-1.5 max-w-[70%]">
                      <h4 className="font-display font-bold text-[18px] text-primary-dev leading-tight">
                        {p.title}
                      </h4>
                      <div className="flex flex-wrap gap-2 text-[12px] text-muted-dev">
                        <span>Started: {p.startDate}</span>
                        <span>&middot;</span>
                        <span>Est. Delivery: {p.estDeliveryDate}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                      <div className="flex flex-col items-end gap-1">
                        <span className="font-mono text-[13px] font-bold text-primary-dev">
                          {p.progress}% Complete
                        </span>
                        <span className="font-mono text-[10px] text-signal uppercase tracking-wider">
                          {p.status.replace("_", " ")}
                        </span>
                      </div>
                      <Link href={`/dashboard/projects/${p.id}`}>
                        <Button size="sm" variant="secondary">
                          View timeline <ArrowRight size={14} className="ml-1.5" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-muted-dev text-[14px]">
                No active projects assigned.
              </div>
            )}
          </div>

          {/* Scoping proposals (Col 4) */}
          <div className="lg:col-span-4 border border-border-dev bg-surface rounded-[8px] p-6 flex flex-col gap-6 shadow-sm">
            <div className="flex items-center gap-2 pb-3 border-b border-border-dev/60">
              <FileText size={18} className="text-accent-dev" />
              <h3 className="font-display text-[18px] font-bold text-primary-dev">
                Scoping Proposals
              </h3>
            </div>

            {clientProposals.length > 0 ? (
              <div className="flex flex-col gap-4">
                {clientProposals.map((prop) => (
                  <div key={prop.id} className="border border-border-dev bg-ink/20 rounded-[8px] p-4 flex flex-col gap-4">
                    <div>
                      <h4 className="font-display font-bold text-[15px] text-primary-dev leading-normal">
                        {prop.title}
                      </h4>
                      <div className="font-mono text-[11px] text-muted-dev mt-1 uppercase">
                        Est: {prop.estimatedCost} &middot; {prop.estimatedDuration}
                      </div>
                    </div>

                    <div className="flex gap-2 w-full">
                      <Button
                        size="sm"
                        variant="primary"
                        className="flex-1 text-[12px] py-1.5"
                        onClick={() => setSelectedProposal(prop)}
                      >
                        <Eye size={13} className="mr-1.5" /> View Scope
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-muted-dev text-[13px]">
                No pending proposals. Use client scoping requests to review.
              </div>
            )}
          </div>

        </div>
      )}

      {/* Scope Viewer Dialog Modal */}
      <Dialog
        isOpen={!!selectedProposal}
        onClose={() => !proposalActionMutation.isPending && setSelectedProposal(null)}
        title={selectedProposal?.title}
        maxWidth="lg"
      >
        {selectedProposal && (
          <div className="flex flex-col gap-5 font-sans">
            <div className="grid grid-cols-2 gap-4 border-b border-border-dev/60 pb-4">
              <div>
                <span className="font-mono text-[10px] text-muted-dev uppercase block tracking-wider">Estimated Cost</span>
                <span className="font-display text-[18px] font-bold text-primary-dev">{selectedProposal.estimatedCost}</span>
              </div>
              <div>
                <span className="font-mono text-[10px] text-muted-dev uppercase block tracking-wider">Project Duration</span>
                <span className="font-display text-[18px] font-bold text-primary-dev">{selectedProposal.estimatedDuration}</span>
              </div>
            </div>

            {/* Scope steps list */}
            <div>
              <span className="font-mono text-[11px] text-accent-dev tracking-widest block uppercase mb-3">
                // TARGET SCOPE DETAILS
              </span>
              <ul className="flex flex-col gap-2.5 text-[14px]">
                {(selectedProposal.scope || []).map((step, idx) => (
                  <li key={idx} className="flex gap-3 text-primary-dev leading-normal">
                    <span className="font-mono text-accent-dev font-bold">{(idx + 1).toString().padStart(2, "0")}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack list */}
            <div className="border-t border-border-dev/60 pt-4">
              <span className="font-mono text-[11px] text-muted-dev tracking-widest block uppercase mb-3">
                // COMPILATION TECH STACK
              </span>
              <div className="flex flex-wrap gap-1.5">
                {(selectedProposal.techStack || []).map((tech, idx) => (
                  <span
                    key={idx}
                    className="font-mono text-[11px] text-primary-dev bg-border-dev/30 px-2 py-0.5 rounded border border-border-dev/50"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Accept / Reject actions */}
            <div className="flex gap-3 pt-4 border-t border-border-dev/60 mt-2">
              <Button
                variant="danger"
                size="md"
                className="flex-1"
                disabled={proposalActionMutation.isPending}
                onClick={() => handleProposalAction(selectedProposal.id, false)}
              >
                <X size={15} className="mr-1.5" /> Reject Proposal
              </Button>
              <Button
                variant="primary"
                size="md"
                className="flex-1"
                disabled={proposalActionMutation.isPending}
                onClick={() => handleProposalAction(selectedProposal.id, true)}
              >
                <Check size={15} className="mr-1.5" /> Approve & Launch Project
              </Button>
            </div>

          </div>
        )}
      </Dialog>

    </div>
  );
}
