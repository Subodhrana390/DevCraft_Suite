import { NextResponse } from "next/server";
import { supabase } from "../../../lib/supabase";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const conversationId = searchParams.get("conversationId");

  if (!conversationId) {
    return NextResponse.json({ error: "Missing conversationId" }, { status: 400 });
  }

  try {
    const { data: messages, error } = await supabase
      .from("messages")
      .select("*")
      .eq("conversation_id", conversationId)
      .order("timestamp", { ascending: true });

    if (error) throw error;

    // Map database snake_case keys to frontend camelCase
    const formattedMessages = (messages || []).map((msg: any) => ({
      id: msg.id,
      conversationId: msg.conversation_id,
      senderId: msg.sender_id,
      senderName: msg.sender_name,
      senderRole: msg.sender_role,
      content: msg.content,
      attachment: msg.attachment || undefined,
      timestamp: msg.timestamp
    }));

    return NextResponse.json(formattedMessages);
  } catch (error: any) {
    console.error("Error fetching messages:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { conversationId, senderId, senderName, senderRole, content, attachment } = body;

    if (!conversationId || !senderId || !content) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const { data, error } = await supabase
      .from("messages")
      .insert({
        conversation_id: conversationId,
        sender_id: senderId,
        sender_name: senderName || "Anonymous",
        sender_role: senderRole || "client",
        content,
        attachment
      })
      .select()
      .single();

    if (error) throw error;

    const formattedMessage = {
      id: data.id,
      conversationId: data.conversation_id,
      senderId: data.sender_id,
      senderName: data.sender_name,
      senderRole: data.sender_role,
      content: data.content,
      attachment: data.attachment || undefined,
      timestamp: data.timestamp
    };

    return NextResponse.json(formattedMessage);
  } catch (error: any) {
    console.error("Error sending message:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
