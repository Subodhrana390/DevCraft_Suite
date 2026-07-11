import { NextResponse, NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Skip proxy for public/static files and endpoints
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

  // Get token with custom admin cookie name
  const token = await getToken({
    req,
    secret: "devcraft_secret_key_client",
    cookieName: "devcraft-admin.session-token"
  });

  const isProtectedRoute = pathname.startsWith("/admin");

  if (isProtectedRoute) {
    if (!token || !token.accessToken) {
      const loginUrl = new URL("/login", req.url);
      loginUrl.searchParams.set("callbackUrl", pathname + req.nextUrl.search);
      return NextResponse.redirect(loginUrl);
    }

    // Call centralized userinfo to validate the token
    try {
      const valRes = await fetch(`${process.env.NEXT_PUBLIC_AUTH_URL || "http://localhost:3003"}/api/oauth/userinfo`, {
        headers: {
          Authorization: `Bearer ${token.accessToken}`
        }
      });

      if (!valRes.ok) {
        // Token is invalid/expired. Clear session and redirect to login
        const loginUrl = new URL("/login", req.url);
        loginUrl.searchParams.set("callbackUrl", pathname + req.nextUrl.search);
        
        const federatedLogoutUrl = new URL("/api/auth/federated-logout", req.url);
        federatedLogoutUrl.searchParams.set("next", loginUrl.toString());
        return NextResponse.redirect(federatedLogoutUrl);
      }

      const userInfo = await valRes.json();
      const role = userInfo.role;

      // Role-Based Access Control
      if (role === "developer") {
        return NextResponse.redirect(new URL(`${process.env.NEXT_PUBLIC_DEVELOPER_URL || "http://localhost:3002"}/dashboard`));
      } else if (role !== "admin") {
        // All non-admins (e.g. client or unrecognized roles) go to unauthorized page
        return NextResponse.redirect(new URL("/unauthorized", req.url));
      }
    } catch (error) {
      const loginUrl = new URL("/login", req.url);
      loginUrl.searchParams.set("callbackUrl", pathname + req.nextUrl.search);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/((?!=api/auth|login|unauthorized|_next/static|_next/image|favicon.ico).*)"
  ]
};
