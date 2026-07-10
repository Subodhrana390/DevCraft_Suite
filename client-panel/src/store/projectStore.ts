import { create } from "zustand";
import { Project, Proposal, Deliverable } from "../types";

interface ProjectState {
  projects: Project[];
  proposals: Proposal[];
  deliverables: Deliverable[];
  isLoading: boolean;
  error: string | null;

  fetchProjects: (clientId: string) => Promise<void>;
  fetchProposals: (clientId: string) => Promise<void>;
  fetchDeliverables: (projectId: string) => Promise<void>;

  submitRequest: (request: {
    clientId: string;
    title: string;
    description: string;
    budget: string;
    timeline: string;
  }) => Promise<void>;
  
  updateProposalStatus: (id: string, status: "approved" | "rejected", clientId: string) => Promise<void>;
  updateMilestone: (projectId: string, milestoneId: string, progress: number, status: "done" | "active" | "upcoming", clientId: string) => Promise<void>;
  uploadDeliverable: (newDel: {
    projectId: string;
    title: string;
    fileUrl: string;
    fileSize: string;
    uploadedBy: string;
  }) => Promise<void>;
  approveDeliverable: (deliverableId: string, projectId: string) => Promise<void>;
}

export const useProjectStore = create<ProjectState>((set, get) => ({
  projects: [],
  proposals: [],
  deliverables: [],
  isLoading: false,
  error: null,

  fetchProjects: async (clientId) => {
    set({ isLoading: true, error: null });
    try {
      const res = await fetch(`/api/projects?clientId=${clientId}`);
      if (!res.ok) throw new Error("Failed to fetch projects");
      const data = await res.json();
      set({ projects: data });
    } catch (err: any) {
      set({ error: err.message });
    } finally {
      set({ isLoading: false });
    }
  },

  fetchProposals: async (clientId) => {
    set({ isLoading: true, error: null });
    try {
      const res = await fetch(`/api/proposals?clientId=${clientId}`);
      if (!res.ok) throw new Error("Failed to fetch proposals");
      const data = await res.json();
      set({ proposals: data });
    } catch (err: any) {
      set({ error: err.message });
    } finally {
      set({ isLoading: false });
    }
  },

  fetchDeliverables: async (projectId) => {
    try {
      const res = await fetch(`/api/deliverables?projectId=${projectId}`);
      if (!res.ok) throw new Error("Failed to fetch deliverables");
      const data = await res.json();
      set({ deliverables: data });
    } catch (err: any) {
      console.error(err);
    }
  },

  submitRequest: async (request) => {
    set({ isLoading: true, error: null });
    try {
      const res = await fetch("/api/proposals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request)
      });
      if (!res.ok) throw new Error("Failed to submit request");
      await get().fetchProposals(request.clientId);
    } catch (err: any) {
      set({ error: err.message });
      throw err;
    } finally {
      set({ isLoading: false });
    }
  },

  updateProposalStatus: async (id, status, clientId) => {
    try {
      const res = await fetch("/api/proposals", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status })
      });
      if (!res.ok) throw new Error("Failed to update proposal");
      await get().fetchProposals(clientId);
      await get().fetchProjects(clientId);
    } catch (err: any) {
      console.error(err);
      throw err;
    }
  },

  updateMilestone: async (projectId, milestoneId, progress, status, clientId) => {
    try {
      const res = await fetch("/api/projects", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId, milestoneId, progress, status })
      });
      if (!res.ok) throw new Error("Failed to update milestone");
      await get().fetchProjects(clientId);
    } catch (err: any) {
      console.error(err);
    }
  },

  uploadDeliverable: async (newDel) => {
    try {
      const res = await fetch("/api/deliverables", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newDel)
      });
      if (!res.ok) throw new Error("Failed to upload deliverable");
      await get().fetchDeliverables(newDel.projectId);
    } catch (err: any) {
      console.error(err);
    }
  },

  approveDeliverable: async (deliverableId, projectId) => {
    try {
      const res = await fetch("/api/deliverables", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: deliverableId, approved: true })
      });
      if (!res.ok) throw new Error("Failed to approve deliverable");
      await get().fetchDeliverables(projectId);
    } catch (err: any) {
      console.error(err);
    }
  }
}));
