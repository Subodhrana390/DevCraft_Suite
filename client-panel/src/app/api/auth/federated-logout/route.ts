import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const next = searchParams.get("next");

  const cookiesToClear = [
    "next-auth.session-token",
    "next-auth.session-token.client",
    "next-auth.session-token.admin",
    "next-auth.session-token.developer",
    "devcraft-client.session-token",
    "devcraft-admin.session-token",
    "devcraft-developer.session-token",
    "__Secure-next-auth.session-token",
    "__Secure-next-auth.session-token.client",
    "__Secure-next-auth.session-token.admin",
    "__Secure-next-auth.session-token.developer",
    "__Secure-devcraft-client.session-token",
    "__Secure-devcraft-admin.session-token",
    "__Secure-devcraft-developer.session-token",
    "next-auth.csrf-token",
    "next-auth.callback-url"
  ];

  let response;
  if (next) {
    response = NextResponse.redirect(next);
  } else {
    // Return a blank HTML page for iframe loading
    response = new NextResponse(
      "<html><body style='background:transparent;'></body></html>",
      {
        headers: { "Content-Type": "text/html" },
      }
    );
  }

  for (const cookieName of cookiesToClear) {
    response.cookies.set(cookieName, "", {
      path: "/",
      maxAge: 0,
      expires: new Date(0),
      httpOnly: true,
      sameSite: "lax",
    });
  }

  return response;
}
