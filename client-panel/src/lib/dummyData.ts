import { User, Service, Project, Invoice, Message, BlogPost, ProjectRequest, Proposal } from "../types";

export const mockUsers: Record<string, User> = {
  admin: {
    id: "u-admin",
    name: "Vikram Dev",
    email: "vikram@devcraft.com",
    role: "admin",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    company: "DevCraft Core Team",
    phone: "+91 98765 43210"
  },
  client: {
    id: "u-client",
    name: "Arjun Mehta",
    email: "arjun@acme.com",
    role: "client",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    company: "Acme SaaS Solutions",
    phone: "+91 87654 32109"
  },
  developer: {
    id: "u-dev",
    name: "Ramesh Kumar",
    email: "ramesh@devcraft.com",
    role: "developer",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    company: "DevCraft Engineering",
    phone: "+91 76543 21098"
  }
};

export const mockServices: Service[] = [
  {
    id: "s-web",
    title: "Web Development",
    category: "web",
    description: "High-performance Next.js SaaS platforms, dashboards, and custom web applications optimized for speed, scalability, and UX.",
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "MongoDB", "PostgreSQL"],
    pricingModel: "Milestone-based or Retainer",
    featured: true
  },
  {
    id: "s-mobile",
    title: "Mobile App Development",
    category: "mobile",
    description: "Premium native and cross-platform mobile apps for iOS and Android, keeping animations fluid and responsiveness high-end.",
    technologies: ["React Native", "Flutter", "Swift", "Kotlin"],
    pricingModel: "Milestone-based",
    featured: true
  },
  {
    id: "s-ai",
    title: "AI Agent Development",
    category: "ai",
    description: "Custom autonomous AI agents to automate business workflows, client operations, and advanced data gathering systems.",
    technologies: ["OpenAI API", "Gemini Pro", "Claude 3.5 Sonnet", "LangGraph", "CrewAI"],
    pricingModel: "Project-scoped",
    featured: true
  },
  {
    id: "s-rag",
    title: "RAG Solutions",
    category: "rag",
    description: "Enterprise Retrieval-Augmented Generation architectures. Extract deep semantic values from internal document stores with minimum latency.",
    technologies: ["LangChain", "Pinecone", "Qdrant", "OpenAI Embeddings", "LlamaIndex"],
    pricingModel: "Project-scoped",
    featured: true
  }
];

export const mockProjectRequests: ProjectRequest[] = [
  {
    id: "req-1",
    clientId: "u-client",
    clientName: "Arjun Mehta",
    clientEmail: "arjun@acme.com",
    serviceId: "s-web",
    serviceType: "web",
    title: "Acme SaaS Dashboard Redesign",
    requirements: "We need a premium, custom dashboard with dark/light themes, speed loads under 1s, and interactive charts displaying billing status.",
    budget: "₹5L–15L",
    timeline: "1–3 months",
    status: "accepted",
    createdAt: "2026-06-10T10:00:00Z"
  },
  {
    id: "req-2",
    clientId: "u-client",
    clientName: "Arjun Mehta",
    clientEmail: "arjun@acme.com",
    serviceId: "s-ai",
    serviceType: "ai",
    title: "Automated Support Agent for Customer Care",
    requirements: "An autonomous agent built using LangGraph and Claude 3.5 to fetch customer order status and handle 60% of common support tickets automatically.",
    budget: "₹5L–15L",
    timeline: "1–3 months",
    status: "proposal_sent",
    createdAt: "2026-06-15T14:30:00Z"
  },
  {
    id: "req-3",
    clientId: "u-other",
    clientName: "Nisha Sen",
    clientEmail: "nisha@retailflow.io",
    serviceType: "rag",
    title: "Enterprise Internal PDF Search Engine",
    requirements: "A semantic search engine using Pinecone and Next.js to index thousands of employee policy manuals, guidelines, and PDF specs.",
    budget: "₹2L–5L",
    timeline: "< 1 month",
    status: "pending",
    createdAt: "2026-06-19T08:12:00Z"
  }
];

