"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Input from "../../../components/ui/Input";
import Button from "../../../components/ui/Button";

const schema = z.object({
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
  confirmPassword: z.string()
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"]
});

type FormValues = z.infer<typeof schema>;

export default function ResetPasswordPage() {
  const [isSuccess, setIsSuccess] = useState(false);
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
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsLoading(false);
    setIsSuccess(true);
  };

  return (
    <div className="flex flex-col gap-6 font-sans">
      <div className="text-center">
        <h2 className="font-display text-[22px] font-bold text-primary-dev mb-1">
          Set New Password
        </h2>
        <p className="text-[13px] text-body-dev">
          Choose a secure password with at least 6 characters.
        </p>
      </div>

      {isSuccess ? (
        <div className="text-center flex flex-col gap-4">
          <p className="text-[14px] text-signal font-semibold">
            Password updated successfully.
          </p>
          <Link href="/login" className="w-full">
            <Button variant="primary" className="w-full">
              Sign In
            </Button>
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <Input
            label="New Password"
            type="password"
            error={errors.password?.message}
            {...register("password")}
            placeholder="••••••••"
          />

          <Input
            label="Confirm Password"
            type="password"
            error={errors.confirmPassword?.message}
            {...register("confirmPassword")}
            placeholder="••••••••"
          />

          <Button type="submit" variant="primary" className="py-2.5 mt-2" disabled={isLoading}>
            {isLoading ? "Updating..." : "Save Password"}
          </Button>
        </form>
      )}
    </div>
  );
}
