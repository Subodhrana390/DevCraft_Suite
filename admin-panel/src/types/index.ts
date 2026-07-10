export type UserRole = "guest" | "client" | "developer" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: UserRole;
  phone?: string;
  company?: string;
}

export interface Service {
  id: string;
  title: string;
  category: "web" | "mobile" | "ai" | "rag";
  description: string;
  technologies: string[];
  pricingModel: string;
  featured: boolean;
}

export interface ProjectRequest {
  id: string;
  clientId: string;
  clientName: string;
  clientEmail: string;
  serviceId?: string;
  serviceType: "web" | "mobile" | "ai" | "rag";
  title: string;
  requirements: string;
  budget: string;
  timeline: string;
  attachments?: string[];
  status: "pending" | "reviewed" | "proposal_sent" | "accepted" | "rejected";
  createdAt: string;
  company?: string;
}

export interface Proposal {
  id: string;
  requestId: string;
  clientId?: string;
  title: string;
  description?: string;
  estimatedCost: string;
  estimatedDuration: string;
  techStack: string[];
  scope: string[];
  status: "pending" | "approved" | "rejected" | "reviewed";
  createdAt: string;
}

export interface ConsultationBooking {
  id: string;
  clientName: string;
  clientEmail: string;
  date: string;
  timeSlot: string;
  notes?: string;
  status: "scheduled" | "completed" | "cancelled";
  createdAt: string;
}

export interface Milestone {
  id: string;
  title: string;
  status: "done" | "active" | "upcoming";
  progress: number; // percentage
  dueDate?: string;
}

export interface Deliverable {
  id: string;
  projectId: string;
  title: string;
  fileUrl: string;
  fileSize?: string;
  uploadedBy: string;
  uploadedAt: string;
  version: string;
  approved?: boolean;
}

export interface Project {
  id: string;
  clientId: string;
  proposalId: string;
  title: string;
  serviceType: "web" | "mobile" | "ai" | "rag";
  status: "active" | "in_review" | "completed";
  progress: number; // 0 to 100
  milestones: Milestone[];
  assignedDevelopers: string[];
  latestUpdate?: string;
  startDate: string;
  estDeliveryDate: string;
}

export interface Invoice {
  id: string;
  projectId: string;
  projectTitle: string;
  amount: number;
  currency: string;
  transactionId?: string;
  status: "paid" | "due" | "overdue";
  date: string;
  description: string;
  dueDate: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  content: string;
  timestamp: string;
  attachment?: {
    name: string;
    url: string;
    size?: string;
  };
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  category: string;
  author: string;
  readTime: string;
  publishedAt: string;
  coverImage?: string;
}
