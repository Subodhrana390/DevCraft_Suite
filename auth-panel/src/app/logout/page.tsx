"use client";

import React, { useEffect, Suspense } from "react";
import { supabase } from "../../lib/supabase";
import { useSearchParams } from "next/navigation";

function LogoutContent() {
  const searchParams = useSearchParams();
  const redirectUri = searchParams.get("redirect_uri");

  useEffect(() => {
    const performLogout = async () => {
      // Clear Supabase session locally first
      try {
        await supabase.auth.signOut();
      } catch (err) {
        console.error("Supabase signout failed:", err);
      }
      localStorage.clear();
      // Clear all cookies
      document.cookie.split(";").forEach((c) => {
        document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date(0).toUTCString() + ";path=/");
      });

      // Redirect to the login page, keeping the redirect_uri if present
      setTimeout(() => {
        if (redirectUri) {
          window.location.href = `/login?redirect_uri=${encodeURIComponent(redirectUri)}`;
        } else {
          window.location.href = "/login";
        }
      }, 1500);
    };

    performLogout();
  }, [redirectUri]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#1A273A] text-[#E8EBF4] font-sans px-4">
      {/* Dynamic glow design */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(26,115,232,0.08)_0%,transparent_60%)] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center gap-6 max-w-sm text-center">
        {/* Loading Spinner */}
        <div className="relative flex items-center justify-center">
          <div className="h-12 w-12 rounded-full border-[3px] border-[#2F4158] border-t-[#1A73E8] animate-spin" />
          <div className="absolute inset-0 rounded-full bg-[#1A73E8]/10 blur-md animate-pulse" />
        </div>

        <div>
          <h2 className="font-display text-[20px] font-bold tracking-tight text-white mb-2">
            Signing Out
          </h2>
        </div>
      </div>

      {/* Hidden iframes to clear sessions in other panels */}
      <iframe src={`${process.env.NEXT_PUBLIC_CLIENT_URL || "http://localhost:3000"}/api/auth/federated-logout`} className="hidden" />
      <iframe src={`${process.env.NEXT_PUBLIC_ADMIN_URL || "http://localhost:3001"}/api/auth/federated-logout`} className="hidden" />
      <iframe src={`${process.env.NEXT_PUBLIC_DEVELOPER_URL || "http://localhost:3002"}/api/auth/federated-logout`} className="hidden" />
    </div>
  );
}

export default function LogoutPage() {
  return (
    <Suspense fallback={<div>Signing out...</div>}>
      <LogoutContent />
    </Suspense>
  );
}
