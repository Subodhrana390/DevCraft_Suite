import { NextResponse } from "next/server";
import { supabase } from "../../../lib/supabase";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const clientId = searchParams.get("clientId");

  if (!clientId) {
    return NextResponse.json({ error: "Missing clientId" }, { status: 400 });
  }

  try {
    const { data: invoices, error } = await supabase
      .from("invoices")
      .select(`
        *,
        project:projects(title)
      `)
      .eq("client_id", clientId)
      .order("created_at", { ascending: false });

    if (error) throw error;

    // Map database snake_case keys to frontend camelCase
    const formattedInvoices = (invoices || []).map((inv: any) => ({
      id: inv.id,
      projectId: inv.project_id,
      projectTitle: inv.project?.title || "DevCraft Project",
      amount: Number(inv.amount),
      currency: inv.currency || "INR",
      status: inv.status, // "paid" | "due" | "overdue"
      date: inv.date,
      description: inv.description,
      dueDate: inv.due_date || inv.date,
      transactionId: inv.transaction_id || undefined
    }));

    return NextResponse.json(formattedInvoices);
  } catch (error: any) {
    console.error("Error fetching invoices:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { id, paymentMethod } = body;

    if (!id) {
      return NextResponse.json({ error: "Missing invoice id" }, { status: 400 });
    }

    const txId = `tx_${paymentMethod || "stripe"}_${Math.floor(Math.random() * 1000000000)}`;

    const { data, error } = await supabase
      .from("invoices")
      .update({ 
        status: "paid",
        transaction_id: txId
      })
      .eq("id", id)
      .select(`
        *,
        project:projects(title)
      `)
      .single();

    if (error) throw error;

    const formattedInvoice = {
      id: data.id,
      projectId: data.project_id,
      projectTitle: data.project?.title || "DevCraft Project",
      amount: Number(data.amount),
      currency: data.currency || "INR",
      status: data.status,
      date: data.date,
      description: data.description,
      dueDate: data.due_date || data.date,
      transactionId: data.transaction_id
    };

    return NextResponse.json(formattedInvoice);
  } catch (error: any) {
    console.error("Error paying invoice:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
