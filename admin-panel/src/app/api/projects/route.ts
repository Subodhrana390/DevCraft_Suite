import { NextResponse } from "next/server";
import { supabase } from "../../../lib/supabase";

export async function GET(request: Request) {
  try {
    const { data: projects, error } = await supabase
      .from("projects")
      .select(`
        *,
        milestones:project_milestones(*)
      `)
      .order("created_at", { ascending: false });

    if (error) throw error;

    // Map database snake_case keys to camelCase
    const formattedProjects = (projects || []).map((proj: any) => ({
      id: proj.id,
      clientId: proj.client_id,
      proposalId: proj.proposal_id || "prop-none",
      title: proj.title,
      serviceType: proj.service_type || "web",
      status: proj.status,
      progress: proj.progress,
      startDate: proj.start_date,
      estDeliveryDate: proj.est_delivery_date,
      assignedDevelopers: proj.assigned_developers || [],
      latestUpdate: proj.latest_update || "",
      milestones: (proj.milestones || [])
        .sort((a: any, b: any) => (a.position || 0) - (b.position || 0))
        .map((m: any) => ({
          id: m.id,
          title: m.title,
          status: m.status,
          progress: m.progress || 0,
          dueDate: m.due_date || undefined
        }))
    }));

    return NextResponse.json(formattedProjects);
  } catch (error: any) {
    console.error("Error fetching projects in admin panel:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { projectId, assignedDevelopers } = body;

    if (!projectId || !assignedDevelopers) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const { data: updatedProject, error } = await supabase
      .from("projects")
      .update({
        assigned_developers: assignedDevelopers,
        latest_update: `Allocated developers updated to: ${assignedDevelopers.join(", ")}.`
      })
      .eq("id", projectId)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json(updatedProject);
  } catch (error: any) {
    console.error("Error updating developers in admin panel:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
