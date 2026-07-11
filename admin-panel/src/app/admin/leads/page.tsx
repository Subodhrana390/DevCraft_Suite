"use client";

import React from "react";
import Link from "next/link";
import { Users, Calendar, Tag, FilePlus, Check } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "../../../store/authStore";
import Button from "../../../components/ui/Button";
import Loader from "../../../components/ui/Loader";
import { Proposal, ConsultationBooking } from "../../../types";

export default function AdminLeadsPage() {
  const { user } = useAuthStore();
  const queryClient = useQueryClient();

  // Fetch proposals (leads)
  const { data: proposals = [], isLoading: proposalsLoading } = useQuery<Proposal[]>({
    queryKey: ["proposals"],
    queryFn: async () => {
      const res = await fetch("/api/proposals");
      if (!res.ok) throw new Error("Failed to fetch proposals");
      return res.json();
    },
    enabled: !!user
  });

  // Fetch bookings
  const { data: bookings = [], isLoading: bookingsLoading } = useQuery<ConsultationBooking[]>({
    queryKey: ["bookings"],
    queryFn: async () => {
      const res = await fetch("/api/bookings");
      if (!res.ok) throw new Error("Failed to fetch bookings");
      return res.json();
    },
    enabled: !!user
  });

  // Mutation to update inquiry status (reviewed/scoped)
  const reviewInquiryMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch("/api/proposals", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: "reviewed" })
      });
      if (!res.ok) throw new Error("Failed to update status");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["proposals"] });
    }
  });

  // Mutation to cancel a consultation booking
  const cancelBookingMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch("/api/bookings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: "cancelled" })
      });
      if (!res.ok) throw new Error("Failed to cancel booking");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
    }
  });

  // Requests are proposals that have a status of pending or reviewed
  const requests = proposals.filter((p) => p.status === "pending" || p.status === "reviewed");

  const isLoading = proposalsLoading || bookingsLoading;
  const isPending = reviewInquiryMutation.isPending || cancelBookingMutation.isPending;

  return (
    <div className="flex flex-col gap-8 font-sans">
      
      {/* Header */}
      <div>
        <h2 className="font-display text-[26px] font-bold text-primary-dev mb-1">
          Leads & Bookings
        </h2>
        <p className="text-[14px] text-body-dev">
          Review incoming client inquiries and track scheduled video consultations.
        </p>
      </div>

      {isLoading && requests.length === 0 ? (
        <Loader className="py-20" />
      ) : (
        /* Grid: Leads on Left (Col 8), Calendar Bookings on Right (Col 4) */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Project Inquiries list (Col 8) */}
          <div className="lg:col-span-8 border border-border-dev bg-surface rounded-[8px] p-6 flex flex-col gap-6 shadow-sm">
            <div className="flex items-center gap-2 pb-3 border-b border-border-dev/60">
              <Users size={18} className="text-accent-dev" />
              <h3 className="font-display text-[18px] font-bold text-primary-dev">
                Inquiry Pipeline
              </h3>
            </div>

            {requests.length > 0 ? (
              <div className="flex flex-col gap-6">
                {requests.map((req) => {
                  const isPendingInquiry = req.status === "pending";
                  return (
                    <div key={req.id} className="border border-border-dev bg-ink/20 rounded-[8px] p-5 flex flex-col gap-4">
                      <div className="flex justify-between items-start flex-wrap gap-2">
                        <div>
                          <h4 className="font-display font-bold text-[16.5px] text-primary-dev leading-snug">
                            {req.title}
                          </h4>
                          <span className="text-[12px] text-muted-dev font-sans block mt-1">
                            Client ID Reference: {req.clientId}
                          </span>
                        </div>
                        
                        <span
                          className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded-[4px] border ${
                            isPendingInquiry
                              ? "bg-warning-dev/10 border-warning-dev/30 text-warning-dev"
                              : "bg-signal/10 border-signal/30 text-signal"
                          }`}
                        >
                          {req.status.toUpperCase()}
                        </span>
                      </div>

                      <p className="text-[13.5px] text-body-dev/95 bg-surface/40 p-3 rounded border border-border-dev/40 italic">
                        &ldquo;{req.description || "No description provided."}&rdquo;
                      </p>

                      <div className="flex flex-wrap gap-4 items-center text-[12px] text-muted-dev font-mono">
                        <span className="flex items-center gap-1">
                          <Tag size={12} /> Service: {(req.techStack?.[0] || "web").toUpperCase()}
                        </span>
                        <span>Budget: {req.estimatedCost || "TBD"}</span>
                        <span>Timeline: {req.estimatedDuration || "TBD"}</span>
                      </div>

                      <div className="flex gap-2 justify-end border-t border-border-dev/40 pt-4 mt-1">
                        {isPendingInquiry && (
                          <Button
                            size="sm"
                            variant="secondary"
                            disabled={isPending}
                            onClick={() => reviewInquiryMutation.mutate(req.id)}
                          >
                            Mark Reviewed
                          </Button>
                        )}
                        
                        <Link href={`/admin/proposals?reqId=${req.id}`}>
                          <Button size="sm" variant="primary" className="inline-flex items-center gap-1" disabled={isPending}>
                            <FilePlus size={13} /> Draft Proposal
                          </Button>
                        </Link>
                      </div>

                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12 text-muted-dev text-[14px]">
                Pipeline empty.
              </div>
            )}
          </div>

          {/* Consultation Bookings (Col 4) */}
          <div className="lg:col-span-4 border border-border-dev bg-surface rounded-[8px] p-6 flex flex-col gap-6 shadow-sm">
            <div className="flex items-center gap-2 pb-3 border-b border-border-dev/60">
              <Calendar size={18} className="text-accent-dev" />
              <h3 className="font-display text-[18px] font-bold text-primary-dev">
                Scoping Calls
              </h3>
            </div>

            {bookings.length > 0 ? (
              <div className="flex flex-col gap-4">
                {bookings.map((booking) => {
                  const isScheduled = booking.status === "scheduled";
                  return (
                    <div key={booking.id} className="border border-border-dev bg-ink/20 rounded-[8px] p-4 flex flex-col gap-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-display font-bold text-[14px] text-primary-dev">
                            {booking.clientName}
                          </h4>
                          <span className="text-[11px] text-muted-dev block mt-0.5">{booking.clientEmail}</span>
                        </div>
                        <span className="font-mono text-[9px] px-1.5 py-0.5 rounded border border-signal bg-signal/10 text-signal uppercase tracking-wider font-bold">
                          {booking.status}
                        </span>
                      </div>

                      <div className="flex flex-col gap-1 text-[12px] text-primary-dev/95 font-mono">
                        <span className="font-semibold text-accent-dev">Date: {booking.date}</span>
                        <span className="font-semibold">Time: {booking.timeSlot}</span>
                      </div>
                      {booking.notes && (
                        <p className="text-[12px] text-muted-dev italic leading-normal border-t border-border-dev/40 pt-2 mt-1">
                          {booking.notes}
                        </p>
                      )}

                      {isScheduled && (
                        <div className="flex justify-end mt-2 pt-2 border-t border-border-dev/40">
                          <button
                            onClick={() => cancelBookingMutation.mutate(booking.id)}
                            className="text-[11px] text-warning-dev hover:underline"
                            disabled={isPending}
                          >
                            Cancel Session
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12 text-muted-dev text-[13px]">
                No consultation dates scheduled.
              </div>
            )}
          </div>

        </div>
      )}

    </div>
  );
}
