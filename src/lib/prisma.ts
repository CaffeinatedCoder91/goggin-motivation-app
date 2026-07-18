import "server-only";

import { PrismaClient } from "@/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

// DATABASE_URL is Neon's pooled connection — safe for the many short-lived
// connections a serverless app makes. See prisma.config.ts for the
// separate unpooled URL migrations use.
const createPrismaClient = () => {
  const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });

  return new PrismaClient({ adapter });
};

// Next.js reloads modules on every change in dev, which would otherwise
// open a fresh pool of DB connections each time. Stashing the client on
// `globalThis` keeps one instance alive across reloads.
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
