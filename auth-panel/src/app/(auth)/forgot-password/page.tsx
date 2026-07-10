"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Input from "../../../components/ui/Input";
import Button from "../../../components/ui/Button";

const schema = z.object({
  email: z.string().email({ message: "Invalid email format" })
});

type FormValues = z.infer<typeof schema>;

export default function ForgotPasswordPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<FormValues>({
    resolver: zodResolver(schema)
  });

  const onSubmit = async (data: FormValues) => {
    setIsLoading(true);
    // Simulate reset request trigger
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsLoading(false);
    setIsSubmitted(true);
  };

  return (
    <div className="flex flex-col gap-6 font-sans">
      <div className="text-center">
        <h2 className="font-display text-[22px] font-bold text-primary-dev mb-1">
          Reset Password
        </h2>
        <p className="text-[13px] text-body-dev">
          We will email you a secure link to reset your password.
        </p>
      </div>

      {isSubmitted ? (
        <div className="text-center flex flex-col gap-4">
          <p className="text-[14px] text-primary-dev">
            Check your inbox. A secure recovery link has been dispatched.
          </p>
          <Link href="/login" className="w-full">
            <Button variant="secondary" className="w-full">
              Back to Login
            </Button>
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <Input
            label="Email Address"
            type="email"
            error={errors.email?.message}
            {...register("email")}
            placeholder="yourname@domain.com"
          />

          <Button type="submit" variant="primary" className="py-2.5 mt-2" disabled={isLoading}>
            {isLoading ? "Dispatching link..." : "Send Reset Link"}
          </Button>
        </form>
      )}

      {!isSubmitted && (
        <div className="text-center text-[13px] text-muted-dev">
          Remember your password?{" "}
          <Link href="/login" className="text-accent-dev font-semibold hover:underline">
            Login
          </Link>
        </div>
      )}
    </div>
  );
}