export const mockProposals: Proposal[] = [
  {
    id: "prop-1",
    requestId: "req-1",
    title: "Acme SaaS Dashboard Redesign Plan",
    estimatedCost: "₹8,50,000",
    estimatedDuration: "8 Weeks",
    techStack: ["Next.js 15 App Router", "TypeScript", "Tailwind CSS v4", "Zustand", "Recharts"],
    scope: [
      "Phase 1: Design Specs & Figma Mockups (2 weeks)",
      "Phase 2: Frontend Implementation & Animations (3 weeks)",
      "Phase 3: Backend REST API Integration (2 weeks)",
      "Phase 4: QA, Speed Optimization & Live Deployment (1 week)"
    ],
    status: "approved",
    createdAt: "2026-06-12T11:00:00Z"
  },
  {
    id: "prop-2",
    requestId: "req-2",
    title: "Autonomous Support Agent Implementation Proposal",
    estimatedCost: "₹12,00,000",
    estimatedDuration: "10 Weeks",
    techStack: ["LangGraph", "Claude 3.5 Sonnet", "Node.js API Gateway", "Pinecone Vector DB"],
    scope: [
      "Discovery & Flow Blueprinting (2 weeks)",
      "LangGraph State Node Configuration & System Tool Bindings (4 weeks)",
      "CRM & Database Integration (2 weeks)",
      "User Acceptance Testing & Performance Evaluation (2 weeks)"
    ],
    status: "pending",
    createdAt: "2026-06-17T09:00:00Z"
  }
];

export const mockProjects: Project[] = [
  {
    id: "p-1",
    clientId: "u-client",
    proposalId: "prop-1",
    title: "Acme SaaS Dashboard Redesign",
    serviceType: "web",
    status: "active",
    progress: 68,
    startDate: "2026-03-15",
    estDeliveryDate: "2026-08-30",
    assignedDevelopers: ["Ramesh Kumar", "Vikram Dev"],
    latestUpdate: "Backend API endpoints integrated. State manager and hydration configured. Next is layout integration.",
    milestones: [
      { id: "m1", title: "Discovery & Architecture Specs", status: "done", progress: 100, dueDate: "2026-04-01" },
      { id: "m2", title: "Figma UI/UX Mockups", status: "done", progress: 100, dueDate: "2026-05-01" },
      { id: "m3", title: "Core Backend & Database Setup", status: "done", progress: 100, dueDate: "2026-06-01" },
      { id: "m4", title: "Frontend Implementation & Interactions", status: "active", progress: 68, dueDate: "2026-07-15" },
      { id: "m5", title: "Deployment & Speed Optimization", status: "upcoming", progress: 0, dueDate: "2026-08-30" }
    ]
  },
  {
    id: "p-2",
    clientId: "u-client",
    proposalId: "prop-none",
    title: "Mobile Client App Prototype",
    serviceType: "mobile",
    status: "in_review",
    progress: 95,
    startDate: "2026-04-10",
    estDeliveryDate: "2026-06-25",
    assignedDevelopers: ["Ramesh Kumar"],
    latestUpdate: "Prototype build published on TestFlight and Google Play Console internal testing. Awaiting final feedback.",
    milestones: [
      { id: "p2-m1", title: "App Navigation Structure", status: "done", progress: 100 },
      { id: "p2-m2", title: "Offline Data Sync System", status: "done", progress: 100 },
      { id: "p2-m3", title: "UI Transition Polish & Animations", status: "done", progress: 100 },
      { id: "p2-m4", title: "Client Review & Feedback Session", status: "active", progress: 80 }
    ]
  }
];

export const mockInvoices: Invoice[] = [
  {
    id: "inv-01",
    projectId: "p-1",
    projectTitle: "Acme SaaS Dashboard Redesign",
    amount: 80000,
    currency: "INR",
    transactionId: "tx_901238491",
    status: "paid",
    date: "2026-06-01",
    description: "Phase 1 Milestone Complete - Discovery & UX Specifications Layout",
    dueDate: "2026-06-10"
  },
  {
    id: "inv-02",
    projectId: "p-1",
    projectTitle: "Acme SaaS Dashboard Redesign",
    amount: 60000,
    currency: "INR",
    status: "due",
    date: "2026-06-15",
    description: "Phase 2 Milestone Complete - Figma UI Mockups & Frontend Shell",
    dueDate: "2026-06-25"
  }
];

