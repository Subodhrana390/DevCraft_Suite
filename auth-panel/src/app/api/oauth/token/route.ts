import { NextResponse } from "next/server";
import { authStoreDb } from "../../../../lib/db";

export async function POST(request: Request) {
  try {
    let body;
    const contentType = request.headers.get("content-type") || "";
    if (contentType.includes("application/x-www-form-urlencoded")) {
      const formData = await request.formData();
      body = Object.fromEntries(formData);
    } else {
      body = await request.json();
    }

    const { code, redirect_uri } = body;

    if (!code || !redirect_uri) {
      return NextResponse.json({ error: "Missing code or redirect_uri" }, { status: 400 });
    }

    const token = authStoreDb.exchangeCodeForToken(code, redirect_uri);

    if (!token) {
      return NextResponse.json({ error: "Invalid or expired code" }, { status: 400 });
    }

    // Return the token as expected by OAuth 2.0 / NextAuth
    return NextResponse.json({
      access_token: token,
      token_type: "bearer",
      expires_in: 86400, // 24 hours
    });
  } catch (error) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
