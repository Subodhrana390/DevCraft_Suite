import { create } from "zustand";
import { Project, ProjectRequest, Proposal, Milestone, Deliverable } from "../types";
import { mockProjects, mockProjectRequests, mockProposals } from "../lib/dummyData";

interface ProjectState {
  projects: Project[];
  requests: ProjectRequest[];
  proposals: Proposal[];
  deliverables: Deliverable[];
  
  // Actions
  submitRequest: (request: Omit<ProjectRequest, "id" | "createdAt" | "status">) => void;
  updateRequestStatus: (id: string, status: ProjectRequest["status"]) => void;
  createProposal: (proposal: Omit<Proposal, "id" | "createdAt" | "status">) => void;
  updateProposalStatus: (id: string, status: Proposal["status"]) => void;
  updateMilestone: (projectId: string, milestoneId: string, progress: number, status: Milestone["status"]) => void;
  uploadDeliverable: (projectId: string, title: string, fileUrl: string, fileSize: string, uploadedBy: string) => void;
  approveDeliverable: (deliverableId: string) => void;
  assignDevs: (projectId: string, developers: string[]) => void;
}

export const useProjectStore = create<ProjectState>((set) => ({
  projects: mockProjects,
  requests: mockProjectRequests,
  proposals: mockProposals,
  deliverables: [
    {
      id: "del-1",
      projectId: "p-1",
      title: "Discovery Layout Spec Documentation.pdf",
      fileUrl: "#",
      fileSize: "2.4 MB",
      uploadedBy: "Vikram Dev",
      uploadedAt: "2026-04-01",
      version: "v1.0",
      approved: true
    },
    {
      id: "del-2",
      projectId: "p-1",
      title: "Acme SaaS Design Specs V2 (Figma)",
      fileUrl: "#",
      fileSize: "Figma Link",
      uploadedBy: "Vikram Dev",
      uploadedAt: "2026-05-02",
      version: "v2.0",
      approved: true
    },
    {
      id: "del-3",
      projectId: "p-1",
      title: "Acme Dashboard Frontend Shell Integration",
      fileUrl: "#",
      fileSize: "Repository ZIP",
      uploadedBy: "Ramesh Kumar",
      uploadedAt: "2026-06-12",
      version: "v0.8-beta",
      approved: false
    }
  ],

  submitRequest: (request) => {
    const newRequest: ProjectRequest = {
      ...request,
      id: `req-${Math.floor(Math.random() * 10000)}`,
      createdAt: new Date().toISOString(),
      status: "pending"
    };
    set((state) => ({
      requests: [newRequest, ...state.requests]
    }));
  },

  updateRequestStatus: (id, status) => {
    set((state) => ({
      requests: state.requests.map((r) => (r.id === id ? { ...r, status } : r))
    }));
  },

  createProposal: (proposal) => {
    const newProposal: Proposal = {
      ...proposal,
      id: `prop-${Math.floor(Math.random() * 10000)}`,
      createdAt: new Date().toISOString(),
      status: "pending"
    };
    set((state) => ({
      proposals: [newProposal, ...state.proposals]
    }));
  },

  updateProposalStatus: (id, status) => {
    set((state) => {
      const targetProposal = state.proposals.find((p) => p.id === id);
      const updatedProposals = state.proposals.map((p) => (p.id === id ? { ...p, status } : p));
      
      // If approved, create a corresponding active project
      let updatedProjects = state.projects;
      if (status === "approved" && targetProposal) {
        const associatedRequest = state.requests.find((r) => r.id === targetProposal.requestId);
        const newProject: Project = {
          id: `p-${Math.floor(Math.random() * 10000)}`,
          clientId: associatedRequest?.clientId || "u-client",
          proposalId: targetProposal.id,
          title: associatedRequest?.title || targetProposal.title,
          serviceType: associatedRequest?.serviceType || "web",
          status: "active",
          progress: 0,
          startDate: new Date().toISOString().split("T")[0],
          estDeliveryDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString().split("T")[0], // +60 days
          assignedDevelopers: ["Ramesh Kumar"],
          latestUpdate: "Project initiated from approved proposal.",
          milestones: targetProposal.scope.map((s, idx) => ({
            id: `m-${idx}`,
            title: s.split(": ")[1] || s,
            status: idx === 0 ? "active" : "upcoming",
            progress: 0
          }))
        };
        updatedProjects = [...state.projects, newProject];
      }

      return {
        proposals: updatedProposals,
        projects: updatedProjects
      };
    });
  },

  updateMilestone: (projectId, milestoneId, progress, status) => {
    set((state) => ({
      projects: state.projects.map((p) => {
        if (p.id !== projectId) return p;

        const updatedMilestones = p.milestones.map((m) =>
          m.id === milestoneId ? { ...m, progress, status } : m
        );

        // Recompute overall progress based on milestones
        const totalProgress = updatedMilestones.reduce((acc, m) => acc + m.progress, 0);
        const avgProgress = Math.round(totalProgress / updatedMilestones.length);

        let projectStatus = p.status;
        if (avgProgress === 100) {
          projectStatus = "completed";
        } else if (progress > 0 && status === "active") {
          projectStatus = "active";
        }

        return {
          ...p,
          milestones: updatedMilestones,
          progress: avgProgress,
          status: projectStatus,
          latestUpdate: `Milestone "${updatedMilestones.find(m => m.id === milestoneId)?.title}" status updated to: ${status} (${progress}%).`
        };
      })
    }));
  },

  uploadDeliverable: (projectId, title, fileUrl, fileSize, uploadedBy) => {
    const newDeliverable: Deliverable = {
      id: `del-${Math.floor(Math.random() * 10000)}`,
      projectId,
      title,
      fileUrl,
      fileSize,
      uploadedBy,
      uploadedAt: new Date().toISOString().split("T")[0],
      version: `v1.${Math.floor(Math.random() * 10)}`,
      approved: false
    };
    set((state) => ({
      deliverables: [newDeliverable, ...state.deliverables]
    }));
  },

  approveDeliverable: (deliverableId) => {
    set((state) => ({
      deliverables: state.deliverables.map((d) =>
        d.id === deliverableId ? { ...d, approved: true } : d
      )
    }));
  },

  assignDevs: (projectId, developers) => {
    set((state) => ({
      projects: state.projects.map((p) =>
        p.id === projectId ? { ...p, assignedDevelopers: developers } : p
      )
    }));
  }
}));
