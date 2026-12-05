import { mkdirSync, writeFileSync } from "node:fs";
import { PrismaClient } from "@prisma/client";
const safe = (v) => JSON.stringify(v,(_,value)=>typeof value==="bigint"?String(value):value);
async function check(){
  const old=new URL(process.env.DATABASE_URL||"");
  const dest=new URL(process.env.GMTS_MIGRATION_DATABASE_URL_UNPOOLED||"");
  const mapped=old.hostname==="viaduct.proxy.rlwy.net"&&old.port==="10376"&&dest.hostname.endsWith(".neon.tech")&&process.env.GMTS_MIGRATION_NEON_PROJECT_ID==="polished-credit-61212205";
  console.log("GMTS_INVENTORY_MAPPING="+mapped);
  if(!mapped)return;
  const p=new PrismaClient({log:[]});
  const q=new PrismaClient({datasources:{db:{url:process.env.GMTS_MIGRATION_DATABASE_URL_UNPOOLED}},log:[]});
  try {
    const tables=await p.$queryRaw`SELECT table_name FROM information_schema.tables WHERE table_schema='public' AND table_type='BASE TABLE' ORDER BY table_name`;
    const cols=await p.$queryRaw`SELECT table_name,column_name,data_type,udt_name,is_nullable,character_maximum_length,column_default FROM information_schema.columns WHERE table_schema='public' ORDER BY table_name,ordinal_position`;
    const enums=await p.$queryRaw`SELECT t.typname AS name,e.enumlabel AS label FROM pg_type t JOIN pg_enum e ON e.enumtypid=t.oid JOIN pg_namespace n ON n.oid=t.typnamespace WHERE n.nspname='public' ORDER BY t.typname,e.enumsortorder`;
    const constraints=await p.$queryRaw`SELECT c.relname AS table_name, con.conname AS name,con.contype AS type,pg_get_constraintdef(con.oid) AS definition FROM pg_constraint con JOIN pg_class c ON con.conrelid=c.oid JOIN pg_namespace n ON n.oid=c.relnamespace WHERE n.nspname='public' ORDER BY c.relname,con.conname`;
    const indexes=await p.$queryRaw`SELECT tablename,indexname,indexdef FROM pg_indexes WHERE schemaname='public' ORDER BY tablename,indexname`;
    const destTables=await q.$queryRaw`SELECT table_name FROM information_schema.tables WHERE table_schema='public' AND table_type='BASE TABLE' ORDER BY table_name`;
    const counts={};
    for(const {table_name} of tables){ if(!/^[A-Za-z][A-Za-z0-9_]*$/.test(table_name))throw Error("Unexpected identifier");
      const [r]=await p.$queryRawUnsafe('SELECT COUNT(*) AS count FROM "'+table_name+'"');counts[table_name]=String(r.count);
    }
    console.log("GMTS_INVENTORY_TABLES="+safe(tables));
    console.log("GMTS_INVENTORY_COUNTS="+safe(counts));
    console.log("GMTS_INVENTORY_COLUMNS="+safe(cols));
    console.log("GMTS_INVENTORY_ENUMS="+safe(enums));
    console.log("GMTS_INVENTORY_CONSTRAINTS="+safe(constraints));
    console.log("GMTS_INVENTORY_INDEXES="+safe(indexes));
    console.log("GMTS_INVENTORY_DEST_TABLES="+safe(destTables));
    console.log("GMTS_INVENTORY_DONE=true");
  } catch { console.log("GMTS_INVENTORY_DONE=false"); }
  finally { await p.$disconnect().catch(()=>{}); await q.$disconnect().catch(()=>{}); }
}
try{await check()}catch{console.log("GMTS_INVENTORY_DONE=false")}
mkdirSync("dist",{recursive:true});
writeFileSync("dist/index.html","<!doctype html><html lang='en'><title>Private build</title><p>Private review build.</p></html>");
