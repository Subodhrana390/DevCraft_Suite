import { NextResponse, NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Define routes that should skip proxy logic (auth endpoints, static files, login/unauthorized pages)
  if (
    pathname.startsWith("/api/auth") ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/static") ||
    pathname === "/favicon.ico" ||
    pathname === "/login" ||
    pathname === "/unauthorized"
  ) {
    return NextResponse.next();
  }

  // Get NextAuth token from custom cookie name
  const token = await getToken({
    req,
    secret: "devcraft_secret_key_client",
    cookieName: "devcraft-client.session-token"
  });

  const isProtectedRoute = pathname.startsWith("/dashboard");

  if (isProtectedRoute) {
    if (!token || !token.accessToken) {
      const loginUrl = new URL("/login", req.url);
      loginUrl.searchParams.set("callbackUrl", pathname + req.nextUrl.search);
      return NextResponse.redirect(loginUrl);
    }

    // Centralized token validation check with Auth Service
    try {
      const valRes = await fetch(`${process.env.NEXT_PUBLIC_AUTH_URL || "http://localhost:3003"}/api/oauth/userinfo`, {
        headers: {
          Authorization: `Bearer ${token.accessToken}`
        }
      });

      if (!valRes.ok) {
        // Token is invalid or expired at the Auth Service! Clear local session and redirect
        const loginUrl = new URL("/login", req.url);
        loginUrl.searchParams.set("callbackUrl", pathname + req.nextUrl.search);
        
        const federatedLogoutUrl = new URL("/api/auth/federated-logout", req.url);
        federatedLogoutUrl.searchParams.set("next", loginUrl.toString());
        return NextResponse.redirect(federatedLogoutUrl);
      }
      
      const userInfo = await valRes.json();
      const role = userInfo.role;

      // Role-Based Access Control & Redirection
      if (role === "developer") {
        return NextResponse.redirect(new URL(`${process.env.NEXT_PUBLIC_DEVELOPER_URL || "http://localhost:3002"}/dashboard`));
      } else if (role === "admin") {
        return NextResponse.redirect(new URL(`${process.env.NEXT_PUBLIC_ADMIN_URL || "http://localhost:3001"}/admin`));
      } else if (role !== "client") {
        // Lacks required client role
        return NextResponse.redirect(new URL("/unauthorized", req.url));
      }
    } catch (error) {
      // If Auth Service is unreachable, redirect to login as a safe fallback
      const loginUrl = new URL("/login", req.url);
      loginUrl.searchParams.set("callbackUrl", pathname + req.nextUrl.search);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/((?!=api/auth|login|unauthorized|_next/static|_next/image|favicon.ico).*)"
  ]
};
