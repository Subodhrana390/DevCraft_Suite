import { NextResponse } from "next/server";
import { supabase } from "../../../../lib/supabase";
import { authStoreDb } from "../../../../lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password, sessionToken, redirectUri } = body;

    let user: any = null;

    if (sessionToken) {
      // Validate active session token via Supabase
      const { data, error } = await supabase.auth.getUser(sessionToken);
      if (error || !data.user) {
        return NextResponse.json(
          { error: error?.message || "Invalid session token" },
          { status: 401 }
        );
      }
      user = data.user;
    } else if (email && password) {
      // Authenticate credentials via Supabase
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error || !data.user) {
        return NextResponse.json(
          { error: error?.message || "Invalid credentials" },
          { status: 401 }
        );
      }
      user = data.user;
    } else {
      return NextResponse.json(
        { error: "Missing authentication parameters" },
        { status: 400 }
      );
    }

    // Extract user metadata and dynamically map user roles based on email
    const metadata = user.user_metadata || {};
    let userRole = metadata.role;
    if (!userRole) {
      const username = user.email?.split("@")[0] || "";
      if (username.includes("admin")) {
        userRole = "admin";
      } else if (username.includes("dev")) {
        userRole = "developer";
      } else {
        userRole = "client";
      }
    }

    console.log(`[Auth Login] Authenticated user: ${user.email}, mapped role: ${userRole}`);

    const payload = {
      id: user.id,
      name: metadata.name || user.email.split("@")[0],
      email: user.email,
      role: userRole,
      company: metadata.company || "",
      avatar: metadata.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
    };

    if (!redirectUri) {
      const defaultDashboard = payload.role === "admin"
        ? `${process.env.NEXT_PUBLIC_ADMIN_URL || "http://localhost:3001"}/admin`
        : (payload.role === "developer" 
          ? `${process.env.NEXT_PUBLIC_DEVELOPER_URL || "http://localhost:3002"}/dashboard` 
          : `${process.env.NEXT_PUBLIC_CLIENT_URL || "http://localhost:3000"}/dashboard`);

      return NextResponse.json({
        user: payload,
        redirectUrl: defaultDashboard
      });
    }

    // Generate OAuth authorization code mapped to the Supabase authenticated user
    const code = authStoreDb.generateAuthCode(payload, redirectUri);

    return NextResponse.json({ code });
  } catch (error: any) {
    console.error("Login API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
