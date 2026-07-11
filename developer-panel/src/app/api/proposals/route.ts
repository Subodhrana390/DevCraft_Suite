import { NextResponse } from "next/server";
import { supabase } from "../../../lib/supabase";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const clientId = searchParams.get("clientId");

  try {
    let query = supabase.from("proposals").select("*");

    if (clientId) {
      query = query.eq("client_id", clientId);
    }

    const { data: proposals, error } = await query.order("created_at", { ascending: false });

    if (error) throw error;

    const formattedProposals = (proposals || []).map((p: any) => ({
      id: p.id,
      requestId: p.request_id || "req-none",
      clientId: p.client_id,
      title: p.title,
      description: p.description || "",
      estimatedCost: p.estimated_cost || "TBD",
      estimatedDuration: p.estimated_duration || "TBD",
      scope: p.scope || [],
      techStack: p.tech_stack || [],
      status: p.status, // "pending" | "approved" | "rejected"
      createdAt: p.created_at
    }));

    return NextResponse.json(formattedProposals);
  } catch (error: any) {
    console.error("Error fetching proposals in developer panel:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { requestId, clientId, title, description, estimatedCost, estimatedDuration, scope, techStack } = body;

    if (!clientId || !title) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const { data: newProposal, error } = await supabase
      .from("proposals")
      .insert({
        request_id: requestId || null,
        client_id: clientId,
        title,
        description,
        estimated_cost: estimatedCost,
        estimated_duration: estimatedDuration,
        scope: scope || [],
        tech_stack: techStack || [],
        status: "pending"
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json(newProposal);
  } catch (error: any) {
    console.error("Error creating proposal in developer panel:", error);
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

    // Perform transaction: Update proposal and if approved, create project + default milestones
    if (status === "approved") {
      // 1. Fetch proposal details
      const { data: proposal, error: fetchErr } = await supabase
        .from("proposals")
        .select("*")
        .eq("id", id)
        .single();

      if (fetchErr || !proposal) throw new Error("Proposal not found");

      // 2. Update proposal status
      const { error: patchErr } = await supabase
        .from("proposals")
        .update({ status: "approved" })
        .eq("id", id);

      if (patchErr) throw patchErr;

      // 3. Create project
      const { data: project, error: projErr } = await supabase
        .from("projects")
        .insert({
          client_id: proposal.client_id,
          proposal_id: proposal.id,
          title: proposal.title,
          service_type: "web", // Default service type
          status: "active",
          progress: 0,
          start_date: new Date().toISOString().split("T")[0],
          est_delivery_date: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString().split("T")[0], // +60 days
          assigned_developers: ["Ramesh Kumar"], // Default developer assigned
          latest_update: "Project initiated from approved proposal."
        })
        .select()
        .single();

      if (projErr || !project) throw projErr;

      // 4. Create milestones based on proposal scope
      const defaultScope = proposal.scope && proposal.scope.length > 0
        ? proposal.scope
        : ["Milestone 1: Planning & Setup", "Milestone 2: Beta Launch", "Milestone 3: Final Handoff"];

      const milestoneInserts = defaultScope.map((stepName: string, index: number) => ({
        project_id: project.id,
        title: stepName.includes(": ") ? stepName.split(": ")[1] : stepName,
        status: index === 0 ? "active" : "upcoming",
        progress: 0,
        position: index,
        due_date: new Date(Date.now() + (index + 1) * 20 * 24 * 60 * 60 * 1000).toISOString().split("T")[0] // +20, +40, +60 days
      }));

      const { error: msErr } = await supabase
        .from("project_milestones")
        .insert(milestoneInserts);

      if (msErr) throw msErr;

      return NextResponse.json({ success: true, project });
    } else {
      // Just update status (e.g. reject)
      const { data, error } = await supabase
        .from("proposals")
        .update({ status })
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      return NextResponse.json(data);
    }
  } catch (error: any) {
    console.error("Error updating proposal in developer panel:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
