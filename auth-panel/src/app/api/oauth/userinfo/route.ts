import { NextResponse } from "next/server";
import { authStoreDb } from "../../../../lib/db";

export async function GET(request: Request) {
  const authHeader = request.headers.get("authorization");
  console.log("[USERINFO] authHeader:", authHeader);
  if (!authHeader || !authHeader.toLowerCase().startsWith("bearer ")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Extract the token regardless of "Bearer " casing
  const token = authHeader.substring(7);
  console.log("[USERINFO] token:", token);
  
  const user = authStoreDb.getUserByToken(token);
  console.log("[USERINFO] user from db:", user);

  if (!user) {
    return NextResponse.json({ error: "Invalid token" }, { status: 401 });
  }

  // NextAuth expects these fields (id, name, email, image)
  return NextResponse.json({
    sub: user.id,
    name: user.name,
    email: user.email,
    role: user.role, // Custom field
    picture: user.avatar,
  });
}
