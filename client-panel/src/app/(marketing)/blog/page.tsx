"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Search, ChevronLeft, Calendar, User, Clock, Tag } from "lucide-react";
import Button from "../../../components/ui/Button";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  category: string;
  author: string;
  readTime: string;
  publishedAt: string;
  coverImage: string;
}

const mockPosts: BlogPost[] = [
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

Using LangGraph makes state maintenance simple, ensuring we avoid hallucinated responses. By defining clear transitions, your agent networks can perform self-correction in cycles until the criteria is met.`,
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

This changes theme creation completely, reducing bundle sizes, boosting compilation speed, and improving runtime variables flexibility. It eliminates intermediate config processors, resulting in significantly faster hot-reloading for developers.`,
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
- Minimize layout shifts and use native drivers.

By shifting calculations to the device's GPU, we avoid frame drops during heavy network fetches or local database writes.`,
    category: "Mobile Development",
    author: "Nisha Sen",
    readTime: "5 min read",
    publishedAt: "May 28, 2026",
    coverImage: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80"
  }
];

export default function BlogPage() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = ["all", "AI Agent Development", "Web Development", "Mobile Development"];

  // Filter logic
  const filteredPosts = mockPosts.filter((post) => {
    const matchesCategory = selectedCategory === "all" || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (selectedPost) {
    return (
      <article className="relative bg-ink text-body-dev py-16 px-6 overflow-hidden flex flex-col items-center">
        <div className="max-w-[750px] w-full flex flex-col gap-8">
          
          {/* Back button */}
          <button
            onClick={() => setSelectedPost(null)}
            className="flex items-center gap-2 text-accent-dev hover:text-accent-dev/80 font-sans text-[14px] font-semibold self-start"
          >
            <ChevronLeft size={16} /> Back to articles
          </button>

          {/* Cover Image */}
          <div className="relative aspect-[2/1] w-full border border-border-dev rounded-[8px] overflow-hidden bg-surface">
            <Image
              src={selectedPost.coverImage}
              alt={selectedPost.title}
              fill
              sizes="(max-width: 768px) 100vw, 750px"
              className="object-cover"
            />
          </div>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 text-muted-dev font-sans text-[13px] border-b border-border-dev pb-4">
            <span className="flex items-center gap-1.5">
              <Calendar size={14} /> {selectedPost.publishedAt}
            </span>
            <span className="flex items-center gap-1.5">
              <User size={14} /> {selectedPost.author}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={14} /> {selectedPost.readTime}
            </span>
            <span className="flex items-center gap-1.5 bg-border-dev/30 text-primary-dev px-2 py-0.5 rounded text-[11px] font-mono uppercase tracking-wider">
              {selectedPost.category}
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-display text-[32px] sm:text-[40px] font-extrabold text-primary-dev leading-tight tracking-tight">
            {selectedPost.title}
          </h1>

          {/* Content */}
          <div className="font-sans text-[16px] leading-[26px] text-body-dev/95 flex flex-col gap-6 prose prose-invert max-w-none">
            {selectedPost.content.split("\n\n").map((para, idx) => {
              if (para.startsWith("### ")) {
                return (
                  <h3 key={idx} className="font-display text-[22px] font-bold text-primary-dev mt-4">
                    {para.replace("### ", "")}
                  </h3>
                );
              }
              if (para.startsWith("- ") || para.startsWith("1. ")) {
                return (
                  <ul key={idx} className="list-disc pl-6 flex flex-col gap-2">
                    {para.split("\n").map((li, liIdx) => (
                      <li key={liIdx}>{li.replace(/^(-|\d+\.)\s+/, "")}</li>
                    ))}
                  </ul>
                );
              }
              if (para.startsWith("```css") || para.startsWith("```")) {
                return (
                  <pre key={idx} className="font-mono text-[13px] leading-[1.6] bg-code-dim border border-border-dev rounded-[6px] p-4 text-muted-dev overflow-x-auto whitespace-pre custom-scrollbar">
                    {para.replace(/```[a-z]*\n/, "").replace(/```$/, "")}
                  </pre>
                );
              }
              return (
                <p key={idx}>
                  {para}
                </p>
              );
            })}
          </div>

          {/* Bottom Back Button */}
          <div className="border-t border-border-dev/60 pt-8 mt-8 flex justify-between items-center">
            <Button size="md" variant="secondary" onClick={() => setSelectedPost(null)}>
              &larr; Back to articles
            </Button>
            <span className="font-mono text-[11px] text-muted-dev uppercase tracking-widest">// DEVCRAFT ENGINEERING BLOG</span>
          </div>

        </div>
      </article>
    );
  }

  return (
    <div className="relative bg-ink text-body-dev py-20 px-6 overflow-hidden flex flex-col items-center">
      <div className="max-w-[1280px] w-full flex flex-col items-center">
        
        {/* Page Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-[12px] font-bold tracking-[0.2em] text-accent-dev uppercase block mb-3">
            // ENGINEERING RESOURCE CENTER
          </span>
          <h1 className="font-display text-[40px] sm:text-[48px] font-bold text-primary-dev leading-tight mb-4">
            Technical Insights
          </h1>
          <p className="font-sans text-[18px] text-body-dev max-w-[600px] mx-auto">
            Practical development blueprints, framework updates, and architectural guides from our engineers.
          </p>
        </div>

        {/* Filters Toolbar */}
        <div className="w-full flex flex-col md:flex-row gap-4 items-center justify-between border-b border-border-dev pb-8 mb-12">
          {/* Category Pills list */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-[6px] font-sans text-[13px] font-semibold tracking-wide uppercase transition-all duration-120 border ${
                  selectedCategory === cat
                    ? "bg-accent-dev border-accent-dev text-[#FFFFFF]"
                    : "border-border-dev bg-surface text-body-dev hover:text-primary-dev"
                }`}
              >
                {cat === "all" ? "All posts" : cat}
              </button>
            ))}
          </div>

          {/* Search bar input */}
          <div className="relative w-full md:max-w-[320px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-dev" size={16} />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-surface border border-border-dev rounded-[8px] text-primary-dev text-[14px] focus:outline-none focus:border-accent-dev"
            />
          </div>
        </div>

        {/* Grid listing */}
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
            {filteredPosts.map((post) => (
              <div
                key={post.id}
                onClick={() => setSelectedPost(post)}
                className="group cursor-pointer border border-border-dev bg-surface rounded-[8px] p-6 hover:border-accent-dev/40 transition-all duration-180 flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[6px] bg-ink border border-border-dev/60 mb-6">
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  
                  <div className="flex items-center gap-2 mb-3">
                    <span className="font-mono text-[10px] text-accent-dev bg-border-dev/40 border border-border-dev/60 px-2 py-0.5 rounded tracking-wider uppercase">
                      {post.category}
                    </span>
                    <span className="font-sans text-[12px] text-muted-dev">
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="font-display text-[20px] font-bold text-primary-dev mb-3 group-hover:text-accent-dev transition-colors">
                    {post.title}
                  </h3>
                  <p className="font-sans text-[13.5px] leading-[20px] text-body-dev">
                    {post.summary}
                  </p>
                </div>

                <div className="border-t border-border-dev/60 pt-4 mt-6 flex justify-between items-center text-[12px] text-muted-dev">
                  <span>By {post.author}</span>
                  <span className="text-accent-dev font-semibold inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Read article &rarr;
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border border-dashed border-border-dev rounded-[8px] bg-surface/30 w-full">
            <p className="font-sans text-[16px] text-muted-dev">
              No articles found matching your query.
            </p>
          </div>
        )}

      </div>
    </div>
  );
}
