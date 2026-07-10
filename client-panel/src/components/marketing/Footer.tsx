import React from "react";
import Link from "next/link";
import Image from "next/image";

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-border-dev bg-ink py-12 px-6">
      <div className="mx-auto max-w-[1280px] grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Branding Column */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center">
            <Image 
              src="/logo.png" 
              alt="DevCraft Logo" 
              width={160} 
              height={60} 
              className="h-10 w-auto object-contain" 
            />
          </div>
          <p className="font-sans text-[14px] leading-[22px] text-body-dev max-w-[240px]">
            Operating system for digital product delivery. High-end web apps, mobile builds, and AI agent architectures.
          </p>
        </div>

        {/* Services Links */}
        <div className="flex flex-col gap-3">
          <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-muted-dev uppercase">
            Services
          </span>
          <Link href="/services#web" className="text-[14px] text-body-dev hover:text-primary-dev transition-colors">
            Web Applications
          </Link>
          <Link href="/services#mobile" className="text-[14px] text-body-dev hover:text-primary-dev transition-colors">
            Mobile Development
          </Link>
          <Link href="/services#ai" className="text-[14px] text-body-dev hover:text-primary-dev transition-colors">
            AI Agent Systems
          </Link>
          <Link href="/services#rag" className="text-[14px] text-body-dev hover:text-primary-dev transition-colors">
            RAG Solutions
          </Link>
        </div>

        {/* Company Links */}
        <div className="flex flex-col gap-3">
          <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-muted-dev uppercase">
            Company
          </span>
          <Link href="/about" className="text-[14px] text-body-dev hover:text-primary-dev transition-colors">
            About Us
          </Link>
          <Link href="/portfolio" className="text-[14px] text-body-dev hover:text-primary-dev transition-colors">
            Case Studies
          </Link>
          <Link href="/blog" className="text-[14px] text-body-dev hover:text-primary-dev transition-colors">
            Articles & Guides
          </Link>
          <Link href="/contact" className="text-[14px] text-body-dev hover:text-primary-dev transition-colors">
            Book Consultation
          </Link>
        </div>

        {/* Resources & Support */}
        <div className="flex flex-col gap-3">
          <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-muted-dev uppercase">
            Legal & Support
          </span>
          <span className="text-[14px] text-body-dev">
            support@devcraft.com
          </span>
          <Link href="#" className="text-[14px] text-body-dev hover:text-primary-dev transition-colors">
            Privacy Policy
          </Link>
          <Link href="#" className="text-[14px] text-body-dev hover:text-primary-dev transition-colors">
            Terms of Service
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-[1280px] border-t border-border-dev/50 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-sans text-[12px] text-muted-dev">
          &copy; {new Date().getFullYear()} DevCraft Development Platform. All rights reserved.
        </span>
        <span className="font-mono text-[11px] text-muted-dev">
          // PRECISION TOOLING FOR ENTERPRISES
        </span>
      </div>
    </footer>
  );
};
export default Footer;
