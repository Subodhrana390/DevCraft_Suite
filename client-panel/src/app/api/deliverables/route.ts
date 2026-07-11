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
      fileSize: d.file_size || undefined,
      uploadedBy: d.uploaded_by,
      uploadedAt: d.uploaded_at,
      version: d.version,
      approved: d.approved
    }));

    return NextResponse.json(formattedDeliverables);
  } catch (error: any) {
    console.error("Error fetching deliverables:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { projectId, title, fileUrl, fileSize, uploadedBy, version } = body;

    if (!projectId || !title || !fileUrl || !uploadedBy) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const { data, error } = await supabase
      .from("deliverables")
      .insert({
        project_id: projectId,
        title,
        file_url: fileUrl,
        file_size: fileSize || "N/A",
        uploaded_by: uploadedBy,
        version: version || "v1.0",
        approved: false
      })
      .select()
      .single();

    if (error) throw error;

    const formattedDeliverable = {
      id: data.id,
      projectId: data.project_id,
      title: data.title,
      fileUrl: data.file_url,
      fileSize: data.file_size,
      uploadedBy: data.uploaded_by,
      uploadedAt: data.uploaded_at,
      version: data.version,
      approved: data.approved
    };

    return NextResponse.json(formattedDeliverable);
  } catch (error: any) {
    console.error("Error creating deliverable:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { id, approved } = body;

    if (!id) {
      return NextResponse.json({ error: "Missing id" }, { status: 400 });
    }

    const { data, error } = await supabase
      .from("deliverables")
      .update({ approved })
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;

    const formattedDeliverable = {
      id: data.id,
      projectId: data.project_id,
      title: data.title,
      fileUrl: data.file_url,
      fileSize: data.file_size,
      uploadedBy: data.uploaded_by,
      uploadedAt: data.uploaded_at,
      version: data.version,
      approved: data.approved
    };

    return NextResponse.json(formattedDeliverable);
  } catch (error: any) {
    console.error("Error updating deliverable:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
