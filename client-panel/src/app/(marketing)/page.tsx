"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Code2, Cpu, Database, LayoutGrid, Terminal, ChevronDown, CheckCircle2 } from "lucide-react";
import Button from "../../components/ui/Button";
import AmbientCodeLayer from "../../components/marketing/AmbientCodeLayer";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import {
  staggerContainerVariants,
  heroRevealVariants,
  scrollCardVariants,
  scrollScaleVariants,
  scrollSlideVariants,
  scrollEyebrowVariants
} from "../../lib/motion-variants";

export default function Home() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const reducedMotion = useReducedMotion();

  const serviceGridContainerVariants = {
    hidden: { opacity: 0 },
    visible: (reduce: boolean) => ({
      opacity: 1,
      transition: {
        staggerChildren: reduce ? 0 : 0.08,
        delayChildren: reduce ? 0 : 0.06
      }
    })
  };

  const testimonialsContainerVariants = {
    hidden: { opacity: 0 },
    visible: (reduce: boolean) => ({
      opacity: 1,
      transition: {
        staggerChildren: reduce ? 0 : 0.12,
        delayChildren: reduce ? 0 : 0.06
      }
    })
  };

  const badgesContainerVariants = {
    hidden: { opacity: 0 },
    visible: (reduce: boolean) => ({
      opacity: 1,
      transition: {
        staggerChildren: reduce ? 0 : 0.08,
        delayChildren: reduce ? 0 : 0.1
      }
    })
  };

  const services = [
    {
      id: "web",
      title: "Web Development",
      description: "High-performance SaaS platforms, CRM/ERP backends, and custom dashboard applications built for speed.",
      techs: "Next.js, React, TypeScript, Node.js, PostgreSQL",
      icon: <LayoutGrid className="text-accent-dev" size={24} />
    },
    {
      id: "mobile",
      title: "Mobile App Development",
      description: "Premium native-feel applications built on cross-platform architectures for rapid deployments.",
      techs: "React Native, Flutter, Swift, Kotlin",
      icon: <Cpu className="text-accent-dev" size={24} />
    },
    {
      id: "ai",
      title: "AI Agents",
      description: "Autonomous customer care workflows and automated sales pipelines running on specialized LLMs.",
      techs: "LangGraph, CrewAI, Claude 3.5 Sonnet, Gemini Pro",
      icon: <Terminal className="text-accent-dev" size={24} />
    },
    {
      id: "rag",
      title: "RAG Solutions",
      description: "Semantic database indexes extracting context from enterprise records with minimal latency.",
      techs: "LangChain, Pinecone, Qdrant, OpenAI Embeddings",
      icon: <Database className="text-accent-dev" size={24} />
    }
  ];

  const trustLogos = ["ACME Corp", "SaaSify", "CloudTech", "FlowState", "Apex Retail", "VectorLabs"];

  const steps = [
    { num: "01", title: "Discovery", desc: "Technical blueprinting, data modelling, and timeline scoping in 1 week." },
    { num: "02", title: "Design", desc: "Interactive wireframes and high-fidelity clickable UI prototypes." },
    { num: "03", title: "Build", desc: "Clean TypeScript execution, unit testing, and weekly deployment iterations." },
    { num: "04", title: "QA & Optimize", desc: "Strict loading-time audits targeting Lighthouse scores above 95+." },
    { num: "05", title: "Deploy", desc: "Production release on AWS/Vercel with fully active monitoring pipelines." }
  ];

  const featuredProjects = [
    {
      title: "Acme SaaS Dashboard Redesign",
      category: "Fintech",
      tech: "Next.js 15, Recharts",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Autonomous Agent for Customer Care",
      category: "AI Integration",
      tech: "LangGraph, Claude 3.5",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80"
    }
  ];

  const faqs = [
    {
      q: "How does DevCraft charge for development projects?",
      a: "We work on structured milestone payments linked directly to deliverable releases. Every phase (e.g. Design, Frontend, API Integration) has predefined targets. There are no surprise costs."
    },
    {
      q: "What is your typical project delivery timeline?",
      a: "Web Applications and AI Agents are typically delivered in 6 to 12 weeks. Small prototypes can take as little as 4 weeks, while larger enterprise ERP integrations can require up to 6 months."
    },
    {
      q: "Do you offer post-deployment maintenance plans?",
      a: "Yes. We offer recurring monthly support plans covering security patching, API monitoring, hosting updates, and minor feature additions."
    },
    {
      q: "Can we integrate AI agents with our existing custom databases?",
      a: "Absolutely. We specialize in building secure gateway endpoints that connect vector databases (Qdrant, Pinecone) directly to your internal CRM, ERP, or custom database cluster safely."
    }
  ];

  return (
    <div className="relative flex flex-col items-center justify-center bg-ink text-body-dev">
      
      {/* Hero Section */}
      <section className="group relative w-full border-b border-border-dev pt-24 pb-20 px-6 overflow-hidden flex flex-col items-center text-center">
        {/* Layer 5: Ambient Terminal Layer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: reducedMotion ? 0 : 1.2,
            delay: reducedMotion ? 0 : 0.9,
            ease: "linear"
          }}
          className="absolute inset-0 z-0"
        >
          <AmbientCodeLayer />
        </motion.div>
        
        {/* Layer 1: Page Load Orchestration */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          animate="visible"
          custom={reducedMotion}
          className="relative z-10 max-w-[1280px] w-full flex flex-col items-center"
        >
          {/* Eyebrow */}
          <motion.div
            variants={heroRevealVariants}
            custom={reducedMotion}
            className="mb-6 font-mono text-[12px] font-bold tracking-[0.2em] text-accent-dev uppercase"
          >
            // WEB · MOBILE · AI · RAG
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={heroRevealVariants}
            custom={reducedMotion}
            className="max-w-[850px] font-display text-[40px] sm:text-[60px] md:text-[72px] font-extrabold leading-[1.1] tracking-[-0.03em] text-primary-dev mb-6 text-center"
          >
            Build software that<br className="hidden sm:inline" /> runs your business.
          </motion.h1>

          {/* Supporting Copy */}
          <motion.p
            variants={heroRevealVariants}
            custom={reducedMotion}
            className="max-w-[520px] font-sans text-[18px] sm:text-[20px] leading-[1.5] text-body-dev mb-8"
          >
            We design and deploy web apps, mobile products, and AI agents that are production-ready.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={heroRevealVariants}
            custom={reducedMotion}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
          >
            <Link href="/contact">
              <Button size="lg" variant="primary" className="px-8 py-3">
                Start your project <ArrowRight size={16} className="ml-2 animate-pulse" />
              </Button>
            </Link>
            <Link href="/portfolio">
              <Button size="lg" variant="secondary" className="px-8 py-3">
                See work
              </Button>
            </Link>
          </motion.div>

          {/* Stack Indicators (staggered left-to-right inside) */}
          <motion.div
            variants={badgesContainerVariants}
            custom={reducedMotion}
            className="w-full max-w-[650px] border border-border-dev/60 bg-surface/50 backdrop-blur-sm rounded-[8px] p-4 flex flex-wrap gap-x-6 gap-y-3 justify-center items-center"
          >
            <span className="font-mono text-[11px] text-muted-dev">// LIVE STACK INDICATORS:</span>
            <motion.div variants={heroRevealVariants} custom={reducedMotion} className="flex items-center gap-1.5 font-mono text-[12px] text-primary-dev">
              <span className="h-2 w-2 rounded-full bg-signal" /> Next.js 15
            </motion.div>
            <motion.div variants={heroRevealVariants} custom={reducedMotion} className="flex items-center gap-1.5 font-mono text-[12px] text-primary-dev">
              <span className="h-2 w-2 rounded-full bg-signal" /> React Native
            </motion.div>
            <motion.div variants={heroRevealVariants} custom={reducedMotion} className="flex items-center gap-1.5 font-mono text-[12px] text-primary-dev">
              <span className="h-2 w-2 rounded-full bg-signal" /> LangGraph
            </motion.div>
            <motion.div variants={heroRevealVariants} custom={reducedMotion} className="flex items-center gap-1.5 font-mono text-[12px] text-primary-dev">
              <span className="h-2 w-2 rounded-full bg-signal" /> Claude 3.5
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Trusted By Partner Logos */}
      <section className="w-full border-b border-border-dev bg-surface/30 py-8 px-6 overflow-hidden flex flex-col items-center">
        <div className="max-w-[1280px] w-full flex flex-col md:flex-row items-center justify-between gap-6 opacity-60">
          <span className="font-mono text-[11px] tracking-wider text-muted-dev uppercase mb-2 md:mb-0">
            // STRATEGIC ENGINEERING PARTNERS
          </span>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-4">
            {trustLogos.map((logo, idx) => (
              <span key={idx} className="font-display font-bold text-[18px] text-muted-dev tracking-tight">
                {logo}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="w-full py-20 px-6 max-w-[1280px] border-b border-border-dev/50 flex flex-col items-center">
        <div className="w-full text-left mb-12">
          {/* Eyebrow entrance 60ms before cards */}
          <motion.span
            variants={scrollEyebrowVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            custom={reducedMotion}
            className="font-mono text-[12px] font-bold tracking-[0.2em] text-accent-dev uppercase block mb-3"
          >
            // SERVICES
          </motion.span>
          <h2 className="font-display text-[32px] sm:text-[40px] font-bold text-primary-dev leading-tight">
            What we build
          </h2>
        </div>

        <motion.div
          variants={serviceGridContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          custom={reducedMotion}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full"
        >
          {services.map((service, idx) => (
            <motion.div
              variants={scrollCardVariants}
              custom={reducedMotion}
              key={idx}
              className="flex flex-col justify-between bg-surface border border-border-dev hover:border-accent-dev/40 rounded-[8px] p-8 group transition-colors duration-180"
            >
              <div>
                <div className="mb-6 p-2 w-fit bg-border-dev/30 rounded-[4px] group-hover:bg-accent-dim/10 group-hover:text-accent-dev transition-colors duration-180">
                  {service.icon}
                </div>
                <h3 className="font-display text-[20px] font-bold text-primary-dev mb-3">
                  {service.title}
                </h3>
                <p className="font-sans text-[14px] leading-[22px] text-body-dev mb-6">
                  {service.description}
                </p>
              </div>
              <div>
                {/* Tech tag line transitions to body text color on hover */}
                <div className="font-mono text-[11px] text-muted-dev group-hover:text-body-dev transition-colors duration-180 mb-4 leading-relaxed">
                  {service.techs}
                </div>
                <Link
                  href={`/services#${service.id}`}
                  className="font-sans text-[14px] font-semibold text-accent-dev hover:text-accent-dev/80 inline-flex items-center gap-1.5"
                >
                  Explore <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Why Choose DevCraft (NFR values focus) */}
      <section className="w-full py-20 px-6 max-w-[1280px] border-b border-border-dev/50 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="font-mono text-[12px] font-bold tracking-[0.2em] text-accent-dev uppercase block mb-3">
            // METRICS THAT MATTER
          </span>
          <h2 className="font-display text-[32px] sm:text-[40px] font-bold text-primary-dev leading-tight mb-6">
            We build for performance, security, and scale.
          </h2>
          <p className="font-sans text-[16px] leading-[26px] text-body-dev mb-8">
            DevCraft is not an agency portfolio website. It's an operating system designed to satisfy technical founders and enterprises. We prioritize clean configurations, strict type compliance, and optimized execution pipelines.
          </p>
          <div className="grid grid-cols-2 gap-6 border-t border-border-dev pt-8">
            <div>
              <div className="font-display text-[32px] font-bold text-primary-dev tracking-tight">
                &lt; 2.0s
              </div>
              <div className="font-sans text-[14px] text-muted-dev font-medium">Page Load Target</div>
            </div>
            <div>
              <div className="font-display text-[32px] font-bold text-primary-dev tracking-tight">
                99.9%
              </div>
              <div className="font-sans text-[14px] text-muted-dev font-medium">Uptime Guarantee</div>
            </div>
            <div>
              <div className="font-display text-[32px] font-bold text-primary-dev tracking-tight">
                95+
              </div>
              <div className="font-sans text-[14px] text-muted-dev font-medium">Lighthouse Score</div>
            </div>
            <div>
              <div className="font-display text-[32px] font-bold text-primary-dev tracking-tight">
                &lt; 300ms
              </div>
              <div className="font-sans text-[14px] text-muted-dev font-medium">API Latency Target</div>
            </div>
          </div>
        </div>

        <div className="bg-surface border border-border-dev rounded-[8px] p-8 font-mono text-[13px] leading-[1.8] text-muted-dev shadow-xl overflow-hidden relative">
          <div className="absolute top-3 right-3 flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-warning-dev/40" />
            <span className="h-2.5 w-2.5 rounded-full bg-signal/40" />
          </div>
          <div className="border-b border-border-dev/60 pb-3 mb-4 text-accent-dev text-[12px]">
            // devcraft_audit_nfr.ts
          </div>
          <p className="text-[#00D4A0]">// Strict performance evaluation</p>
          <p>export const checkMetrics = async () =&gt; &#123;</p>
          <p className="pl-4">const responseTime = await pingAPI();</p>
          <p className="pl-4">const loadTime = await checkHydration();</p>
          <br />
          <p className="pl-4">if (responseTime &gt; 300) &#123;</p>
          <p className="pl-8 text-warning-dev">console.warn("API response latency warning");</p>
          <p className="pl-4">&#125; else &#123;</p>
          <p className="pl-8 text-signal">console.log("Response time within AA standard: 180ms");</p>
          <p className="pl-4">&#125;</p>
          <br />
          <p className="pl-4">if (loadTime &lt; 2000) &#123;</p>
          <p className="pl-8 text-signal">console.log("First contentful paint target hit");</p>
          <p className="pl-4">&#125;</p>
          <p>&#125;</p>
        </div>
      </section>

      {/* Development Process */}
      <section className="w-full py-20 px-6 max-w-[1280px] border-b border-border-dev/50 flex flex-col items-center">
        <div className="w-full text-left mb-12">
          <span className="font-mono text-[12px] font-bold tracking-[0.2em] text-accent-dev uppercase block mb-3">
            // PROCESS
          </span>
          <h2 className="font-display text-[32px] sm:text-[40px] font-bold text-primary-dev leading-tight">
            How we deliver
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 w-full">
          {steps.map((step, idx) => (
            <div key={idx} className="bg-surface/40 border border-border-dev rounded-[8px] p-6 relative flex flex-col justify-between min-h-[180px]">
              <div>
                <span className="font-mono text-[24px] font-extrabold text-accent-dev/20 block mb-4">
                  {step.num}
                </span>
                <h3 className="font-display text-[18px] font-bold text-primary-dev mb-2">
                  {step.title}
                </h3>
              </div>
              <p className="font-sans text-[13px] leading-[20px] text-body-dev">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* AI & RAG Capabilities feature banner */}
      <section className="w-full py-20 px-6 max-w-[1280px] border-b border-border-dev/50 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 bg-code-dim border border-border-dev rounded-[8px] p-8 font-mono text-[12px] leading-[1.6] text-muted-dev overflow-x-auto custom-scrollbar shadow-2xl">
          <div className="border-b border-border-dev/60 pb-3 mb-4 flex justify-between items-center text-[11px]">
            <span className="text-[#4F8EF7]">python: rag_embedding_flow.py</span>
            <span className="text-signal">● Active Node</span>
          </div>
          <p className="text-[#00D4A0]"># Initialize Pinecone semantic retriever node</p>
          <p>from langchain.embeddings import OpenAIEmbeddings</p>
          <p>from langchain.vectorstores import Pinecone</p>
          <p>import pinecone</p>
          <br />
          <p>def index_documents(pdf_path, namespace):</p>
          <p className="pl-4">loader = PyPDFDirectoryLoader(pdf_path)</p>
          <p className="pl-4">documents = loader.load_and_split(text_splitter)</p>
          <p className="pl-4">embeddings = OpenAIEmbeddings(model="text-embedding-3-small")</p>
          <p className="pl-4 text-primary-dev">vector_store = Pinecone.from_documents(</p>
          <p className="pl-8 text-primary-dev">documents, embeddings, index_name="devcraft-rag-index", namespace=namespace</p>
          <p className="pl-4 text-primary-dev">)</p>
          <p className="pl-4 text-[#F7A94F]">return vector_store.as_retriever(search_kwargs=&#123;"k": 5&#125;)</p>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-center">
          <span className="font-mono text-[12px] font-bold tracking-[0.2em] text-accent-dev uppercase block mb-3">
            // INTELLIGENT AGENTS
          </span>
          <h2 className="font-display text-[32px] sm:text-[40px] font-bold text-primary-dev leading-tight mb-6">
            Autonomous RAG & AI Orchestrations
          </h2>
          <p className="font-sans text-[16px] leading-[26px] text-body-dev mb-6">
            We design custom stateful AI orchestrations using frameworks like LangGraph and CrewAI. We bypass plain chat wrappers, building advanced query evaluators that fetch contextual document files securely.
          </p>
          <ul className="flex flex-col gap-3 font-sans text-[14px]">
            <li className="flex items-center gap-2 text-primary-dev">
              <CheckCircle2 size={16} className="text-signal" /> Stateful graph query routers
            </li>
            <li className="flex items-center gap-2 text-primary-dev">
              <CheckCircle2 size={16} className="text-signal" /> Self-correcting vector search loops
            </li>
            <li className="flex items-center gap-2 text-primary-dev">
              <CheckCircle2 size={16} className="text-signal" /> Dynamic context mapping for private records
            </li>
          </ul>
        </div>
      </section>

      {/* Featured Projects Showcase */}
      <section className="w-full py-20 px-6 max-w-[1280px] border-b border-border-dev/50 flex flex-col items-center">
        <div className="w-full text-left mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <motion.span
              variants={scrollEyebrowVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              custom={reducedMotion}
              className="font-mono text-[12px] font-bold tracking-[0.2em] text-accent-dev uppercase block mb-3"
            >
              // PORTFOLIO
            </motion.span>
            <h2 className="font-display text-[32px] sm:text-[40px] font-bold text-primary-dev leading-tight">
              Shipped products
            </h2>
          </div>
          <Link href="/portfolio" className="font-sans text-[14px] font-semibold text-accent-dev hover:underline">
            View all case studies &rarr;
          </Link>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delayChildren: reducedMotion ? 0 : 0.06 }}
          custom={reducedMotion}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full"
        >
          {featuredProjects.map((project, idx) => (
            <motion.div
              variants={scrollScaleVariants}
              custom={reducedMotion}
              key={idx}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[8px] bg-surface border border-border-dev mb-4 portfolio-card-hover">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[12px] text-muted-dev">
                  {project.category} &middot; {project.tech}
                </span>
                <h3 className="font-display text-[20px] font-bold text-primary-dev group-hover:text-accent-dev transition-colors duration-180">
                  {project.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Client Voice Testimonials */}
      <section className="w-full py-20 px-6 max-w-[850px] border-b border-border-dev/50 flex flex-col items-center text-center">
        <motion.span
          variants={scrollEyebrowVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          custom={reducedMotion}
          className="font-mono text-[12px] font-bold tracking-[0.2em] text-accent-dev uppercase block mb-8"
        >
          // CLIENT VOICE
        </motion.span>
        <motion.div
          variants={testimonialsContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          custom={reducedMotion}
          className="flex flex-col gap-12 w-full"
        >
          <motion.blockquote
            variants={scrollSlideVariants}
            custom={reducedMotion}
            className="flex flex-col items-center gap-4 w-full"
          >
            <p className="font-display italic text-[22px] sm:text-[24px] leading-[1.5] text-primary-dev font-normal">
              &ldquo;DevCraft engineered and deployed our production dashboard platform in under 8 weeks. Their level of technical execution, type-safety standards, and speed audits were exceptional.&rdquo;
            </p>
            <cite className="font-sans text-[14px] text-muted-dev not-italic block mt-2">
              &mdash; Technical Founder, SaaS Analytics
            </cite>
          </motion.blockquote>
          
          <motion.blockquote
            variants={scrollSlideVariants}
            custom={reducedMotion}
            className="flex flex-col items-center gap-4 border-t border-border-dev pt-12 w-full"
          >
            <p className="font-display italic text-[22px] sm:text-[24px] leading-[1.5] text-primary-dev font-normal">
              &ldquo;The autonomous support agent they configured cut our manual support ticket loads by 60%. The system operates directly on LangGraph and has shown high semantic query precision.&rdquo;
            </p>
            <cite className="font-sans text-[14px] text-muted-dev not-italic block mt-2">
              &mdash; VP of Operations, Retailflow E-Commerce
            </cite>
          </motion.blockquote>
        </motion.div>
      </section>

      {/* FAQs Panel */}
      <section className="w-full py-20 px-6 max-w-[850px] border-b border-border-dev/50 flex flex-col items-center">
        <h2 className="font-display text-[32px] sm:text-[36px] font-bold text-primary-dev text-center mb-12">
          Frequently Asked Questions
        </h2>

        <div className="w-full flex flex-col gap-4">
          {faqs.map((faq, idx) => {
            const isOpen = activeFaq === idx;
            return (
              <div key={idx} className="border border-border-dev rounded-[8px] bg-surface/50 overflow-hidden">
                <button
                  onClick={() => setActiveFaq(isOpen ? null : idx)}
                  className="w-full p-6 text-left flex justify-between items-center gap-4 focus:outline-none"
                >
                  <span className="font-display text-[16px] sm:text-[18px] font-semibold text-primary-dev">
                    {faq.q}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`text-muted-dev transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {isOpen && (
                  <div className="p-6 pt-0 border-t border-border-dev/40 font-sans text-[14px] sm:text-[15px] leading-[24px] text-body-dev">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Band Section */}
      <section className="w-full py-20 px-6 bg-surface/40 border-b border-border-dev flex flex-col items-center text-center">
        <div className="max-w-[1280px] w-full flex flex-col items-center">
          <h2 className="font-display text-[32px] sm:text-[40px] font-bold text-primary-dev leading-tight mb-4">
            Have a project in mind?
          </h2>
          <p className="font-sans text-[18px] text-body-dev mb-8 max-w-[500px]">
            Let's scope your database design, stack specifications, and milestones in 30 minutes.
          </p>
          <Link href="/contact">
            <Button size="lg" variant="primary" className="px-8 py-4 text-[16px]">
              Book a free consultation &rarr;
            </Button>
          </Link>
        </div>
      </section>
      
    </div>
  );
}
