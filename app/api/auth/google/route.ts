import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

const COOKIE_AGE = 10 * 60;

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const source = formData.get("source") === "login" ? "login" : "register";
  const cookieStore = await cookies();
  cookieStore.delete("google_oauth_phone");

  return NextResponse.redirect(new URL(`/api/auth/google?source=${source}`, process.env.APP_URL || request.url), 303);
}

export async function GET(request: NextRequest) {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const source = request.nextUrl.searchParams.get("source") === "login" ? "login" : "register";
  const returnPath = source === "login" ? "/login" : "/register";
  const cookieStore = await cookies();

  if (!clientId || !clientSecret) {
    return NextResponse.redirect(new URL(`${returnPath}?error=google_unconfigured`, process.env.APP_URL || request.url));
  }

  const state = randomBytes(32).toString("base64url");
  const nonce = randomBytes(32).toString("base64url");
  const verifier = randomBytes(48).toString("base64url");
  const challenge = createHash("sha256").update(verifier).digest("base64url");
  const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: COOKIE_AGE,
  };

  cookieStore.set("google_oauth_state", state, cookieOptions);
  cookieStore.set("google_oauth_nonce", nonce, cookieOptions);
  cookieStore.set("google_oauth_verifier", verifier, cookieOptions);
  cookieStore.set("google_oauth_source", source, cookieOptions);

  const authorizationUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  authorizationUrl.search = new URLSearchParams({
    client_id: clientId,
    redirect_uri: `${new URL(process.env.APP_URL || request.url).origin}/api/auth/google/callback`,
    response_type: "code",
    scope: "openid email profile",
    state,
    nonce,
    code_challenge: challenge,
    code_challenge_method: "S256",
  }).toString();

  return NextResponse.redirect(authorizationUrl);
}
