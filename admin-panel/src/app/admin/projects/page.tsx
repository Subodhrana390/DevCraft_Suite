"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Layers, UserCheck, ArrowRight } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "../../../store/authStore";
import Button from "../../../components/ui/Button";
import Loader from "../../../components/ui/Loader";
import { Project } from "../../../types";



export default function AdminProjectsPage() {
  const { user } = useAuthStore();
  const queryClient = useQueryClient();

  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [devInput, setDevInput] = useState("");

  // Fetch projects list
  const { data: projects = [], isLoading } = useQuery<Project[]>({
    queryKey: ["projects"],
    queryFn: async () => {
      const res = await fetch("/api/projects");
      if (!res.ok) throw new Error("Failed to fetch projects");
      return res.json();
    },
    enabled: !!user
  });

  // Mutation to update assigned developers
  const assignDevsMutation = useMutation({
    mutationFn: async ({ projectId, developers }: { projectId: string; developers: string[] }) => {
      const res = await fetch("/api/projects", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId, assignedDevelopers: developers })
      });
      if (!res.ok) throw new Error("Failed to assign developers");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      setEditingProjectId(null);
      setDevInput("");
    }
  });

  const handleSaveDevs = (projectId: string) => {
    const devsList = devInput.split(",").map((d) => d.trim()).filter(Boolean);
    assignDevsMutation.mutate({
      projectId,
      developers: devsList.length ? devsList : ["Ramesh Kumar"]
    });
  };

  const handleStartEdit = (p: Project) => {
    setEditingProjectId(p.id);
    setDevInput((p.assignedDevelopers || []).join(", "));
  };

  return (
    <div className="flex flex-col gap-8 font-sans">
      
      {/* Header */}
      <div>
        <h2 className="font-display text-[26px] font-bold text-primary-dev mb-1">
          System Project builds
        </h2>
        <p className="text-[14px] text-body-dev">
          Manage milestones progress, allocate engineering tasks, and check codebase releases.
        </p>
      </div>

      {isLoading && projects.length === 0 ? (
        <Loader className="py-20" />
      ) : (
        /* Projects Grid list */
        <div className="border border-border-dev bg-surface rounded-[8px] p-6 flex flex-col gap-6 shadow-sm">
          <div className="flex items-center gap-2 pb-3 border-b border-border-dev/60">
            <Layers size={18} className="text-accent-dev" />
            <h3 className="font-display text-[18px] font-bold text-primary-dev">
              Active Builds
            </h3>
          </div>

          {projects.length > 0 ? (
            <div className="flex flex-col gap-6">
              {projects.map((p) => {
                const isEditing = editingProjectId === p.id;
                const isSaving = assignDevsMutation.isPending && editingProjectId === p.id;
                
                return (
                  <div key={p.id} className="border border-border-dev bg-ink/20 rounded-[8px] p-6 flex flex-col gap-4">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div>
                        <h4 className="font-display font-bold text-[18px] text-primary-dev leading-snug">
                          {p.title}
                        </h4>
                        <span className="font-mono text-[11px] text-muted-dev uppercase block mt-1">
                          Channel: {p.serviceType.toUpperCase()} BUILD &middot; Start: {p.startDate}
                        </span>
                      </div>

                      <span className="font-mono text-[11px] px-2 py-0.5 rounded border border-signal/40 bg-signal/10 text-signal font-bold tracking-wider">
                        {p.status.toUpperCase()}
                      </span>
                    </div>

                    {/* Dev Allocator widget */}
                    <div className="border-t border-b border-border-dev/40 py-4 my-1 flex flex-col sm:flex-row justify-between sm:items-center gap-4 text-[13px]">
                      <div className="flex items-center gap-2.5">
                        <UserCheck size={16} className="text-accent-dev" />
                        {isEditing ? (
                          <div className="flex gap-2 items-center">
                            <input
                              type="text"
                              value={devInput}
                              onChange={(e) => setDevInput(e.target.value)}
                              disabled={isSaving}
                              className="px-2 py-1 bg-surface border border-border-dev rounded text-[13px] text-primary-dev focus:outline-none"
                              placeholder="Dev names comma-separated"
                            />
                            <Button size="sm" variant="primary" onClick={() => handleSaveDevs(p.id)} disabled={isSaving} className="py-1">
                              {isSaving ? "Saving..." : "Save"}
                            </Button>
                            <Button size="sm" variant="ghost" onClick={() => setEditingProjectId(null)} disabled={isSaving} className="py-1">
                              Cancel
                            </Button>
                          </div>
                        ) : (
                          <div className="text-body-dev">
                            Allocated Engine: <span className="text-primary-dev font-semibold">{(p.assignedDevelopers || []).join(", ")}</span>
                          </div>
                        )}
                      </div>
                      {!isEditing && (
                        <button
                          onClick={() => handleStartEdit(p)}
                          className="text-[12px] text-accent-dev hover:underline"
                        >
                          Re-allocate developers
                        </button>
                      )}
                    </div>

                    {/* Progress slide */}
                    <div className="flex items-center justify-between gap-6">
                      <div className="flex-grow flex items-center gap-4">
                        <div className="relative h-2 w-full bg-border-dev rounded-full overflow-hidden">
                          <div
                            className="h-full bg-accent-dev rounded-full"
                            style={{ width: `${p.progress}%` }}
                          />
                        </div>
                        <span className="font-mono text-[13px] font-bold text-primary-dev w-10 text-right shrink-0">
                          {p.progress}%
                        </span>
                      </div>

                      <a href={`${process.env.NEXT_PUBLIC_DEVELOPER_URL || "http://localhost:3002"}/dashboard/projects/${p.id}`} target="_blank" rel="noopener noreferrer">
                        <Button size="sm" variant="secondary" className="shrink-0">
                          Dev Console <ArrowRight size={14} className="ml-1.5" />
                        </Button>
                      </a>
                    </div>

                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-dev text-[14px]">
              No projects in system builds.
            </div>
          )}
        </div>
      )}

    </div>
  );
}
