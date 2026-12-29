import { PrismaClient } from "@prisma/client";

declare global {
  var prisma: PrismaClient | undefined;
}

// Leave the original sealed DATABASE_URL in place for rollback. The managed
// Neon connection is selected only by an explicit deployment environment flag.
function databaseOptions() {
  const provider = process.env.GMTS_DATABASE_PROVIDER;
  if (!provider || provider === "railway") return undefined;
  if (provider !== "neon") throw new Error("GMTS database provider is not configured.");
  const url = process.env.GMTS_MIGRATION_DATABASE_URL;
  if (!url || process.env.GMTS_MIGRATION_NEON_PROJECT_ID !== "polished-credit-61212205") {
    throw new Error("GMTS Neon connection is not configured.");
  }
  let valid = false;
  try {
    const target = new URL(url);
    valid = ["postgres:", "postgresql:"].includes(target.protocol) &&
      target.hostname.endsWith(".neon.tech") &&
      target.searchParams.get("sslmode") === "require";
  } catch {}
  if (!valid) throw new Error("GMTS Neon connection is not valid.");
  return { datasources: { db: { url } } };
}

export const prisma = global.prisma || new PrismaClient(databaseOptions());

if (process.env.NODE_ENV !== "production") {
  global.prisma = prisma;
}
