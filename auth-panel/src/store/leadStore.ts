import { create } from "zustand";

export interface ConsultationBooking {
  id: string;
  clientName: string;
  clientEmail: string;
  date: string;
  timeSlot: string;
  notes?: string;
  status: "scheduled" | "completed" | "cancelled";
  createdAt: string;
}

interface LeadState {
  bookings: ConsultationBooking[];
  bookConsultation: (booking: Omit<ConsultationBooking, "id" | "status" | "createdAt">) => Promise<boolean>;
  cancelBooking: (id: string) => void;
}

export const useLeadStore = create<LeadState>((set) => ({
  bookings: [
    {
      id: "b-1",
      clientName: "Arjun Mehta",
      clientEmail: "arjun@acme.com",
      date: "2026-06-22",
      timeSlot: "2:00 PM",
      notes: "Scoping meeting for Acme Support Agent",
      status: "scheduled",
      createdAt: "2026-06-18T10:00:00Z"
    }
  ],

  bookConsultation: async (booking) => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    const newBooking: ConsultationBooking = {
      ...booking,
      id: `b-${Math.floor(Math.random() * 10000)}`,
      status: "scheduled",
      createdAt: new Date().toISOString()
    };
    set((state) => ({
      bookings: [newBooking, ...state.bookings]
    }));
    return true;
  },

  cancelBooking: (id) => {
    set((state) => ({
      bookings: state.bookings.map((b) =>
        b.id === id ? { ...b, status: "cancelled" as const } : b
      )
    }));
  }
}));
