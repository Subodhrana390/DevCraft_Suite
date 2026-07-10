"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { supabase } from "../../../lib/supabase";
import Input from "../../../components/ui/Input";
import Button from "../../../components/ui/Button";
import { useMutation } from "@tanstack/react-query";

const registerSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  email: z.string().email({ message: "Invalid email format" }),
  company: z.string().min(2, { message: "Company name must be at least 2 characters" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" })
});

type RegisterFormValues = z.infer<typeof registerSchema>;

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUri = searchParams.get("redirect_uri");
  const state = searchParams.get("state");
  const clientId = searchParams.get("client_id");

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);


  const registerMutation = useMutation({
    mutationFn: async (formData: RegisterFormValues) => {
      setErrorMessage(null);
      setSuccessMessage(null);

      // 1. Sign up the user in Supabase Auth with custom metadata
      const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            name: formData.name,
            company: formData.company,
            role: "client",
            avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80"
          }
        }
      });

      if (signUpError) {
        throw new Error(signUpError.message);
      }

      // 2. Perform local login to retrieve OAuth code or default redirect URL
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          redirectUri
        }),
      });

      const resData = await res.json();
      if (!res.ok) {
        throw new Error(resData.error || "Failed to generate session after registration.");
      }
      return resData;
    },
    onSuccess: (data) => {
      if (data.code && redirectUri) {
        const url = new URL(redirectUri);
        url.searchParams.set("code", data.code);
        if (state) url.searchParams.set("state", state);
        window.location.href = url.toString();
      } else if (data.redirectUrl) {
        window.location.href = data.redirectUrl;
      } else {
        setSuccessMessage("Account created successfully! You can now log in.");
      }
    },
    onError: (err: any) => {
      setErrorMessage(err.message || "Registration failed. Please try again.");
    }
  });

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      password: ""
    }
  });

  const onSubmit = (formData: RegisterFormValues) => {
    registerMutation.mutate(formData);
  };

  // Build the back-to-login query params
  const loginQueryParams = new URLSearchParams();
  if (redirectUri) loginQueryParams.set("redirect_uri", redirectUri);
  if (state) loginQueryParams.set("state", state);
  if (clientId) loginQueryParams.set("client_id", clientId);
  const loginQueryStr = loginQueryParams.toString();
  const loginUrl = loginQueryStr ? `/login?${loginQueryStr}` : "/login";

  const isPending = registerMutation.isPending;

  return (
    <div className="flex flex-col gap-6 font-sans">
      <div className="text-center">
        <h2 className="font-display text-[22px] font-bold text-primary-dev mb-1">
          Create an account
        </h2>
        <p className="text-[13px] text-body-dev">
          Get started with DevCraft to track custom project deliveries.
        </p>
      </div>

      {errorMessage && (
        <div className="bg-warning-dev/10 border border-warning-dev/30 text-warning-dev text-[13px] p-3 rounded-[6px] text-center">
          {errorMessage}
        </div>
      )}

      {successMessage && (
        <div className="bg-signal/10 border border-signal/30 text-signal text-[13px] p-3 rounded-[6px] text-center">
          {successMessage}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <Input
          label="Full Name"
          error={errors.name?.message}
          {...register("name")}
          placeholder="Arjun Mehta"
          disabled={isPending}
        />

        <Input
          label="Email Address"
          type="email"
          error={errors.email?.message}
          {...register("email")}
          placeholder="arjun@acme.com"
          disabled={isPending}
        />

        <Input
          label="Company Name"
          error={errors.company?.message}
          {...register("company")}
          placeholder="Acme SaaS Solutions"
          disabled={isPending}
        />

        <Input
          label="Password"
          type="password"
          error={errors.password?.message}
          {...register("password")}
          placeholder="********"
          disabled={isPending}
        />

        <Button type="submit" variant="primary" className="py-2.5 mt-2" disabled={isPending}>
          {isPending ? "Creating account..." : "Register"}
        </Button>
      </form>

      <div className="text-center text-[13px] text-muted-dev mt-2">
        Already have an account?{" "}
        <Link href={loginUrl} className="text-accent-dev font-semibold hover:underline">
          Login
        </Link>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div>Loading registration...</div>}>
      <RegisterForm />
    </Suspense>
  );
}
