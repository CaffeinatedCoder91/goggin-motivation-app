import "server-only";
import { prisma } from "@/lib/prisma";

// Backed by the RateLimitBucket table so limits hold across serverless
// instances/cold starts — an in-memory Map would let an attacker just retry
// until they land on a fresh instance. The upsert is atomic: concurrent
// requests for the same key can't race past the limit.
export async function isRateLimited(key: string, limit: number, windowMs: number): Promise<boolean> {
  const newResetAt = new Date(Date.now() + windowMs);

  const [{ count }] = await prisma.$queryRaw<{ count: number }[]>`
    INSERT INTO "RateLimitBucket" (key, count, "resetAt")
    VALUES (${key}, 1, ${newResetAt})
    ON CONFLICT (key) DO UPDATE SET
      count = CASE WHEN "RateLimitBucket"."resetAt" <= now() THEN 1 ELSE "RateLimitBucket".count + 1 END,
      "resetAt" = CASE WHEN "RateLimitBucket"."resetAt" <= now() THEN ${newResetAt} ELSE "RateLimitBucket"."resetAt" END
    RETURNING count, "resetAt"
  `;

  // Opportunistic cleanup — no cron infra needed for a table this small.
  if (Math.random() < 0.01) {
    await prisma.$executeRaw`
      DELETE FROM "RateLimitBucket" WHERE "resetAt" < now() - interval '1 day'
    `;
  }

  return count > limit;
}
