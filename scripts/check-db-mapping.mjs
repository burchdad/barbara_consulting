import { mkdirSync, writeFileSync } from "node:fs";
import { PrismaClient } from "@prisma/client";

async function check() {
  let matches = false;
  try {
    const u = new URL(process.env.DATABASE_URL || "");
    matches = ["postgres:", "postgresql:"].includes(u.protocol) &&
      u.hostname === "viaduct.proxy.rlwy.net" && u.port === "10376";
  } catch {}
  console.log("GMTS_DB_MAPPING_MATCH=" + String(matches));
  if (!matches) { console.log("GMTS_DB_SCHEMA_CHECK=not-run"); return; }
  const prisma = new PrismaClient({ log: [] });
  try {
    const rows = await prisma.$queryRaw`SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' AND table_name IN ('User','NewsAnnouncement','AdminEmailCode','GlobalSetting','LeadershipMember')`;
    const present = new Set(rows.map(row => row.table_name));
    for (const table of ["User","NewsAnnouncement","AdminEmailCode","GlobalSetting","LeadershipMember"]) {
      console.log("GMTS_DB_TABLE_" + table + "=" + String(present.has(table)));
    }
    console.log("GMTS_DB_SCHEMA_CHECK=ok");
  } catch {
    console.log("GMTS_DB_SCHEMA_CHECK=unavailable");
  } finally {
    await prisma.$disconnect().catch(() => {});
  }
}
try { await check(); }
catch { console.log("GMTS_DB_SCHEMA_CHECK=unavailable"); }
mkdirSync("dist", { recursive: true });
writeFileSync("dist/index.html", "<!doctype html><html lang='en'><title>Private build</title><p>Private review build.</p></html>");
