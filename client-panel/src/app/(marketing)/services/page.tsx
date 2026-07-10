"use client";

import React, { useState } from "react";
import Link from "next/link";
import { LayoutGrid, Cpu, Terminal, Database, CheckCircle2, ArrowRight } from "lucide-react";
import Button from "../../../components/ui/Button";

interface ServiceDetail {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  description: string;
  benefits: string[];
  techStack: string[];
  features: string[];
  process: string[];
}

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState<string>("web");

  const servicesDetails: Record<string, ServiceDetail> = {
    web: {
      id: "web",
      title: "Web Application Development",
      category: "Web Development",
      subtitle: "Custom SaaS platforms and enterprise portals engineered for response and uptime.",
      description: "We design premium Next.js applications that function as speed-optimized platforms. By focusing on semantic routing, strict type safety, and optimized database queries, we deliver dashboards and internal operations hubs that scale effortlessly.",
      benefits: [
        "First load metrics under 1.5 seconds",
        "Full support for dark mode/light mode variables",
        "Clean, maintainable Next.js App Router structures"
      ],
      techStack: ["Next.js 15", "React 19", "TypeScript", "Node.js", "PostgreSQL", "MongoDB", "Prisma"],
      features: [
        "SaaS Subscription Platforms",
        "Interactive Admin Dashboards",
        "Custom CRM and ERP Integrations",
        "Secure JWT Access Token Auth System"
      ],
      process: [
        "Requirement Definition & Data Architecture Blueprinting (Week 1)",
        "Figma UI/UX Prototypes & Component Libraries (Week 2-3)",
        "Database Modelling & API Gateway Engineering (Week 4-5)",
        "Frontend Integration & Scroll Interactions (Week 6-7)",
        "Strict Audits, QA & Vercel/AWS Launch (Week 8)"
      ]
    },
    mobile: {
      id: "mobile",
      title: "Mobile Application Development",
      category: "Mobile Development",
      subtitle: "Premium native applications and cross-platform UI architectures.",
      description: "We build native iOS and Android apps using React Native and Flutter. We bypass generic templates, offloading animations to the native thread to ensure high refresh rates and responsive interfaces.",
      benefits: [
        "Smooth 120Hz frame rates using Reanimated 3",
        "Offline-first synchronization models",
        "Quick app store submission and compliance setup"
      ],
      techStack: ["React Native", "Flutter", "Swift", "Kotlin", "Expo CLI", "SQLite"],
      features: [
        "Cross-Platform Native Apps",
        "Offline Data Caching & Sync",
        "Hardware API Integrations (GPS, Camera, Biometrics)",
        "Push Notifications & In-App Messages"
      ],
      process: [
        "Discovery & Mobile Navigation Mapping (Week 1)",
        "High-Fidelity Figma Mobile UI Mockups (Week 2)",
        "Offline Cache Architectures & API Mappings (Week 3-4)",
        "Stateful Interactions & Push Notification Integration (Week 5-6)",
        "Store Deployments & TestFlight Beta Distribution (Week 7-8)"
      ]
    },
    ai: {
      id: "ai",
      title: "Autonomous AI Agents",
      category: "AI Agent Development",
      subtitle: "Stateful agents designed to automate complex multi-step workflows.",
      description: "We build stateful autonomous AI agents using LangGraph and CrewAI. We bypass plain chat wrapper layouts, creating specialized nodes that can evaluate input query logic, trigger external database tools, and execute actions autonomously.",
      benefits: [
        "Automates up to 60% of manual operations",
        "Seamless gateway integration into existing company systems",
        "Detailed cost analysis and prompt logging configurations"
      ],
      techStack: ["LangGraph", "CrewAI", "Claude 3.5 Sonnet", "Gemini Pro 1.5", "OpenAI GPT-4o"],
      features: [
        "Automated Customer Support Workflows",
        "Multi-Agent Research Pipelines",
        "Sales Automation & Lead Sifters",
        "Internal Business Operations Assistants"
      ],
      process: [
        "Flow Mapping & Decision Tree Design (Week 1-2)",
        "State Node Architecture & API Integrations (Week 3-5)",
        "Safety Boundaries & Context Mapping Safeguards (Week 6)",
        "Simulated Execution, Cost Auditing & Launch (Week 7-8)"
      ]
    },
    rag: {
      id: "rag",
      title: "Retrieval-Augmented Generation (RAG)",
      category: "RAG Solutions",
      subtitle: "Enterprise knowledge bases with semantic vector store indexes.",
      description: "We implement advanced RAG workflows to extract data from policy booklets, internal databases, and PDF records. Our architectures feature self-correcting query pipelines and semantic searches that lower response hallucination risks.",
      benefits: [
        "Resolves semantic answers in under 3.5 seconds",
        "Ensures zero context overlap or model hallucinations",
        "Secure document chunking pipelines"
      ],
      techStack: ["LangChain", "LlamaIndex", "Pinecone", "Qdrant", "OpenAI Embeddings", "Gemini Embeddings"],
      features: [
        "Knowledge Base Search Chatbots",
        "Semantic Document Q&A Portals",
        "Enterprise Internal Knowledge Search",
        "Secure File Ingestion Pipelines"
      ],
      process: [
        "Record Cataloging & PDF Formats Audit (Week 1)",
        "Chunking Strategies & Vector DB Setup (Week 2-3)",
        "Embeddings Pipeline & Retrieval Node Setup (Week 4-5)",
        "Model Integration & Validation Loops (Week 6-7)",
        "Performance Auditing & Production Deploy (Week 8)"
      ]
    }
  };

  const activeService = servicesDetails[activeTab];

  return (
    <div className="relative bg-ink text-body-dev py-20 px-6 overflow-hidden flex flex-col items-center">
      <div className="max-w-[1280px] w-full flex flex-col items-center">
        {/* Page Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-[12px] font-bold tracking-[0.2em] text-accent-dev uppercase block mb-3">
            // SERVICES CATALOG
          </span>
          <h1 className="font-display text-[40px] sm:text-[48px] font-bold text-primary-dev leading-tight mb-4">
            Our capabilities
          </h1>
          <p className="font-sans text-[18px] text-body-dev max-w-[600px] mx-auto">
            DevCraft delivers end-to-end design, implementation, and deployment solutions across four core competencies.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex flex-wrap justify-center border border-border-dev rounded-[8px] bg-surface/50 p-1.5 mb-12 w-full max-w-[800px]">
          <button
            onClick={() => setActiveTab("web")}
            className={`flex items-center gap-2 px-6 py-3 rounded-[6px] font-sans text-[14px] font-semibold transition-all duration-120 ${
              activeTab === "web" ? "bg-accent-dev text-[#FFFFFF]" : "text-body-dev hover:text-primary-dev"
            }`}
          >
            <LayoutGrid size={16} /> Web Apps
          </button>
          <button
            onClick={() => setActiveTab("mobile")}
            className={`flex items-center gap-2 px-6 py-3 rounded-[6px] font-sans text-[14px] font-semibold transition-all duration-120 ${
              activeTab === "mobile" ? "bg-accent-dev text-[#FFFFFF]" : "text-body-dev hover:text-primary-dev"
            }`}
          >
            <Cpu size={16} /> Mobile Dev
          </button>
          <button
            onClick={() => setActiveTab("ai")}
            className={`flex items-center gap-2 px-6 py-3 rounded-[6px] font-sans text-[14px] font-semibold transition-all duration-120 ${
              activeTab === "ai" ? "bg-accent-dev text-[#FFFFFF]" : "text-body-dev hover:text-primary-dev"
            }`}
          >
            <Terminal size={16} /> AI Agents
          </button>
          <button
            onClick={() => setActiveTab("rag")}
            className={`flex items-center gap-2 px-6 py-3 rounded-[6px] font-sans text-[14px] font-semibold transition-all duration-120 ${
              activeTab === "rag" ? "bg-accent-dev text-[#FFFFFF]" : "text-body-dev hover:text-primary-dev"
            }`}
          >
            <Database size={16} /> RAG Solutions
          </button>
        </div>

        {/* Tab Content Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 w-full items-start border border-border-dev rounded-[8px] bg-surface p-8 sm:p-12 shadow-2xl">
          
          {/* Main Info Column */}
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] font-bold text-accent-dev tracking-widest block mb-2 uppercase">
              // {activeService.category}
            </span>
            <h2 className="font-display text-[28px] sm:text-[36px] font-bold text-primary-dev leading-tight mb-4">
              {activeService.title}
            </h2>
            <p className="font-sans text-[18px] font-medium text-primary-dev/80 mb-4">
              {activeService.subtitle}
            </p>
            <p className="font-sans text-[15px] leading-[24px] text-body-dev mb-8">
              {activeService.description}
            </p>

            {/* Core Features */}
            <h3 className="font-display text-[18px] font-bold text-primary-dev mb-4">
              Capabilities Include:
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 mb-8">
              {activeService.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-2.5 font-sans text-[14px] text-primary-dev">
                  <CheckCircle2 size={16} className="text-signal shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>

            {/* Core Benefits */}
            <h3 className="font-display text-[18px] font-bold text-primary-dev mb-4">
              Operational Performance:
            </h3>
            <div className="flex flex-col gap-3 mb-8">
              {activeService.benefits.map((benefit, idx) => (
                <div key={idx} className="flex gap-3">
                  <span className="font-mono text-[14px] text-signal font-bold">&#8605;</span>
                  <p className="font-sans text-[14px] text-body-dev">
                    {benefit}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Scope Column */}
          <div className="lg:col-span-5 flex flex-col gap-6 lg:border-l lg:border-border-dev lg:pl-10">
            {/* Tech Stack Box */}
            <div className="border border-border-dev/60 bg-ink/50 rounded-[8px] p-6">
              <span className="font-mono text-[11px] text-muted-dev tracking-widest uppercase block mb-3">
                // TECHNOLOGY STACK
              </span>
              <div className="flex flex-wrap gap-2">
                {activeService.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="font-mono text-[12px] text-primary-dev bg-border-dev/40 px-3 py-1 rounded-[4px] border border-border-dev/60"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Scoped Delivery Process */}
            <div className="border border-border-dev/60 bg-ink/50 rounded-[8px] p-6">
              <span className="font-mono text-[11px] text-muted-dev tracking-widest uppercase block mb-4">
                // SCALED DELIVERY TIMELINE
              </span>
              <div className="flex flex-col gap-4 font-sans text-[13px] text-body-dev">
                {activeService.process.map((step, idx) => (
                  <div key={idx} className="flex gap-3">
                    <span className="font-mono text-[13px] text-accent-dev font-bold">
                      {(idx + 1).toString().padStart(2, "0")}
                    </span>
                    <p className="leading-normal">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Card */}
            <div className="bg-accent-dim/10 border border-accent-dev/20 rounded-[8px] p-6 text-center flex flex-col items-center">
              <h4 className="font-display font-bold text-[16px] text-primary-dev mb-2">
                Ready to scope this project?
              </h4>
              <p className="font-sans text-[13px] text-body-dev mb-4">
                Receive detailed database blueprinting and timelines in 48 hours.
              </p>
              <Link href="/contact" className="w-full">
                <Button size="md" variant="primary" fullWidth>
                  Book Scoping Session <ArrowRight size={14} className="ml-1.5" />
                </Button>
              </Link>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
