import { NextResponse } from "next/server";
import { supabase } from "../../../lib/supabase";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const clientId = searchParams.get("clientId");

  try {
    let query = supabase
      .from("invoices")
      .select(`
        *,
        project:projects(title)
      `);

    if (clientId) {
      query = query.eq("client_id", clientId);
    }

    const { data: invoices, error } = await query.order("created_at", { ascending: false });

    if (error) throw error;

    const formattedInvoices = (invoices || []).map((inv: any) => ({
      id: inv.id,
      projectId: inv.project_id,
      projectTitle: inv.project?.title || "DevCraft Project",
      amount: Number(inv.amount),
      currency: inv.currency || "INR",
      status: inv.status, // "paid" | "due" | "overdue"
      date: inv.date || inv.created_at?.split("T")[0],
      description: inv.description || "",
      dueDate: inv.due_date || undefined,
      transactionId: inv.transaction_id || undefined
    }));

    return NextResponse.json(formattedInvoices);
  } catch (error: any) {
    console.error("Error fetching invoices in developer panel:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { projectId, amount, description } = body;

    if (!projectId || !amount) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Fetch project details to grab client_id
    const { data: project, error: projErr } = await supabase
      .from("projects")
      .select("client_id")
      .eq("id", projectId)
      .single();

    if (projErr || !project) {
      throw new Error("Project not found");
    }

    const newInvoiceId = `inv_${Math.floor(Math.random() * 900000 + 100000)}`;

    const { data: newInvoice, error } = await supabase
      .from("invoices")
      .insert({
        id: newInvoiceId,
        project_id: projectId,
        client_id: project.client_id,
        amount: Number(amount),
        currency: "INR",
        status: "due",
        date: new Date().toISOString().split("T")[0],
        description,
        due_date: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString().split("T")[0] // +10 days
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json(newInvoice);
  } catch (error: any) {
    console.error("Error generating invoice in developer panel:", error);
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
      dueDate: data.due_date,
      transactionId: data.transaction_id
    };

    return NextResponse.json(formattedInvoice);
  } catch (error: any) {
    console.error("Error paying invoice in developer panel:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
