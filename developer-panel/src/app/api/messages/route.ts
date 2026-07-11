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
      .order("created_at", { ascending: true });

    if (error) throw error;

    const formattedMessages = (messages || []).map((msg: any) => ({
      id: msg.id,
      conversationId: msg.conversation_id,
      senderId: msg.sender_id,
      senderName: msg.sender_name,
      senderRole: msg.sender_role,
      content: msg.content,
      timestamp: msg.timestamp || msg.created_at,
      attachment: msg.attachment || undefined
    }));

    return NextResponse.json(formattedMessages);
  } catch (error: any) {
    console.error("Error fetching messages in developer panel:", error);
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

    const { data: newMsg, error } = await supabase
      .from("messages")
      .insert({
        conversation_id: conversationId,
        sender_id: senderId,
        sender_name: senderName,
        sender_role: senderRole,
        content,
        timestamp: new Date().toISOString(),
        attachment: attachment || null
      })
      .select()
      .single();

    if (error) throw error;

    const formattedMsg = {
      id: newMsg.id,
      conversationId: newMsg.conversation_id,
      senderId: newMsg.sender_id,
      senderName: newMsg.sender_name,
      senderRole: newMsg.sender_role,
      content: newMsg.content,
      timestamp: newMsg.timestamp,
      attachment: newMsg.attachment || undefined
    };

    return NextResponse.json(formattedMsg);
  } catch (error: any) {
    console.error("Error sending message in developer panel:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
