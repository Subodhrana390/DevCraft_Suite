"use client";

import React from "react";
import Link from "next/link";
import { ShieldAlert, LogOut, ArrowRight, LayoutGrid } from "lucide-react";
import { useAuthStore } from "../../store/authStore";

export default function UnauthorizedPage() {
  const { logout, user } = useAuthStore();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#1A273A] text-[#E8EBF4] font-sans px-4">
      {/* Dynamic glow design */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,166,35,0.06)_0%,transparent_60%)] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center gap-6 max-w-md text-center bg-[#223247] border border-[#2F4158] p-8 rounded-xl shadow-xl">
        {/* Warning Icon with pulse */}
        <div className="relative flex items-center justify-center">
          <div className="h-16 w-16 rounded-full bg-[#F5A623]/10 flex items-center justify-center border border-[#F5A623]/30 text-[#F5A623]">
            <ShieldAlert size={32} />
          </div>
          <div className="absolute inset-0 rounded-full bg-[#F5A623]/5 blur-lg animate-pulse" />
        </div>

        <div>
          <h2 className="font-display text-[22px] font-bold tracking-tight text-white mb-2">
            Access Denied
          </h2>
          <p className="text-[13px] text-[#A0B2C6] leading-relaxed mb-1">
            Your account does not possess the permissions required to view this panel.
          </p>
          {user && (
            <p className="text-[12px] text-[#A0B2C6]/70">
              Logged in as: <span className="font-mono text-white">{user.email}</span> ({user.role})
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2.5 w-full">
          {/* Redirection Options based on user roles */}
          {user?.role === "admin" && (
            <Link
              href="/admin"
              className="flex items-center justify-center gap-2 bg-[#1A73E8] hover:bg-[#1A73E8]/90 text-white text-[13px] font-medium py-2.5 px-4 rounded-md transition-colors"
            >
              Go to Admin Panel
              <ArrowRight size={16} />
            </Link>
          )}

          {user?.role === "developer" && (
            <a
              href={`${process.env.NEXT_PUBLIC_DEVELOPER_URL || "http://localhost:3002"}/dashboard`}
              className="flex items-center justify-center gap-2 bg-[#1A73E8] hover:bg-[#1A73E8]/90 text-white text-[13px] font-medium py-2.5 px-4 rounded-md transition-colors"
            >
              Go to Developer Panel
              <ArrowRight size={16} />
            </a>
          )}

          {user?.role === "client" && (
            <a
              href={`${process.env.NEXT_PUBLIC_CLIENT_URL || "http://localhost:3000"}/dashboard`}
              className="flex items-center justify-center gap-2 bg-[#1A73E8] hover:bg-[#1A73E8]/90 text-white text-[13px] font-medium py-2.5 px-4 rounded-md transition-colors"
            >
              Go to Client Dashboard
              <LayoutGrid size={16} />
            </a>
          )}

          <button
            onClick={() => logout()}
            className="flex items-center justify-center gap-2 bg-[#2F4158] hover:bg-[#2F4158]/80 text-[#E8EBF4] text-[13px] font-medium py-2.5 px-4 rounded-md transition-colors border border-[#4B607B]/30"
          >
            <LogOut size={16} />
            Sign Out & Switch Account
          </button>
        </div>
      </div>
    </div>
  );
}
