import "server-only";
import { sha256 } from "@oslojs/crypto/sha2";
import { encodeBase32LowerCaseNoPadding, encodeHexLowerCase } from "@oslojs/encoding";
import { prisma } from "@/lib/prisma";
import { SESSION_DURATION_MS } from "@/lib/auth/session-config";
import type { Session } from "@/generated/prisma/client";

const SESSION_RENEW_THRESHOLD_MS = 1000 * 60 * 60 * 24 * 15; // renew once under 15 days left

export type SafeUser = { id: string; email: string; createdAt: Date };

// The raw token lives only in the client's cookie. We hash it (peppered with
// SESSION_SECRET) before storing/looking it up, so a leaked database row can
// never be replayed as a session cookie — see SPEC.md §6.
function hashToken(token: string): string {
  const pepper = process.env.SESSION_SECRET;
  if (!pepper) {
    throw new Error("SESSION_SECRET is not set — refusing to hash session tokens without it.");
  }
  return encodeHexLowerCase(sha256(new TextEncoder().encode(`${token}${pepper}`)));
}

export function generateSessionToken(): string {
  const bytes = new Uint8Array(20);
  crypto.getRandomValues(bytes);
  return encodeBase32LowerCaseNoPadding(bytes);
}

export async function createSession(token: string, userId: string): Promise<Session> {
  const id = hashToken(token);
  return prisma.session.create({
    data: {
      id,
      userId,
      expiresAt: new Date(Date.now() + SESSION_DURATION_MS),
    },
  });
}

export type SessionValidationResult =
  | { session: Session; user: SafeUser }
  | { session: null; user: null };

export async function validateSessionToken(token: string): Promise<SessionValidationResult> {
  const id = hashToken(token);
  const result = await prisma.session.findUnique({
    where: { id },
    include: {
      user: { select: { id: true, email: true, createdAt: true } },
    },
  });
  if (!result) {
    return { session: null, user: null };
  }
  const { user, ...session } = result;

  if (Date.now() >= session.expiresAt.getTime()) {
    // Concurrent requests may both observe an expired session. deleteMany
    // makes removal idempotent instead of throwing after the first succeeds.
    await prisma.session.deleteMany({ where: { id } });
    return { session: null, user: null };
  }

  if (Date.now() >= session.expiresAt.getTime() - SESSION_RENEW_THRESHOLD_MS) {
    session.expiresAt = new Date(Date.now() + SESSION_DURATION_MS);
    await prisma.session.update({
      where: { id },
      data: { expiresAt: session.expiresAt },
    });
  }

  return { session, user };
}

export async function invalidateSession(token: string): Promise<void> {
  const id = hashToken(token);
  await prisma.session.deleteMany({ where: { id } });
}
