import "server-only";
import { cookies } from "next/headers";
import { cache } from "react";
import { validateSessionToken, type SessionValidationResult } from "@/lib/auth/session";
import { SESSION_COOKIE_NAME } from "@/lib/auth/session-cookie";

// Cached per-request: several server components/actions can call this
// without re-querying the database for the same request.
export const getCurrentSession = cache(async (): Promise<SessionValidationResult> => {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) {
    return { session: null, user: null };
  }
  return validateSessionToken(token);
});
