import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE_NAME, SESSION_DURATION_MS } from "@/lib/auth/session-config";

// This is deliberately an *optimistic* check (cookie present or not), avoiding
// a duplicate database query before every protected render. The real check
// (is the token's hash a live, unexpired Session row?) happens server-side on
// the protected page via requireUser() — see src/lib/auth/require-user.ts. The
// proxy can always write the response cookie, so it also keeps the browser's
// expiry aligned with active use; the database remains the source of truth.
const PROTECTED_PREFIXES = ["/dashboard"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isProtected = PROTECTED_PREFIXES.some((prefix) => pathname.startsWith(prefix));
  if (!isProtected) {
    return NextResponse.next();
  }

  const sessionToken = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  if (!sessionToken) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirectTo", pathname);
    return NextResponse.redirect(loginUrl);
  }

  const response = NextResponse.next();
  response.cookies.set(SESSION_COOKIE_NAME, sessionToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    expires: new Date(Date.now() + SESSION_DURATION_MS),
    path: "/",
  });

  return response;
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
