"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Search, Filter, ArrowRight, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import Button from "../../../components/ui/Button";
import Dialog from "../../../components/ui/Dialog";
import { useReducedMotion } from "../../../hooks/useReducedMotion";
import { scrollScaleVariants, scrollEyebrowVariants } from "../../../lib/motion-variants";

interface CaseStudy {
  id: string;
  title: string;
  category: "web" | "mobile" | "ai" | "rag";
  categoryLabel: string;
  summary: string;
  client: string;
  image: string;
  metrics: string;
  details: {
    overview: string;
    challenge: string;
    solution: string;
    techStack: string[];
    results: string[];
  };
}

const mockCaseStudies: CaseStudy[] = [
  {
    id: "cs-1",
    title: "Acme SaaS Dashboard Platform Redesign",
    category: "web",
    categoryLabel: "Web Development",
    summary: "Re-engineered a legacy database interface into a modern high-performance Next.js dashboard panel.",
    client: "Acme SaaS Solutions",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
    metrics: "Page load metrics cut from 4.8s to 0.9s. Customer conversion up 24%.",
    details: {
      overview: "Acme SaaS operates a financial reporting engine. Their legacy platform was slow, leading to high dashboard bounce rates and friction in client onboarding.",
      challenge: "The application had database bottlenecks and large initial bundles. It required full real-time hydration on every page switch and did not support responsive views.",
      solution: "We re-architected the app using Next.js App Router, caching static data streams on the server, and utilizing a Zustand client store. Custom responsive CSS grids with Tailwind CSS v4 replace legacy nested containers.",
      techStack: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS v4", "Zustand", "PostgreSQL", "Recharts"],
      results: [
        "Lighthouse score raised to 98/100",
        "Initial bundle size reduced by 64%",
        "Fully responsive layout supporting client settings",
        "Daily active client metrics increased by 18%"
      ]
    }
  },
  {
    id: "cs-2",
    title: "Autonomous Agent for Customer Care Routing",
    category: "ai",
    categoryLabel: "AI Agent Development",
    summary: "Configured a stateful customer care routing agent system capable of resolving 60% of common support tickets.",
    client: "Retailflow E-Commerce",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
    metrics: "Support response latency cut from 12 hours to instant. Saved $8,000 monthly.",
    details: {
      overview: "Retailflow E-Commerce manages thousands of daily shipments. Their support staff were overwhelmed by repeating queries relating to package updates.",
      challenge: "Providing quick customer search checks required secure query mappings to database APIs. Plain LLM chat wrappers hallucinated package coordinates.",
      solution: "We implemented a state-oriented LangGraph support agent. The planner node routes the query: if it needs order coordinates, it executes a database check tool; if generic, it resolves using structured prompts.",
      techStack: ["LangGraph", "Claude 3.5 Sonnet", "Node.js Gateway API", "Qdrant Vector DB", "Postgres API"],
      results: [
        "Automatically resolved 62% of incoming queries",
        "Average customer review score increased by 1.2 points",
        "API cost maintained at $0.03 per session query",
        "Zero reported model order hallucinations"
      ]
    }
  },
  {
    id: "cs-3",
    title: "Enterprise Semantic Search Knowledge Hub",
    category: "rag",
    categoryLabel: "RAG Solutions",
    summary: "Built an internal semantic document search engine to query corporate manuals, specifications, and records.",
    client: "Apex Manufacturing Group",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80",
    metrics: "Employee information retrieval times reduced from 14 minutes to 3.2 seconds.",
    details: {
      overview: "Apex Manufacturing holds millions of documents. Staff wasted hours finding specification PDF files across separate directories.",
      challenge: "Text tables, blueprints, and scanner images inside PDF files required high-fidelity chunking strategies to ensure context mappings inside vector databases.",
      solution: "We engineered a secure document extraction pipeline using LlamaIndex and Pinecone. PDF records are processed using semantic text splitters, embedded with OpenAI text-embedding-3-small, and retrieved via semantic vectors.",
      techStack: ["LlamaIndex", "Pinecone DB", "OpenAI Embeddings", "Next.js Admin UI", "AWS ECS"],
      results: [
        "Successfully indexed 120,000 document sheets",
        "Retrieve relevant specs in 1.4 seconds avg response",
        "Full citation mapping showing page numbers and headings",
        "Highly-secure data storage meeting compliance regulations"
      ]
    }
  },
  {
    id: "cs-4",
    title: "Cross-Platform Delivery Partner Mobile Application",
    category: "mobile",
    categoryLabel: "Mobile Development",
    summary: "Designed and deployed a responsive mobile logistics tracking client supporting offline sync.",
    client: "FlowState Logisitics",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=80",
    metrics: "Delivery coordinator efficiency increased by 32%. App store rating 4.8★.",
    details: {
      overview: "FlowState logistics operators required an interface to review package coordinates, update timelines, and capture recipient sign-offs.",
      challenge: "Logistics operators face frequent signal drop-outs in warehouses. The app required full database sync capabilities offline.",
      solution: "We built a cross-platform React Native client with an SQLite cache layer. Data reads are queued on the local thread and auto-synchronized to the backend via a socket handshake when connection restores.",
      techStack: ["React Native", "SQLite Cache", "Node.js REST API", "Socket.io", "Google Maps SDK"],
      results: [
        "100% offline data integrity guaranteed",
        "Smooth 120Hz view transitions with Reanimated",
        "Active routing coordinates optimized travel times by 14%",
        "App store release within 9 weeks from development initiation"
      ]
    }
  }
];

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);
  const reducedMotion = useReducedMotion();

  // Filter case studies by query and category
  const filteredCaseStudies = mockCaseStudies.filter((cs) => {
    const matchesCategory = selectedCategory === "all" || cs.category === selectedCategory;
    const matchesSearch =
      cs.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cs.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cs.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cs.details.techStack.some((tech) => tech.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="relative bg-ink text-body-dev py-20 px-6 overflow-hidden flex flex-col items-center">
      <div className="max-w-[1280px] w-full flex flex-col items-center">
        {/* Page Header */}
        <div className="text-center mb-16">
          <motion.span
            variants={scrollEyebrowVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            custom={reducedMotion}
            className="font-mono text-[12px] font-bold tracking-[0.2em] text-accent-dev uppercase block mb-3"
          >
            // PORTFOLIO AND CASE STUDIES
          </motion.span>
          <h1 className="font-display text-[40px] sm:text-[48px] font-bold text-primary-dev leading-tight mb-4">
            Shipped products
          </h1>
          <p className="font-sans text-[18px] text-body-dev max-w-[600px] mx-auto">
            Explore engineering specifications, tech stacks, and real-world outcomes for our client collaborations.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="w-full flex flex-col md:flex-row gap-4 items-center justify-between border-b border-border-dev pb-8 mb-12">
          {/* Categories Tab list */}
          <div className="flex flex-wrap gap-2">
            {["all", "web", "mobile", "ai", "rag"].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-[6px] font-sans text-[13px] font-semibold tracking-wide uppercase transition-all duration-120 border ${
                  selectedCategory === cat
                    ? "bg-accent-dev border-accent-dev text-[#FFFFFF]"
                    : "border-border-dev bg-surface text-body-dev hover:text-primary-dev"
                }`}
              >
                {cat === "all" ? "All projects" : cat}
              </button>
            ))}
          </div>

          {/* Search bar inputs */}
          <div className="relative w-full md:max-w-[320px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-dev" size={16} />
            <input
              type="text"
              placeholder="Search specs, tech, client..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-surface border border-border-dev rounded-[8px] text-primary-dev text-[14px] focus:outline-none focus:border-accent-dev"
            />
          </div>
        </div>

        {/* Grid display */}
        {filteredCaseStudies.length > 0 ? (
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delayChildren: reducedMotion ? 0 : 0.06 }}
            custom={reducedMotion}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full"
          >
            {filteredCaseStudies.map((cs) => (
              <motion.div
                variants={scrollScaleVariants}
                custom={reducedMotion}
                key={cs.id}
                onClick={() => setSelectedCaseStudy(cs)}
                className="group cursor-pointer border border-border-dev bg-surface rounded-[8px] p-6 hover:border-accent-dev/40 portfolio-card-hover transition-colors duration-180 flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-ink border border-border-dev/60 mb-6">
                    <Image
                      src={cs.image}
                      alt={cs.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-200 group-hover:scale-[1.01]"
                    />
                  </div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-mono text-[11px] text-accent-dev tracking-wider uppercase">
                      {cs.categoryLabel}
                    </span>
                    <span className="font-sans text-[12px] text-muted-dev font-medium">
                      {cs.client}
                    </span>
                  </div>
                  <h3 className="font-display text-[22px] font-bold text-primary-dev mb-3 group-hover:text-accent-dev transition-colors">
                    {cs.title}
                  </h3>
                  <p className="font-sans text-[14px] leading-[22px] text-body-dev mb-6">
                    {cs.summary}
                  </p>
                </div>
                <div className="border-t border-border-dev/60 pt-4 mt-auto">
                  <div className="font-sans text-[13px] text-signal font-semibold mb-4 leading-relaxed">
                    Outcome: {cs.metrics}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1.5 max-w-[80%]">
                      {cs.details.techStack.slice(0, 3).map((tech, idx) => (
                        <span
                          key={idx}
                          className="font-mono text-[10px] text-muted-dev bg-ink px-2 py-0.5 rounded border border-border-dev/50"
                        >
                          {tech}
                        </span>
                      ))}
                      {cs.details.techStack.length > 3 && (
                        <span className="font-mono text-[10px] text-muted-dev px-1">
                          +{cs.details.techStack.length - 3} more
                        </span>
                      )}
                    </div>
                    <span className="text-accent-dev font-semibold text-[14px] inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Details <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-20 border border-dashed border-border-dev rounded-[8px] bg-surface/30 w-full">
            <p className="font-sans text-[16px] text-muted-dev">
              No matching case studies found. Try adjusting your query search terms.
            </p>
          </div>
        )}
      </div>

      {/* Case Study Details Dialog Modal */}
      <Dialog
        isOpen={!!selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
        title={selectedCaseStudy?.title}
        maxWidth="2xl"
      >
        {selectedCaseStudy && (
          <div className="flex flex-col gap-6 font-sans">
            {/* Overview Banner */}
            <div>
              <span className="font-mono text-[11px] text-accent-dev tracking-widest block uppercase mb-1">
                // CLIENT OVERVIEW
              </span>
              <p className="text-primary-dev text-[15px] leading-[24px]">
                {selectedCaseStudy.details.overview}
              </p>
            </div>

            {/* Grid for Challenges vs Solution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-border-dev/60 pt-6">
              <div>
                <span className="font-mono text-[11px] text-warning-dev tracking-widest block uppercase mb-2">
                  // THE CHALLENGE
                </span>
                <p className="text-body-dev text-[14px] leading-[22px]">
                  {selectedCaseStudy.details.challenge}
                </p>
              </div>
              <div>
                <span className="font-mono text-[11px] text-signal tracking-widest block uppercase mb-2">
                  // OUR SOLUTION
                </span>
                <p className="text-body-dev text-[14px] leading-[22px]">
                  {selectedCaseStudy.details.solution}
                </p>
              </div>
            </div>

            {/* Tech Stack Box */}
            <div className="border border-border-dev/60 bg-ink/50 rounded-[8px] p-4">
              <span className="font-mono text-[11px] text-muted-dev tracking-widest uppercase block mb-3">
                // COMPILATION TECH STACK
              </span>
              <div className="flex flex-wrap gap-2">
                {selectedCaseStudy.details.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="font-mono text-[12px] text-primary-dev bg-border-dev/40 px-3 py-1 rounded-[4px] border border-border-dev/60"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Results Bullet List */}
            <div className="border-t border-border-dev/60 pt-6">
              <span className="font-mono text-[11px] text-[#00D4A0] tracking-widest block uppercase mb-4">
                // MEASURED BUSINESS OUTCOMES
              </span>
              <ul className="flex flex-col gap-3 font-sans text-[14px]">
                {selectedCaseStudy.details.results.map((res, idx) => (
                  <li key={idx} className="flex items-center gap-2.5 text-primary-dev">
                    <CheckCircle2 size={16} className="text-signal shrink-0" />
                    <span>{res}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Footer Modal Action */}
            <div className="flex justify-end pt-4 border-t border-border-dev/60 mt-4">
              <Button size="md" variant="secondary" onClick={() => setSelectedCaseStudy(null)}>
                Close Spec
              </Button>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
}
