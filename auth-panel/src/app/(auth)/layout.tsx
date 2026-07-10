import React from "react";
import Link from "next/link";
import Image from "next/image";
import AmbientCodeLayer from "../../components/marketing/AmbientCodeLayer";

export default function AuthLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-ink px-6 py-12 overflow-hidden">
      <AmbientCodeLayer />

      <div className="relative z-10 w-full max-w-[420px] flex flex-col items-center">
        {/* Branding Title */}
        <Link href="/" className="flex items-center mb-8">
          <Image 
            src="/logo.png" 
            alt="DevCraft Logo" 
            width={160} 
            height={60} 
            className="h-10 w-auto object-contain" 
          />
        </Link>

        {/* Content Box */}
        <div className="w-full bg-surface border border-border-dev rounded-[8px] p-8 shadow-2xl">
          {children}
        </div>
      </div>
    </div>
  );
}