export const mockMessages: Message[] = [
  {
    id: "msg-1",
    conversationId: "p-1",
    senderId: "u-dev",
    senderName: "Ramesh Kumar",
    senderRole: "developer",
    content: "Hi Arjun, backend API endpoints are successfully wired and the token auth logic is deployed on our dev cluster. Please check the current prototype build.",
    timestamp: "2026-06-18T14:41:00Z"
  },
  {
    id: "msg-2",
    conversationId: "p-1",
    senderId: "u-dev",
    senderName: "Ramesh Kumar",
    senderRole: "developer",
    content: "Here is the API documentation guide for reference.",
    timestamp: "2026-06-18T14:42:00Z",
    attachment: {
      name: "acme-api-docs-v1.pdf",
      url: "#",
      size: "1.2 MB"
    }
  },
  {
    id: "msg-3",
    conversationId: "p-1",
    senderId: "u-client",
    senderName: "Arjun Mehta",
    senderRole: "client",
    content: "Awesome, Ramesh. The API looks solid and responds fast. When can we see the responsive dashboard panel frontend?",
    timestamp: "2026-06-18T15:10:00Z"
  },
  {
    id: "msg-4",
    conversationId: "p-1",
    senderId: "u-dev",
    senderName: "Ramesh Kumar",
    senderRole: "developer",
    content: "We are currently completing the layout animations with Framer Motion. I will push a live deployment link by tomorrow afternoon.",
    timestamp: "2026-06-19T09:30:00Z"
  }
];

export const mockBlogPosts: BlogPost[] = [
  {
    id: "b1",
    title: "Building Multi-Agent RAG Workflows with LangGraph",
    slug: "multi-agent-rag-langgraph",
    summary: "How to orchestrate complex query-routing, document chunking, and self-correcting vector retrievals using advanced LangGraph states.",
    content: `Retrieval-Augmented Generation (RAG) has moved far beyond simple vector similarity searches. Modern enterprise applications require robust systems that can retrieve data, validate answers, and self-correct when needed.

### The Multi-Agent Orchestration Pattern

By dividing RAG logic into distinct nodes, we can use specialization to speed up accuracy:
1. **Query Evaluator Agent**: Checks if the query is clear and determines what data sources are required.
2. **Retrieval Agent**: Connects to Vector stores (like Qdrant or Pinecone) to fetch context.
3. **Drafting Agent**: Formulates responses based on context.
4. **Correction / Validation Agent**: Analyzes if the answer is grounded in the retrieved documents and triggers a retrieval retry if not.

Using LangGraph makes state maintenance simple, ensuring we avoid hallucinated responses.`,
    category: "AI Agent Development",
    author: "Vikram Dev",
    readTime: "6 min read",
    publishedAt: "June 14, 2026",
    coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "b2",
    title: "Tailwind CSS v4: Architecture, Themes, and CSS Variable Mappings",
    slug: "tailwind-v4-architecture-css",
    summary: "A deep dive into Tailwind CSS v4's direct CSS variables styling pipeline and how it speeds up Next.js static asset compilations.",
    content: `Tailwind CSS v4 replaces the traditional \`tailwind.config.js\` model with CSS variable configurations using the native CSS parser.

### Core Architecture Changes

By using CSS variables, Tailwind now resolves utility classes directly without compiling massive javascript configuration assets. Custom typography and theme expansions are defined inside \`globals.css\` using the \`@theme\` syntax:

\`\`\`css
@theme {
  --color-brand: #4F8EF7;
  --font-display: "Geist", sans-serif;
}
\`\`\`

This changes theme creation completely, reducing bundle sizes, boosting compilation speed, and improving runtime variables flexibility.`,
    category: "Web Development",
    author: "Ramesh Kumar",
    readTime: "4 min read",
    publishedAt: "June 10, 2026",
    coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "b3",
    title: "React Native Performance Tweaks for 120Hz Screens",
    slug: "react-native-120hz-performance",
    summary: "How to use Reanimated 3 and native thread offloading to achieve smooth 120 FPS interface flows in iOS and Android.",
    content: `Achieving smooth 120 FPS on modern displays (like Apple's ProMotion and high-refresh-rate Android devices) requires eliminating all layout calculations on the React Native JS thread.

### The Golden Rule: Native Animations Only

Always offload layout interpolations to the UI thread using libraries like \`react-native-reanimated\`:
- Avoid state-driven dimensions recalculation.
- Cache list views using FlatList optimized cells.
- Minimize layout shifts.`,
    category: "Mobile Development",
    author: "Nisha Sen",
    readTime: "5 min read",
    publishedAt: "May 28, 2026",
    coverImage: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80"
  }
];
