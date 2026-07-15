import "dotenv/config";
import { defineConfig } from "prisma/config";

// This URL is for CLI commands only (migrate, studio, db push) — it is
// separate from the app's own runtime connection (src/lib/prisma.ts).
// Set to DIRECT_URL: Neon's unpooled connection. PgBouncer's transaction
// -mode pooling (DATABASE_URL) can't reliably run migrations' DDL.
//
// Read via plain `process.env` (not Prisma's `env()` helper, which throws
// if unset) so `prisma generate` — needed just to produce types for
// typecheck/build — works with no database configured at all, e.g. in CI
// before secrets are wired up. Commands that actually connect (migrate,
// studio) still fail with a clear error if this is missing.
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: process.env["DIRECT_URL"],
  },
});
