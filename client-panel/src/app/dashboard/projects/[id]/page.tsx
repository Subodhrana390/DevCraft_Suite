"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ChevronLeft, Check, Circle, Download, Upload, Clock, User } from "lucide-react";
import { motion } from "framer-motion";
import { useAuthStore } from "../../../../store/authStore";
import { useProjectStore } from "../../../../store/projectStore";
import Button from "../../../../components/ui/Button";
import Input from "../../../../components/ui/Input";
import Loader from "../../../../components/ui/Loader";
import { useReducedMotion } from "../../../../hooks/useReducedMotion";



export default function ClientProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params.id as string;

  const { user } = useAuthStore();
  const reducedMotion = useReducedMotion();

  // Zustand store
  const {
    projects,
    deliverables,
    fetchProjects,
    fetchDeliverables,
    updateMilestone,
    uploadDeliverable,
    approveDeliverable,
    isLoading
  } = useProjectStore();

  // Form states for uploading a deliverable
  const [delTitle, setDelTitle] = useState("");
  const [delUrl, setDelUrl] = useState("");
  const [uploadError, setUploadError] = useState("");
  const [isActionPending, setIsActionPending] = useState(false);

  // Fetch data on mount / projectId change
  useEffect(() => {
    if (user?.id) {
      fetchProjects(user.id);
    }
  }, [user?.id, fetchProjects]);

  useEffect(() => {
    if (projectId) {
      fetchDeliverables(projectId);
    }
  }, [projectId, fetchDeliverables]);

  const project = projects.find((p) => p.id === projectId);
  const projectDeliverables = deliverables;

  if (isLoading && !project) {
    return (
      <Loader className="py-20" />
    );
  }

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center font-sans gap-4">
        <p className="text-muted-dev">Project not found or channel closed.</p>
        <Link href="/dashboard/projects">
          <Button variant="secondary">Back to Projects</Button>
        </Link>
      </div>
    );
  }

  const handleUploadDeliverable = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!delTitle.trim()) {
      setUploadError("Provide a file/deliverable description title.");
      return;
    }
    setUploadError("");
    setIsActionPending(true);
    try {
      await uploadDeliverable({
        projectId,
        title: delTitle,
        fileUrl: delUrl || "#",
        fileSize: "Repository ZIP (4.8 MB)",
        uploadedBy: user?.name || "Developer"
      });
      setDelTitle("");
      setDelUrl("");
    } catch (err) {
      console.error(err);
    } finally {
      setIsActionPending(false);
    }
  };

  const handleMilestoneToggle = async (milestoneId: string, currentStatus: "done" | "active" | "upcoming") => {
    if (user?.role !== "admin" || !user?.id) return;

    let nextStatus: "done" | "active" | "upcoming";
    let nextProgress: number;

    if (currentStatus === "upcoming") {
      nextStatus = "active";
      nextProgress = 50;
    } else if (currentStatus === "active") {
      nextStatus = "done";
      nextProgress = 100;
    } else {
      nextStatus = "upcoming";
      nextProgress = 0;
    }

    setIsActionPending(true);
    try {
      await updateMilestone(projectId, milestoneId, nextProgress, nextStatus, user.id);
    } catch (err) {
      console.error(err);
    } finally {
      setIsActionPending(false);
    }
  };

  const handleApproveDeliverable = async (deliverableId: string) => {
    setIsActionPending(true);
    try {
      await approveDeliverable(deliverableId, projectId);
    } catch (err) {
      console.error(err);
    } finally {
      setIsActionPending(false);
    }
  };

  return (
    <div className="flex flex-col gap-8 font-sans">
      
      {/* Back link & Header */}
      <div className="flex flex-col gap-3">
        <Link
          href={user?.role === "admin" ? `${process.env.NEXT_PUBLIC_ADMIN_URL || "http://localhost:3001"}/admin/projects` : "/dashboard/projects"}
          className="flex items-center gap-1.5 text-accent-dev hover:text-accent-dev/80 font-sans text-[14px] font-semibold self-start"
        >
          <ChevronLeft size={16} /> Back to projects
        </Link>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="font-display text-[26px] font-bold text-primary-dev leading-tight">
              {project.title}
            </h2>
            <div className="flex flex-wrap gap-2 text-[12px] text-muted-dev mt-1">
              <span>Channel: {project.serviceType.toUpperCase()} BUILD</span>
              <span>&middot;</span>
              <span>Timeline: {project.startDate} &mdash; {project.estDeliveryDate}</span>
            </div>
          </div>
          <span className="font-mono text-[12px] px-3 py-1 rounded border border-signal/40 bg-signal/15 text-signal font-bold uppercase tracking-wider">
            ● {project.status.replace("_", " ")}
          </span>
        </div>
      </div>

      {/* Main Details Panel grids */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Milestones Tracker timeline (Col 6) */}
        <div className="lg:col-span-6 border border-border-dev bg-surface rounded-[8px] p-6 sm:p-8 shadow-sm">
          <div className="pb-3 border-b border-border-dev/60 mb-6 flex justify-between items-center">
            <h3 className="font-display text-[18px] font-bold text-primary-dev">
              Milestone Timeline
            </h3>
            {user?.role === "admin" ? (
              <span className="font-mono text-[10px] text-accent-dev">// CLICK A ROW TO ROTATE STATUS</span>
            ) : null}
          </div>

          <div className="relative pl-6 ml-3 flex flex-col gap-8">
            {/* vertical connector line */}
            <motion.div
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{
                duration: reducedMotion ? 0 : 0.4,
                ease: "easeOut"
              }}
              style={{ transformOrigin: "top" }}
              className="absolute left-0 top-2 bottom-2 w-[2px] bg-border-dev will-change-transform"
            />

            {(project.milestones || []).map((m, idx) => {
              const isDone = m.status === "done";
              const isActive = m.status === "active";
              
              return (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.25,
                    delay: reducedMotion ? 0 : idx * 0.08,
                    ease: "easeOut"
                  }}
                  onClick={() => handleMilestoneToggle(m.id, m.status as any)}
                  className={`relative flex flex-col gap-1 ${
                    user?.role === "admin"
                      ? "cursor-pointer group hover:bg-border-dev/20 p-2 rounded -ml-2"
                      : ""
                  }`}
                >
                  {/* Bullet indicator */}
                  <div className="absolute -left-[32px] top-1 bg-surface z-10 p-0.5">
                    {isDone ? (
                      <div className="h-4.5 w-4.5 rounded-full bg-signal text-ink flex items-center justify-center text-[10px]">
                        <Check size={11} strokeWidth={3} />
                      </div>
                    ) : isActive ? (
                      <div className="h-4.5 w-4.5 rounded-full bg-accent-dev flex items-center justify-center active-milestone-sonar">
                        <div className="h-1.5 w-1.5 rounded-full bg-[#FFFFFF]" />
                      </div>
                    ) : (
                      <Circle size={18} className="text-muted-dev bg-surface" />
                    )}
                  </div>
 
                  <div className="flex justify-between items-start gap-4">
                    <h4 className={`font-display font-semibold text-[15px] ${isDone ? "text-primary-dev" : "text-primary-dev/80"}`}>
                      {m.title}
                    </h4>
                    <span className="font-mono text-[12px] font-bold text-muted-dev shrink-0">
                      {m.progress}%
                    </span>
                  </div>
                  {m.dueDate && (
                    <span className="font-sans text-[12px] text-muted-dev">
                      Due by: {m.dueDate}
                    </span>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Deliverables Panel & Upload form (Col 6) */}
        <div className="lg:col-span-6 flex flex-col gap-8">
          
          {/* Deliverables display list */}
          <div className="border border-border-dev bg-surface rounded-[8px] p-6 shadow-sm">
            <h3 className="font-display text-[18px] font-bold text-primary-dev pb-3 border-b border-border-dev/60 mb-6">
              Deliverables List
            </h3>

            {projectDeliverables.length > 0 ? (
              <div className="flex flex-col gap-4">
                {projectDeliverables.map((del) => (
                  <div key={del.id} className="border border-border-dev/80 bg-ink/30 rounded-[6px] p-4 flex justify-between items-start gap-4 hover:border-border-dev transition-colors">
                    <div className="flex flex-col gap-1.5 max-w-[70%]">
                      <h4 className="font-sans font-bold text-[14px] text-primary-dev leading-snug break-words">
                        {del.title}
                      </h4>
                      <div className="flex flex-wrap gap-x-2 gap-y-1 text-[11px] text-muted-dev">
                        <span className="flex items-center gap-1"><User size={10} /> {del.uploadedBy}</span>
                        <span>&middot;</span>
                        <span className="flex items-center gap-1"><Clock size={10} /> {del.uploadedAt}</span>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2.5 shrink-0">
                      {del.approved ? (
                        <span className="font-mono text-[10px] text-signal font-bold uppercase tracking-wider bg-signal/10 px-2 py-0.5 rounded border border-signal/25">
                          ✓ APPROVED
                        </span>
                      ) : user?.role === "client" ? (
                        <Button
                          size="sm"
                          variant="secondary"
                          className="text-[11px] py-1 border-accent-dev/40 text-accent-dev hover:bg-accent-dev hover:text-[#FFFFFF]"
                          disabled={isActionPending}
                          onClick={() => handleApproveDeliverable(del.id)}
                        >
                          Approve Release
                        </Button>
                      ) : (
                        <span className="font-mono text-[10px] text-warning-dev font-bold uppercase tracking-wider bg-warning-dev/10 px-2 py-0.5 rounded border border-warning-dev/25">
                          PENDING REVIEW
                        </span>
                      )}
                      
                      <a href={del.fileUrl} className="text-muted-dev hover:text-primary-dev transition-colors p-1" aria-label="Download deliverable">
                        <Download size={15} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-dev text-[13px]">
                No files uploaded for this build phase.
              </div>
            )}
          </div>

          {/* Developer File Upload form (admin only on main website) */}
          {user?.role === "admin" && (
            <div className="border border-border-dev bg-surface rounded-[8px] p-6 shadow-sm">
              <h3 className="font-display text-[18px] font-bold text-primary-dev pb-3 border-b border-border-dev/60 mb-6 inline-flex items-center gap-2">
                <Upload size={18} className="text-accent-dev" /> Upload Deliverable
              </h3>

              <form onSubmit={handleUploadDeliverable} className="flex flex-col gap-4">
                <Input
                  label="Deliverable Description / Title"
                  error={uploadError}
                  value={delTitle}
                  onChange={(e) => setDelTitle(e.target.value)}
                  placeholder="e.g. Design Wireframes PDF, Landing Page Code ZIP"
                  disabled={isActionPending}
                />

                <Input
                  label="Asset File URL (Optional)"
                  value={delUrl}
                  onChange={(e) => setDelUrl(e.target.value)}
                  placeholder="e.g. Figma Link or Google Drive link"
                  disabled={isActionPending}
                />

                <Button
                  type="submit"
                  variant="primary"
                  className="py-2.5 mt-2"
                  disabled={isActionPending}
                >
                  {isActionPending ? "Publishing..." : "Publish Deliverable"}
                </Button>
              </form>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
