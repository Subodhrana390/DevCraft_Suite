"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Calendar as CalendarIcon, Clock, Mail, Phone, MapPin, Check } from "lucide-react";
import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";
import { useLeadStore } from "../../../store/leadStore";

// Form schemas using Zod
const inquirySchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  email: z.string().email({ message: "Provide a valid email address" }),
  title: z.string().min(5, { message: "Specify project title (min 5 chars)" }),
  requirements: z.string().min(10, { message: "Please describe your requirements (min 10 chars)" }),
  company: z.string().optional()
});

type InquiryFormValues = z.infer<typeof inquirySchema>;

export default function ContactPage() {
  const { bookConsultation } = useLeadStore();

  const [serviceType, setServiceType] = useState<"web" | "mobile" | "ai" | "rag">("web");
  const [budgetRange, setBudgetRange] = useState<string>("₹2L–5L");
  const [timelineScope, setTimelineScope] = useState<string>("1–3 months");
  
  const [isInquirySubmitted, setIsInquirySubmitted] = useState(false);
  const [isBookingSubmitted, setIsBookingSubmitted] = useState(false);

  const [isInquiryLoading, setIsInquiryLoading] = useState(false);
  const [showSpinner, setShowSpinner] = useState(false);

  // Calendar dates mock
  const [selectedDate, setSelectedDate] = useState<string>("2026-06-22");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>("2:00 PM");

  const datesList = [
    { label: "Mon, Jun 22", value: "2026-06-22" },
    { label: "Tue, Jun 23", value: "2026-06-23" },
    { label: "Wed, Jun 24", value: "2026-06-24" },
    { label: "Thu, Jun 25", value: "2026-06-25" },
    { label: "Fri, Jun 26", value: "2026-06-26" }
  ];

  const timeSlots = ["10:00 AM", "11:00 AM", "2:00 PM", "4:00 PM"];

  // Inquiry Form controller hook
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<InquiryFormValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      name: "",
      email: "",
      title: "",
      requirements: "",
      company: ""
    }
  });

  const onInquirySubmit = async (data: InquiryFormValues) => {
    setIsInquiryLoading(true);
    setShowSpinner(false);

    // Show spinner only if submit takes > 400ms
    const spinnerTimer = setTimeout(() => {
      setShowSpinner(true);
    }, 400);

    // Simulate network latency of 800ms (so spinner appears)
    await new Promise((resolve) => setTimeout(resolve, 800));

    clearTimeout(spinnerTimer);

    try {
      await fetch("/api/proposals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientId: "da27f8dc-cc1e-450f-bc16-2ff8816bca94", // Placeholder valid UUID
          title: data.title,
          description: `Contact Inquiry Name: ${data.name}, Email: ${data.email}. Requirements: ${data.requirements}`,
          budget: budgetRange,
          timeline: timelineScope
        })
      });
    } catch (err) {
      console.error("Error submitting inquiry proposal:", err);
    }

    setIsInquirySubmitted(true);
    setIsInquiryLoading(false);
    setShowSpinner(false);
    reset();
  };

  const handleBookingSubmit = async () => {
    const bookingDateLabel = datesList.find((d) => d.value === selectedDate)?.label || selectedDate;
    await bookConsultation({
      clientName: "Arjun Mehta",
      clientEmail: "arjun@acme.com",
      date: selectedDate,
      timeSlot: selectedTimeSlot,
      notes: `Consultation booked from contact page scheduler. Selected slot: ${bookingDateLabel} at ${selectedTimeSlot}.`
    });
    setIsBookingSubmitted(true);
  };

  return (
    <div className="relative bg-ink text-body-dev py-20 px-6 overflow-hidden flex flex-col items-center">
      <div className="max-w-[1280px] w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Side: Contact Information */}
        <div className="lg:col-span-4 flex flex-col gap-8">
          <div>
            <span className="font-mono text-[12px] font-bold tracking-[0.2em] text-accent-dev uppercase block mb-3">
              // CONTACT US
            </span>
            <h1 className="font-display text-[36px] sm:text-[40px] font-bold text-primary-dev leading-tight mb-4">
              Let's scope your project
            </h1>
            <p className="font-sans text-[15px] leading-[24px] text-body-dev">
              Tell us about your technical requirements, or schedule a free 30-minute scoping call directly.
            </p>
          </div>

          <div className="flex flex-col gap-4 font-sans text-[14px]">
            <div className="flex items-center gap-3 border border-border-dev bg-surface/30 p-4 rounded-[6px]">
              <Mail size={18} className="text-accent-dev" />
              <div>
                <div className="font-bold text-primary-dev">Engineering Office</div>
                <div className="text-muted-dev">hello@devcraft.com</div>
              </div>
            </div>
            <div className="flex items-center gap-3 border border-border-dev bg-surface/30 p-4 rounded-[6px]">
              <Phone size={18} className="text-accent-dev" />
              <div>
                <div className="font-bold text-primary-dev">Direct Line</div>
                <div className="text-muted-dev">+91 98765 43210</div>
              </div>
            </div>
            <div className="flex items-center gap-3 border border-border-dev bg-surface/30 p-4 rounded-[6px]">
              <MapPin size={18} className="text-accent-dev" />
              <div>
                <div className="font-bold text-primary-dev">Headquarters</div>
                <div className="text-muted-dev">Tech Hub, Bangalore, India</div>
              </div>
            </div>
          </div>

          <div className="border border-border-dev/60 bg-surface/30 rounded-[8px] p-6 text-[13px] font-mono text-muted-dev leading-relaxed">
            <span className="text-accent-dev block mb-2">// EXPECTED METRIC TARGET</span>
            We respond to written inquiries in under 4 business hours. Proposals are generated in 2 business days.
          </div>
        </div>

        {/* Center/Right Columns split: Forms vs Bookings */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          
          {/* Inquiry Form */}
          <div className="border border-border-dev bg-surface rounded-[8px] p-6 sm:p-8 shadow-2xl">
            <h2 className="font-display text-[22px] font-bold text-primary-dev mb-6 pb-3 border-b border-border-dev/60">
              Submit Inquiries
            </h2>

            {isInquirySubmitted ? (
              <div className="text-center py-10 flex flex-col items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-signal/20 text-signal flex items-center justify-center">
                  <Check size={24} />
                </div>
                <h3 className="font-display font-bold text-[18px] text-primary-dev">Inquiry Submitted</h3>
                <p className="font-sans text-[14px] text-body-dev">
                  Thank you. An engineering coordinator has been notified and will review your files shortly.
                </p>
                <Button size="sm" variant="secondary" onClick={() => setIsInquirySubmitted(false)} className="mt-4">
                  Send another inquiry
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onInquirySubmit)} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-medium tracking-[0.15em] text-muted-dev uppercase select-none">
                    Service type
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { val: "web", label: "Web App" },
                      { val: "mobile", label: "Mobile" },
                      { val: "ai", label: "AI Agent" },
                      { val: "rag", label: "RAG Sol." }
                    ].map((svc) => (
                      <button
                        key={svc.val}
                        type="button"
                        onClick={() => setServiceType(svc.val as any)}
                        className={`py-2 px-3 border rounded-[6px] text-[13px] font-semibold form-pill-motion ${
                          serviceType === svc.val
                            ? "bg-accent-dim border-accent-dev text-primary-dev"
                            : "border-border-dev bg-ink/30 text-body-dev hover:text-primary-dev"
                        }`}
                      >
                        {svc.label}
                      </button>
                    ))}
                  </div>
                </div>

                <Input label="Your Name" error={errors.name?.message} {...register("name")} placeholder="Arjun Mehta" />
                
                <Input label="Your Email" error={errors.email?.message} {...register("email")} placeholder="arjun@acme.com" />

                <Input label="Company Name (Optional)" {...register("company")} placeholder="Acme SaaS Solutions" />

                <Input label="Project Title" error={errors.title?.message} {...register("title")} placeholder="Acme Support Chatbot" />

                <Input
                  label="Technical Requirements"
                  multiline
                  error={errors.requirements?.message}
                  {...register("requirements")}
                  placeholder="Describe database constraints, integrations, or models to use..."
                />

                {/* Budget selector pills */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-medium tracking-[0.15em] text-muted-dev uppercase select-none">
                    Budget range
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {["< ₹2L", "₹2L–5L", "₹5L–15L", "₹15L+"].map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setBudgetRange(b)}
                        className={`py-2 px-2 border rounded-[6px] text-[12px] font-semibold form-pill-motion ${
                          budgetRange === b
                            ? "bg-accent-dim border-accent-dev text-primary-dev"
                            : "border-border-dev bg-ink/30 text-body-dev hover:text-primary-dev"
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Timeline selector pills */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-medium tracking-[0.15em] text-muted-dev uppercase select-none">
                    Timeline scope
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {["< 1 month", "1–3 months", "3–6 months", "6+ months"].map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTimelineScope(t)}
                        className={`py-2 px-2 border rounded-[6px] text-[12px] font-semibold form-pill-motion ${
                          timelineScope === t
                            ? "bg-accent-dim border-accent-dev text-primary-dev"
                            : "border-border-dev bg-ink/30 text-body-dev hover:text-primary-dev"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  className="mt-4 py-3 send-btn-motion"
                  fullWidth
                  disabled={isInquiryLoading}
                >
                  {isInquiryLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      Submit Inquiry{" "}
                      {showSpinner ? (
                        <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-accent-dev border-t-transparent shrink-0" />
                      ) : (
                        <span className="shrink-0">&rarr;</span>
                      )}
                    </span>
                  ) : (
                    <span>Submit Inquiry &rarr;</span>
                  )}
                </Button>
              </form>
            )}
          </div>

          {/* Booking Consultation Widget */}
          <div className="border border-border-dev bg-surface rounded-[8px] p-6 sm:p-8 shadow-2xl">
            <h2 className="font-display text-[22px] font-bold text-primary-dev mb-6 pb-3 border-b border-border-dev/60">
              Book a Call
            </h2>

            {isBookingSubmitted ? (
              <div className="text-center py-10 flex flex-col items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-signal/20 text-signal flex items-center justify-center">
                  <Check size={24} />
                </div>
                <h3 className="font-display font-bold text-[18px] text-primary-dev">Booking Confirmed</h3>
                <p className="font-sans text-[14px] text-body-dev">
                  Your scoping consultation is scheduled. An invitation with a video meeting link has been sent to your email.
                </p>
                <Button size="sm" variant="secondary" onClick={() => setIsBookingSubmitted(false)} className="mt-4">
                  Schedule another call
                </Button>
              </div>
            ) : (
              <div className="flex flex-col gap-6">
                <p className="font-sans text-[13.5px] leading-relaxed text-body-dev">
                  Select a date and time slot to book a 30-minute technical session. No sales pitch, just code scoping.
                </p>

                {/* Calendar Selector */}
                <div className="flex flex-col gap-2">
                  <span className="text-[12px] font-medium tracking-[0.15em] text-muted-dev uppercase inline-flex items-center gap-1.5 select-none">
                    <CalendarIcon size={14} /> Selected Date
                  </span>
                  <div className="flex flex-col gap-1.5">
                    {datesList.map((dt) => (
                      <button
                        key={dt.value}
                        onClick={() => setSelectedDate(dt.value)}
                        className={`w-full text-left py-2.5 px-4 border rounded-[6px] text-[13px] font-semibold form-pill-motion flex justify-between items-center ${
                          selectedDate === dt.value
                            ? "bg-accent-dim border-accent-dev text-primary-dev font-bold"
                            : "border-border-dev bg-ink/30 text-body-dev hover:text-primary-dev"
                        }`}
                      >
                        <span>{dt.label}</span>
                        {selectedDate === dt.value && <span className="h-2 w-2 rounded-full bg-accent-dev" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time Slots Selector */}
                <div className="flex flex-col gap-2">
                  <span className="text-[12px] font-medium tracking-[0.15em] text-muted-dev uppercase inline-flex items-center gap-1.5 select-none">
                    <Clock size={14} /> Available Slots (IST)
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {timeSlots.map((ts) => (
                      <button
                        key={ts}
                        onClick={() => setSelectedTimeSlot(ts)}
                        className={`py-2 px-2 border rounded-[6px] text-[12px] font-semibold form-pill-motion ${
                          selectedTimeSlot === ts
                            ? "bg-accent-dim border-accent-dev text-primary-dev font-bold"
                            : "border-border-dev bg-ink/30 text-body-dev hover:text-primary-dev"
                        }`}
                      >
                        {ts}
                      </button>
                    ))}
                  </div>
                </div>

                <Button onClick={handleBookingSubmit} variant="primary" className="mt-4 py-3 send-btn-motion" fullWidth>
                  Confirm booking &rarr;
                </Button>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
