import { NextResponse } from "next/server";
import { supabase } from "../../../lib/supabase";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const clientId = searchParams.get("clientId");

  if (!clientId) {
    return NextResponse.json({ error: "Missing clientId" }, { status: 400 });
  }

  try {
    const { data: proposals, error } = await supabase
      .from("proposals")
      .select("*")
      .eq("client_id", clientId)
      .order("created_at", { ascending: false });

    if (error) throw error;

    // Map database snake_case keys to frontend camelCase
    const formattedProposals = (proposals || []).map((prop: any) => ({
      id: prop.id,
      clientId: prop.client_id,
      title: prop.title,
      description: prop.description,
      budget: prop.budget,
      timeline: prop.timeline,
      estimatedCost: prop.estimated_cost || "TBD",
      estimatedDuration: prop.estimated_duration || "TBD",
      scope: prop.scope || [],
      techStack: prop.tech_stack || [],
      status: prop.status,
      createdAt: prop.created_at
    }));

    return NextResponse.json(formattedProposals);
  } catch (error: any) {
    console.error("Error fetching proposals:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { clientId, title, description, budget, timeline } = body;

    if (!clientId || !title) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const { data, error } = await supabase
      .from("proposals")
      .insert({
        client_id: clientId,
        title,
        description,
        budget,
        timeline,
        status: "pending"
      })
      .select()
      .single();

    if (error) throw error;

    // Map database snake_case to frontend camelCase
    const formattedProposal = {
      id: data.id,
      clientId: data.client_id,
      title: data.title,
      description: data.description,
      budget: data.budget,
      timeline: data.timeline,
      estimatedCost: data.estimated_cost || "TBD",
      estimatedDuration: data.estimated_duration || "TBD",
      scope: data.scope || [],
      techStack: data.tech_stack || [],
      status: data.status,
      createdAt: data.created_at
    };

    return NextResponse.json(formattedProposal);
  } catch (error: any) {
    console.error("Error creating proposal:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json({ error: "Missing id or status" }, { status: 400 });
    }

    // 1. Update proposal status in DB
    const { data: proposal, error: propError } = await supabase
      .from("proposals")
      .update({ status })
      .eq("id", id)
      .select()
      .single();

    if (propError) throw propError;

    // 2. If approved, create corresponding project and milestones
    if (status === "approved" && proposal) {
      const today = new Date();
      const deliveryDate = new Date();
      deliveryDate.setDate(today.getDate() + 60);

      // Guess service type based on title or tech stack
      let serviceType = "web";
      const titleLower = proposal.title.toLowerCase();
      if (titleLower.includes("mobile") || titleLower.includes("app") || titleLower.includes("ios") || titleLower.includes("android")) {
        serviceType = "mobile";
      } else if (titleLower.includes("ai") || titleLower.includes("agent") || titleLower.includes("llm")) {
        serviceType = "ai";
      } else if (titleLower.includes("rag") || titleLower.includes("search") || titleLower.includes("semantic")) {
        serviceType = "rag";
      }

      // Create active project
      const { data: project, error: projError } = await supabase
        .from("projects")
        .insert({
          client_id: proposal.client_id,
          proposal_id: proposal.id,
          title: proposal.title,
          service_type: serviceType,
          status: "active",
          progress: 0,
          start_date: today.toISOString().split("T")[0],
          est_delivery_date: deliveryDate.toISOString().split("T")[0],
          assigned_developers: ["Ramesh Kumar"],
          latest_update: "Project initiated from approved proposal."
        })
        .select()
        .single();

      if (projError) throw projError;

      // Create milestones from proposal scope
      const scopeItems = proposal.scope || [];
      if (scopeItems.length > 0) {
        const milestonesToInsert = scopeItems.map((step: string, idx: number) => {
          const mDueDate = new Date();
          mDueDate.setDate(today.getDate() + (idx + 1) * 14); // estimate 2 weeks per milestone position

          return {
            project_id: project.id,
            title: step.split(": ")[1] || step,
            status: idx === 0 ? "active" : "upcoming",
            progress: 0,
            due_date: mDueDate.toISOString().split("T")[0],
            position: idx
          };
        });

        const { error: milesError } = await supabase
          .from("project_milestones")
          .insert(milestonesToInsert);

        if (milesError) throw milesError;
      }
    }

    // Map proposal response to camelCase
    const formattedProposal = {
      id: proposal.id,
      clientId: proposal.client_id,
      title: proposal.title,
      description: proposal.description,
      budget: proposal.budget,
      timeline: proposal.timeline,
      estimatedCost: proposal.estimated_cost || "TBD",
      estimatedDuration: proposal.estimated_duration || "TBD",
      scope: proposal.scope || [],
      techStack: proposal.tech_stack || [],
      status: proposal.status,
      createdAt: proposal.created_at
    };

    return NextResponse.json(formattedProposal);
  } catch (error: any) {
    console.error("Error updating proposal:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
