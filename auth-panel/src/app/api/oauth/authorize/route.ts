import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const redirect_uri = url.searchParams.get("redirect_uri");
  const state = url.searchParams.get("state");
  const client_id = url.searchParams.get("client_id");

  if (!redirect_uri) {
    return NextResponse.json({ error: "Missing redirect_uri" }, { status: 400 });
  }

  // Redirect to login page and pass along the redirect_uri and state
  const loginUrl = new URL("/login", request.url);
  loginUrl.searchParams.set("redirect_uri", redirect_uri);
  if (state) loginUrl.searchParams.set("state", state);
  if (client_id) loginUrl.searchParams.set("client_id", client_id);

  return NextResponse.redirect(loginUrl);
}
