"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { FileSpreadsheet, Plus, Trash2, CheckCircle2 } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "../../../store/authStore";
import Input from "../../../components/ui/Input";
import Select from "../../../components/ui/Select";
import Button from "../../../components/ui/Button";
import Loader from "../../../components/ui/Loader";
import { Proposal } from "../../../types";

function ProposalsEditorContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const reqIdParam = searchParams.get("reqId") || "";
  const queryClient = useQueryClient();
  const { user } = useAuthStore();

  const [selectedReqId, setSelectedReqId] = useState(reqIdParam);
  const [estCost, setEstCost] = useState("");
  const [estDuration, setEstDuration] = useState("8 Weeks");
  const [techStackInput, setTechStackInput] = useState("");
  const [scopeInputs, setScopeInputs] = useState<string[]>(["Phase 1: Discovery & Specifications"]);
  const [successMsg, setSuccessMsg] = useState(false);

  // Sync param on load
  useEffect(() => {
    if (reqIdParam) setSelectedReqId(reqIdParam);
  }, [reqIdParam]);

  // Fetch proposals to act as request choices
  const { data: proposals = [], isLoading } = useQuery<Proposal[]>({
    queryKey: ["proposals"],
    queryFn: async () => {
      const res = await fetch("/api/proposals");
      if (!res.ok) throw new Error("Failed to fetch proposals");
      return res.json();
    },
    enabled: !!user
  });

  // Filter for pending inquiries to scope
  const requests = proposals.filter((p) => p.status === "pending");

  // Mutation to create proposal
  const createProposalMutation = useMutation({
    mutationFn: async (payload: {
      requestId: string;
      clientId: string;
      title: string;
      estimatedCost: string;
      estimatedDuration: string;
      techStack: string[];
      scope: string[];
    }) => {
      const res = await fetch("/api/proposals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error("Failed to create proposal");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["proposals"] });
      setSuccessMsg(true);
      setEstCost("");
      setTechStackInput("");
      setScopeInputs(["Phase 1: Discovery & Specifications"]);
      setTimeout(() => {
        setSuccessMsg(false);
        router.push("/admin"); // Redirect back to overview
      }, 1500);
    }
  });

  const selectOptions = [
    { label: "-- Select client project request --", value: "" },
    ...requests.map((r) => ({
      label: `[${(r.techStack?.[0] || "web").toUpperCase()}] ${r.title}`,
      value: r.id
    }))
  ];

  const handleAddScopeRow = () => {
    setScopeInputs([...scopeInputs, ""]);
  };

  const handleScopeChange = (idx: number, val: string) => {
    const updated = [...scopeInputs];
    updated[idx] = val;
    setScopeInputs(updated);
  };

  const handleRemoveScopeRow = (idx: number) => {
    if (scopeInputs.length <= 1) return;
    setScopeInputs(scopeInputs.filter((_, i) => i !== idx));
  };

  const handleCreateProposal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedReqId) {
      alert("Please select an associated project inquiry request.");
      return;
    }
    if (!estCost) {
      alert("Specify estimated cost values.");
      return;
    }

    const selectedRequest = requests.find((r) => r.id === selectedReqId);
    if (!selectedRequest) return;

    const techs = techStackInput.split(",").map((t) => t.trim()).filter(Boolean);
    const scopes = scopeInputs.map((s) => s.trim()).filter(Boolean);

    createProposalMutation.mutate({
      requestId: selectedReqId,
      clientId: selectedRequest.clientId || "u-client",
      title: selectedRequest.title || "Custom Development Scope",
      estimatedCost: estCost,
      estimatedDuration: estDuration,
      techStack: techs.length ? techs : ["Next.js", "React"],
      scope: scopes.length ? scopes : ["Discovery phase", "Deployment release"]
    });
  };

  const isPending = isLoading || createProposalMutation.isPending;

  return (
    <div className="flex flex-col gap-8 font-sans max-w-2xl">
      
      {/* Header */}
      <div>
        <h2 className="font-display text-[26px] font-bold text-primary-dev mb-1">
          Proposal Editor Workspace
        </h2>
        <p className="text-[14px] text-body-dev">
          Formulate technical scopes, estimate cost budgets, and release quotes to clients.
        </p>
      </div>

      {isLoading ? (
        <Loader className="py-12" />
      ) : (
        /* Proposal Editor form panel */
        <div className="border border-border-dev bg-surface rounded-[8px] p-6 sm:p-8 shadow-sm">
          <h3 className="font-display text-[18px] font-bold text-primary-dev pb-3 border-b border-border-dev/60 mb-6 inline-flex items-center gap-2">
            <FileSpreadsheet size={18} className="text-accent-dev" /> Scope Builder
          </h3>

          {successMsg && (
            <div className="bg-signal/15 border border-signal/30 text-signal text-[13px] p-3 rounded-[6px] text-center mb-6 flex items-center justify-center gap-2">
              <CheckCircle2 size={16} /> Proposal created and dispatched to client panel.
            </div>
          )}

          <form onSubmit={handleCreateProposal} className="flex flex-col gap-5">
            <Select
              label="Project Inquiry Reference"
              options={selectOptions}
              value={selectedReqId}
              disabled={isPending}
              onChange={(e) => setSelectedReqId(e.target.value)}
            />

            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Estimated Project Cost"
                value={estCost}
                disabled={isPending}
                onChange={(e) => setEstCost(e.target.value)}
                placeholder="e.g. ₹8,50,000"
              />
              <Input
                label="Estimated Duration"
                value={estDuration}
                disabled={isPending}
                onChange={(e) => setEstDuration(e.target.value)}
                placeholder="e.g. 8 Weeks, 3 Months"
              />
            </div>

            <Input
              label="Tech Stack Mappings (Comma-separated)"
              value={techStackInput}
              disabled={isPending}
              onChange={(e) => setTechStackInput(e.target.value)}
              placeholder="Next.js 15, React Native, Python, LangGraph, Claude 3.5"
            />

            {/* Scope lines array inputs */}
            <div className="flex flex-col gap-2">
              <label className="text-[12px] font-medium tracking-[0.15em] text-muted-dev uppercase select-none flex justify-between items-center">
                <span>Technical Scope & Phases</span>
                <button
                  type="button"
                  onClick={handleAddScopeRow}
                  disabled={isPending}
                  className="text-[11px] text-accent-dev hover:underline flex items-center gap-1 normal-case tracking-normal"
                >
                  <Plus size={12} /> Add phase
                </button>
              </label>
              <div className="flex flex-col gap-2">
                {scopeInputs.map((val, idx) => (
                  <div key={idx} className="flex gap-2 items-center">
                    <span className="font-mono text-[12px] text-muted-dev w-5">{(idx + 1).toString().padStart(2, "0")}</span>
                    <input
                      type="text"
                      value={val}
                      disabled={isPending}
                      onChange={(e) => handleScopeChange(idx, e.target.value)}
                      placeholder={`e.g. Phase ${idx + 1} milestone details...`}
                      className="flex-grow px-3 py-1.5 bg-surface border border-border-dev rounded-[6px] text-primary-dev text-[14px] focus:outline-none focus:border-accent-dev"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveScopeRow(idx)}
                      className="p-2 border border-border-dev/60 hover:border-warning-dev text-muted-dev hover:text-warning-dev rounded-[4px] transition-colors shrink-0 disabled:opacity-30"
                      disabled={scopeInputs.length <= 1 || isPending}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <Button type="submit" variant="primary" className="py-2.5 mt-2" disabled={isPending}>
              {createProposalMutation.isPending ? "Publishing..." : "Publish Proposal"}
            </Button>
          </form>
        </div>
      )}

    </div>
  );
}

export default function AdminProposalsPage() {
  return (
    <Suspense fallback={<div className="text-muted-dev font-sans text-center py-20">Loading scope editor...</div>}>
      <ProposalsEditorContent />
    </Suspense>
  );
}
