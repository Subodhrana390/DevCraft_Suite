"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { supabase } from "../../../lib/supabase";
import Input from "../../../components/ui/Input";
import Button from "../../../components/ui/Button";
import { useMutation } from "@tanstack/react-query";

const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email format" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" })
});

type LoginFormValues = z.infer<typeof loginSchema>;

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUri = searchParams.get("redirect_uri");
  const state = searchParams.get("state");
  const clientId = searchParams.get("client_id");

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isCheckingSession, setIsCheckingSession] = useState(true);

  const handleLoginResponse = (
    data: { code?: string; redirectUrl?: string; error?: string }
  ) => {
    if (data.code && redirectUri) {
      const url = new URL(redirectUri);
      url.searchParams.set("code", data.code);
      if (state) url.searchParams.set("state", state);
      window.location.href = url.toString();
    } else if (data.redirectUrl) {
      window.location.href = data.redirectUrl;
    } else if (data.error) {
      setErrorMessage(data.error);
      setIsCheckingSession(false);
    } else {
      setErrorMessage("No redirect URI provided. Cannot complete SSO.");
      setIsCheckingSession(false);
    }
  };

  const loginMutation = useMutation({
    mutationFn: async (formData: LoginFormValues) => {
      setErrorMessage(null);
      // First, authenticate on the client side to persist the session in localStorage
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email: formData.email,
        password: formData.password,
      });

      if (authError || !authData.session) {
        throw new Error(authError?.message || "Authentication failed. Please check your credentials.");
      }

      // Second, pass the valid session token to the server to generate an SSO code
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionToken: authData.session.access_token, redirectUri }),
      });

      const resData = await res.json();
      if (!res.ok) {
        throw new Error(resData.error || "Failed to generate SSO session.");
      }
      return resData;
    },
    onSuccess: (data) => {
      handleLoginResponse(data);
    },
    onError: (err: any) => {
      setErrorMessage(err.message || "Authentication failed. Please try again.");
    }
  });

  const autoLoginMutation = useMutation({
    mutationFn: async (sessionToken: string) => {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionToken, redirectUri }),
      });
      const resData = await res.json();
      if (!res.ok) {
        throw new Error(resData.error || "Auto login failed.");
      }
      return resData;
    },
    onSuccess: (data) => {
      handleLoginResponse(data);
    },
    onError: (err) => {
      console.error("Auto login failed:", err);
      setIsCheckingSession(false);
    }
  });

  useEffect(() => {
    const checkActiveSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          autoLoginMutation.mutate(session.access_token);
        } else {
          setIsCheckingSession(false);
        }
      } catch (err) {
        console.error("Auto login check failed:", err);
        setIsCheckingSession(false);
      }
    };
    checkActiveSession();
  }, [redirectUri]);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: ""
    }
  });

  const onSubmit = (data: LoginFormValues) => {
    loginMutation.mutate(data);
  };

  const registerQueryParams = new URLSearchParams();
  if (redirectUri) registerQueryParams.set("redirect_uri", redirectUri);
  if (state) registerQueryParams.set("state", state);
  if (clientId) registerQueryParams.set("client_id", clientId);
  const queryStr = registerQueryParams.toString();
  const registerUrl = queryStr ? `/register?${queryStr}` : "/register";

  const isPending = loginMutation.isPending || autoLoginMutation.isPending;

  if (isCheckingSession) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center select-none">
        <div className="h-10 w-10 rounded-full border-2 border-border-dev border-t-accent-dev animate-spin mb-4" />
        <p className="text-[13px] text-muted-dev">Verifying secure session...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 font-sans">
      <div className="text-center">
        <h2 className="font-display text-[22px] font-bold text-primary-dev mb-1">
          Sign In
        </h2>
        <p className="text-[13px] text-body-dev">
          Securely login to DevCraft applications
        </p>
      </div>

      {errorMessage && (
        <div className="bg-warning-dev/10 border border-warning-dev/30 text-warning-dev text-[13px] p-3 rounded-[6px] text-center">
          {errorMessage}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <Input
          label="Email Address"
          type="email"
          error={errors.email?.message}
          {...register("email")}
          placeholder="yourname@domain.com"
          disabled={isPending}
        />

        <div className="flex flex-col gap-1.5">
          <div className="flex justify-between items-center">
            <label className="text-[12px] font-medium tracking-[0.15em] text-muted-dev uppercase">
              Password
            </label>
            <Link
              href="/forgot-password"
              className="text-[12px] text-accent-dev hover:underline"
            >
              Forgot?
            </Link>
          </div>
          <Input
            type="password"
            error={errors.password?.message}
            {...register("password")}
            placeholder="••••••••"
            disabled={isPending}
          />
        </div>

        <Button type="submit" variant="primary" className="py-2.5 mt-2" disabled={isPending}>
          {isPending ? "Signing in..." : "Sign In"}
        </Button>
      </form>

      <div className="text-center text-[13px] text-muted-dev mt-2">
        Don&apos;t have an account?{" "}
        <Link href={registerUrl} className="text-accent-dev font-semibold hover:underline">
          Register
        </Link>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div>Loading login...</div>}>
      <LoginForm />
    </Suspense>
  );
}
