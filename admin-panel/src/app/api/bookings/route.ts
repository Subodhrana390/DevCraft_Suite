import { NextResponse } from "next/server";
import { supabase } from "../../../lib/supabase";

export async function GET(request: Request) {
  try {
    const { data: bookings, error } = await supabase
      .from("bookings")
      .select("*")
      .order("date", { ascending: true });

    if (error) throw error;

    const formattedBookings = (bookings || []).map((b: any) => ({
      id: b.id,
      clientName: b.client_name,
      clientEmail: b.client_email,
      date: b.date,
      timeSlot: b.time_slot,
      notes: b.notes || "",
      status: b.status,
      createdAt: b.created_at
    }));

    return NextResponse.json(formattedBookings);
  } catch (error: any) {
    console.error("Error fetching bookings in admin panel:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { clientName, clientEmail, date, timeSlot, notes } = body;

    if (!clientName || !clientEmail || !date || !timeSlot) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const { data: newBooking, error } = await supabase
      .from("bookings")
      .insert({
        client_name: clientName,
        client_email: clientEmail,
        date,
        time_slot: timeSlot,
        notes,
        status: "scheduled"
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json(newBooking);
  } catch (error: any) {
    console.error("Error creating booking in admin panel:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const { data: updatedBooking, error } = await supabase
      .from("bookings")
      .update({ status })
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json(updatedBooking);
  } catch (error: any) {
    console.error("Error updating booking in admin panel:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
