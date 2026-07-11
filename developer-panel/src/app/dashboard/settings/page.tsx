"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Settings, Save, Check } from "lucide-react";
import { useAuthStore } from "../../../store/authStore";
import Input from "../../../components/ui/Input";
import Button from "../../../components/ui/Button";

const profileSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  email: z.string().email({ message: "Invalid email format" }),
  company: z.string().min(2, { message: "Company name must be at least 2 characters" }),
  phone: z.string().optional()
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export default function ClientSettingsPage() {
  const { user, updateProfile } = useAuthStore();
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || "",
      email: user?.email || "",
      company: user?.company || "",
      phone: user?.phone || ""
    }
  });

  const onSubmit = async (data: ProfileFormValues) => {
    setIsSaving(true);
    // Simulate API storage delay
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    updateProfile({
      name: data.name,
      email: data.email,
      company: data.company,
      phone: data.phone
    });
    
    setIsSaving(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  return (
    <div className="flex flex-col gap-8 font-sans max-w-xl">
      
      {/* Header */}
      <div>
        <h2 className="font-display text-[26px] font-bold text-primary-dev mb-1">
          Profile Settings
        </h2>
        <p className="text-[14px] text-body-dev">
          Manage your personal details, corporate credentials, and contact logs.
        </p>
      </div>

      {/* Settings Form panel */}
      <div className="border border-border-dev bg-surface rounded-[8px] p-6 sm:p-8 shadow-sm">
        <h3 className="font-display text-[18px] font-bold text-primary-dev pb-3 border-b border-border-dev/60 mb-6 inline-flex items-center gap-2">
          <Settings size={18} className="text-accent-dev" /> Personal Profile
        </h3>

        {saveSuccess && (
          <div className="bg-signal/15 border border-signal/30 text-signal text-[13px] p-3 rounded-[6px] text-center mb-6 flex items-center justify-center gap-2">
            <Check size={16} /> Profile updates saved successfully.
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
          <Input
            label="Full Name"
            error={errors.name?.message}
            {...register("name")}
          />

          <Input
            label="Email Address"
            type="email"
            error={errors.email?.message}
            {...register("email")}
          />

          <Input
            label="Company Name"
            error={errors.company?.message}
            {...register("company")}
          />

          <Input
            label="Phone Number"
            error={errors.phone?.message}
            {...register("phone")}
          />

          <Button type="submit" variant="primary" className="py-2.5 mt-2 inline-flex items-center gap-2" disabled={isSaving}>
            <Save size={16} />
            {isSaving ? "Saving changes..." : "Save Settings"}
          </Button>
        </form>
      </div>

    </div>
  );
}
