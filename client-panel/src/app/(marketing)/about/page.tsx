import React from "react";
import { CheckCircle2, Award, Users, ShieldCheck, Zap } from "lucide-react";

export default function AboutPage() {
  const values = [
    {
      title: "Technical Transparency",
      desc: "No developer fluff, no vague estimates. We give you clear scope sheets, real progress metrics, and direct codebase visibility.",
      icon: <ShieldCheck className="text-accent-dev" size={20} />
    },
    {
      title: "Production Speed",
      desc: "Our web platforms compile cleanly and target sub-2s loads. We structure workflows to launch MVP builds in weeks, not quarters.",
      icon: <Zap className="text-accent-dev" size={20} />
    },
    {
      title: "Strict Type Safety",
      desc: "We write strict TypeScript. Our databases conform to structured models, and our configurations avoid legacy overrides.",
      icon: <CheckCircle2 className="text-accent-dev" size={20} />
    }
  ];

  const team = [
    {
      name: "Vikram Dev",
      role: "Lead Systems Architect & Product Manager",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
      bio: "Ex-SaaS Lead Engineer. Vikram oversees system layouts, model integrations, and technical timelines."
    },
    {
      name: "Ramesh Kumar",
      role: "Lead Full Stack Developer",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
      bio: "TypeScript enthusiast. Ramesh manages Next.js server routing, API integrations, and database design."
    },
    {
      name: "Nisha Sen",
      role: "Lead Mobile Architect",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80",
      bio: "React Native specialist. Nisha focuses on offline caching sync engines and smooth 120Hz UI threads."
    }
  ];

  return (
    <div className="relative bg-ink text-body-dev py-20 px-6 overflow-hidden flex flex-col items-center">
      <div className="max-w-[1000px] w-full flex flex-col gap-20">
        
        {/* Header */}
        <div className="text-center">
          <span className="font-mono text-[12px] font-bold tracking-[0.2em] text-accent-dev uppercase block mb-3">
            // ABOUT DEVCRAFT
          </span>
          <h1 className="font-display text-[40px] sm:text-[48px] font-bold text-primary-dev leading-tight mb-6">
            The software delivery operating system
          </h1>
          <p className="font-sans text-[18px] leading-[28px] text-body-dev max-w-[700px] mx-auto">
            DevCraft was founded to replace the sluggish, opaque agency model with a modern, technically transparent platform built by engineers, for builders.
          </p>
        </div>

        {/* Company Story & Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center border-t border-border-dev/60 pt-16">
          <div>
            <h2 className="font-display text-[26px] font-bold text-primary-dev mb-4">
              Our Story
            </h2>
            <p className="font-sans text-[15px] leading-[24px] text-body-dev mb-4">
              Having led engineering teams at scaleups and tech platforms, we realized client portals and custom software builds were bottlenecked by mismatched definitions. Startups and enterprise managers were left waiting months for critical platforms without visibility.
            </p>
            <p className="font-sans text-[15px] leading-[24px] text-body-dev">
              We built DevCraft as a unified development portal: a client dashboard where milestones are checked in real-time, messaging mimics tools like Linear, and codebases undergo continuous speed audits.
            </p>
          </div>
          <div className="border border-border-dev bg-surface rounded-[8px] p-8 flex flex-col gap-6">
            <h3 className="font-display text-[20px] font-bold text-primary-dev inline-flex items-center gap-2">
              <Award className="text-accent-dev" size={22} /> Our Mission
            </h3>
            <p className="font-sans text-[15px] leading-[24px] text-body-dev">
              To deliver performant, production-ready web, mobile, and AI solutions through a centralized platform that simplifies client onboarding, scoping, and payment releases.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="border-t border-border-dev/60 pt-16">
          <h2 className="font-display text-[28px] font-bold text-primary-dev text-center mb-12">
            Our Core Operating Principles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v, idx) => (
              <div key={idx} className="border border-border-dev bg-surface rounded-[8px] p-6 flex flex-col gap-4">
                <div className="p-2 w-fit bg-border-dev/40 rounded-[4px]">
                  {v.icon}
                </div>
                <h3 className="font-display text-[18px] font-bold text-primary-dev">
                  {v.title}
                </h3>
                <p className="font-sans text-[14px] leading-[22px] text-body-dev">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Members */}
        <div className="border-t border-border-dev/60 pt-16">
          <h2 className="font-display text-[28px] font-bold text-primary-dev text-center mb-4">
            Meet the team
          </h2>
          <p className="font-sans text-[16px] text-body-dev text-center mb-12 max-w-[600px] mx-auto">
            A specialized group of system designers, AI engineers, and full-stack developers.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {team.map((t, idx) => (
              <div key={idx} className="border border-border-dev bg-surface/50 rounded-[8px] p-6 flex flex-col gap-4">
                <div className="relative aspect-square w-full rounded-[6px] bg-ink border border-border-dev overflow-hidden mb-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-300"
                  />
                </div>
                <div>
                  <h3 className="font-display text-[18px] font-bold text-primary-dev">
                    {t.name}
                  </h3>
                  <span className="font-mono text-[11px] text-accent-dev block mb-3 uppercase tracking-wider">
                    {t.role}
                  </span>
                  <p className="font-sans text-[13px] leading-[20px] text-body-dev">
                    {t.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
