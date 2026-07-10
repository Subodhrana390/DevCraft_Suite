"use client";

import React, { useEffect, Suspense } from "react";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";

function LoginGateway() {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/dashboard";

  useEffect(() => {
    // Initiate SSO signin flow with NextAuth
    signIn("auth-service", { callbackUrl });
  }, [callbackUrl]);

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
            Secure SSO Redirect
          </h2>
          <p className="text-[13px] text-[#A0B2C6] leading-relaxed">
            Redirecting to the DevCraft centralized login service. Please wait...
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen items-center justify-center bg-[#1A273A] text-white">
        Loading redirection...
      </div>
    }>
      <LoginGateway />
    </Suspense>
  );
}
