import { NextResponse } from "next/server";
import { supabase } from "../../../lib/supabase";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const developerName = searchParams.get("developerName");

  try {
    let query = supabase
      .from("projects")
      .select(`
        *,
        milestones:project_milestones(*)
      `);

    if (developerName) {
      // Query projects where assigned_developers contains the developerName
      query = query.contains("assigned_developers", [developerName]);
    }

    const { data: projects, error } = await query.order("created_at", { ascending: false });

    if (error) throw error;

    // Map database snake_case keys to frontend camelCase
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
          status: m.status, // "done" | "active" | "upcoming"
          progress: m.progress || 0,
          dueDate: m.due_date || undefined
        }))
    }));

    return NextResponse.json(formattedProjects);
  } catch (error: any) {
    console.error("Error fetching projects in developer panel:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { projectId, milestoneId, progress, status } = body;

    if (!projectId || !milestoneId) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Update milestone
    const { error: mError } = await supabase
      .from("project_milestones")
      .update({ progress, status })
      .eq("id", milestoneId);

    if (mError) throw mError;

    // Recompute project progress
    const { data: milestones, error: msError } = await supabase
      .from("project_milestones")
      .select("progress")
      .eq("project_id", projectId);

    if (msError) throw msError;

    const totalProgress = (milestones || []).reduce((acc: number, m: any) => acc + m.progress, 0);
    const avgProgress = milestones.length > 0 ? Math.round(totalProgress / milestones.length) : 0;

    let projectStatus = "active";
    if (avgProgress === 100) {
      projectStatus = "completed";
    }

    const { data: updatedProject, error: projError } = await supabase
      .from("projects")
      .update({
        progress: avgProgress,
        status: projectStatus,
        latest_update: `Milestone status updated to: ${status} (${progress}%).`
      })
      .eq("id", projectId)
      .select()
      .single();

    if (projError) throw projError;

    return NextResponse.json(updatedProject);
  } catch (error: any) {
    console.error("Error updating milestone in developer panel:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
