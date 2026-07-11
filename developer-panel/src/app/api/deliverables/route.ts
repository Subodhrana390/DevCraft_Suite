import { NextResponse } from "next/server";
import { supabase } from "../../../lib/supabase";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const projectId = searchParams.get("projectId");

  if (!projectId) {
    return NextResponse.json({ error: "Missing projectId" }, { status: 400 });
  }

  try {
    const { data: deliverables, error } = await supabase
      .from("deliverables")
      .select("*")
      .eq("project_id", projectId)
      .order("created_at", { ascending: false });

    if (error) throw error;

    const formattedDeliverables = (deliverables || []).map((d: any) => ({
      id: d.id,
      projectId: d.project_id,
      title: d.title,
      fileUrl: d.file_url,
      fileSize: d.file_size || "Unknown Size",
      uploadedBy: d.uploaded_by || "Developer",
      uploadedAt: d.uploaded_at || d.created_at?.split("T")[0],
      version: d.version || "v1.0",
      approved: d.approved
    }));

    return NextResponse.json(formattedDeliverables);
  } catch (error: any) {
    console.error("Error fetching deliverables in developer panel:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { projectId, title, fileUrl, fileSize, uploadedBy } = body;

    if (!projectId || !title) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const versionNum = `v1.${Math.floor(Math.random() * 10)}`;

    const { data: newDel, error } = await supabase
      .from("deliverables")
      .insert({
        project_id: projectId,
        title,
        file_url: fileUrl || "#",
        file_size: fileSize || "4.8 MB",
        uploaded_by: uploadedBy || "Developer",
        uploaded_at: new Date().toISOString().split("T")[0],
        version: versionNum,
        approved: false
      })
      .select()
      .single();

    if (error) throw error;

    const formattedDel = {
      id: newDel.id,
      projectId: newDel.project_id,
      title: newDel.title,
      fileUrl: newDel.file_url,
      fileSize: newDel.file_size,
      uploadedBy: newDel.uploaded_by,
      uploadedAt: newDel.uploaded_at,
      version: newDel.version,
      approved: newDel.approved
    };

    return NextResponse.json(formattedDel);
  } catch (error: any) {
    console.error("Error creating deliverable in developer panel:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { id, approved } = body;

    if (!id) {
      return NextResponse.json({ error: "Missing deliverable id" }, { status: 400 });
    }

    const { data: updatedDel, error } = await supabase
      .from("deliverables")
      .update({ approved: !!approved })
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;

    const formattedDel = {
      id: updatedDel.id,
      projectId: updatedDel.project_id,
      title: updatedDel.title,
      fileUrl: updatedDel.file_url,
      fileSize: updatedDel.file_size,
      uploadedBy: updatedDel.uploaded_by,
      uploadedAt: updatedDel.uploaded_at,
      version: updatedDel.version,
      approved: updatedDel.approved
    };

    return NextResponse.json(formattedDel);
  } catch (error: any) {
    console.error("Error updating deliverable in developer panel:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
