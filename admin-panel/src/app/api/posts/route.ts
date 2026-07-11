import { NextResponse } from "next/server";
import { supabase } from "../../../lib/supabase";

export async function GET(request: Request) {
  try {
    const { data: posts, error } = await supabase
      .from("posts")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;

    const formattedPosts = (posts || []).map((p: any) => ({
      id: p.id,
      title: p.title,
      slug: p.slug,
      summary: p.summary,
      content: p.content,
      category: p.category,
      author: p.author,
      readTime: p.read_time,
      coverImage: p.cover_image,
      createdAt: p.created_at
    }));

    return NextResponse.json(formattedPosts);
  } catch (error: any) {
    console.error("Error fetching posts in admin panel:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, slug, summary, content, category, author, readTime, coverImage } = body;

    if (!title || !slug || !content) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const { data: newPost, error } = await supabase
      .from("posts")
      .insert({
        title,
        slug,
        summary,
        content,
        category,
        author,
        read_time: readTime,
        cover_image: coverImage || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80"
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json(newPost);
  } catch (error: any) {
    console.error("Error creating post in admin panel:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json({ error: "Missing post id" }, { status: 400 });
  }

  try {
    const { error } = await supabase.from("posts").delete().eq("id", id);
    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Error deleting post in admin panel:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
