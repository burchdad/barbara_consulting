import { mkdirSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { PrismaClient } from "@prisma/client";

const tables=["CaseStudy","ContactSubmission","Contract","GlobalSetting","Job","LeadershipMember","MissionPartner","PartnershipContact","ServiceItem","SupportTicket","Testimonial"];
const extra=["AdminEmailCode","NewsAnnouncement","User"];
const ident=s=>{ if(!/^[A-Za-z][A-Za-z0-9_]*$/.test(s))throw Error("Identifier unsupported"); return '"'+s+'"'; };
const sig=s=>createHash("sha256").update(s).digest("hex");
let phase="mapping";
async function run(){
 const src=process.env.DATABASE_URL||"", dst=process.env.GMTS_MIGRATION_DATABASE_URL_UNPOOLED||"";
 const old=new URL(src), fresh=new URL(dst);
 const match=old.hostname==="viaduct.proxy.rlwy.net"&&old.port==="10376"&&fresh.hostname.endsWith(".neon.tech")&&fresh.hostname!==old.hostname&&process.env.GMTS_MIGRATION_NEON_PROJECT_ID==="polished-credit-61212205"&&process.env.VERCEL_ENV==="preview";
 console.log("GMTS_MIGRATION_MAPPING="+match);
 if(!match)throw Error("Mapping failed");
 const source=new PrismaClient({datasources:{db:{url:src}},log:[]});
 const target=new PrismaClient({datasources:{db:{url:dst}},log:[]});
 try{
   phase="target-empty";
   const existing=await target.$queryRaw`SELECT table_name FROM information_schema.tables WHERE table_schema='public' AND table_type='BASE TABLE'`;
   if(existing.length!==0)throw Error("Destination not empty");
   phase="source-inventory";
   const orig=await source.$queryRaw`SELECT table_name FROM information_schema.tables WHERE table_schema='public' AND table_type='BASE TABLE' ORDER BY table_name`;
   if(JSON.stringify(orig.map(r=>r.table_name))!==JSON.stringify(tables))throw Error("Source inventory changed");
   phase="destination-schema";
   execFileSync(process.execPath,["node_modules/prisma/build/index.js","db","push","--skip-generate"],{env:{...process.env,DATABASE_URL:dst},stdio:"ignore",timeout:90000});
   phase="schema-compatibility";
   const columns=async db=>db.$queryRaw`SELECT table_name,column_name,data_type,udt_name,is_nullable,character_maximum_length,datetime_precision,column_default FROM information_schema.columns WHERE table_schema='public' ORDER BY table_name,ordinal_position`;
   const from=await columns(source), to=await columns(target);
   for(const c of from){
     const n=to.find(x=>x.table_name===c.table_name&&x.column_name===c.column_name);
     if(!n||['data_type','udt_name','character_maximum_length','datetime_precision'].some(k=>n[k]!==c[k])){
       console.log("GMTS_SCHEMA_MISMATCH="+c.table_name+"."+c.column_name);
       throw Error("Schema mismatch");
     }
   }
   for(const c of to){
     if(!tables.includes(c.table_name))continue;
     if(!from.some(x=>x.table_name===c.table_name&&x.column_name===c.column_name)&&c.is_nullable==="NO"&&c.column_default===null){
       console.log("GMTS_SCHEMA_REQUIRED_NEW="+c.table_name+"."+c.column_name);
       throw Error("Missing required data");
     }
   }
   console.log("GMTS_MIGRATION_SCHEMA=compatible");
   phase="read-only-source-snapshot";
   const data=await source.$transaction(async tx=>{
      await tx.$executeRaw`SET TRANSACTION READ ONLY`;
      const records=[];
      for(const t of tables){
         const cols=from.filter(c=>c.table_name===t).map(c=>c.column_name);
         if(!cols.includes("id"))throw Error("Missing primary identifier");
         const col=cols.map(ident).join(",");
         const [r]=await tx.$queryRawUnsafe('SELECT COUNT(*) AS count,COALESCE(jsonb_agg(to_jsonb(s) ORDER BY s.id),\'[]\'::jsonb)::text AS payload FROM (SELECT '+col+' FROM public.'+ident(t)+') s');
         if(Number(r.count)>10000||Buffer.byteLength(r.payload)>16*1024*1024)throw Error("Unexpected large table");
         records.push({t,cols,count:Number(r.count),payload:r.payload,fingerprint:sig(r.payload)});
      }
      return records;
   },{isolationLevel:"RepeatableRead",timeout:60000,maxWait:10000});
   phase="atomic-destination-copy";
   const counts=await target.$transaction(async tx=>{
      const summary={};
      for(const item of data){
        const qt="public."+ident(item.t), col=item.cols.map(ident).join(",");
        const [before]=await tx.$queryRawUnsafe("SELECT COUNT(*) AS count FROM "+qt);
        if(Number(before.count)!==0)throw Error("Destination table not empty");
        if(item.count>0){
          const inserted=await tx.$executeRawUnsafe("INSERT INTO "+qt+" ("+col+") SELECT "+col+" FROM jsonb_populate_recordset(NULL::"+qt+",$1::jsonb)",item.payload);
          if(inserted!==item.count)throw Error("Insert count mismatch");
        }
        const [after]=await tx.$queryRawUnsafe('SELECT COUNT(*) AS count,COALESCE(jsonb_agg(to_jsonb(s) ORDER BY s.id),\'[]\'::jsonb)::text AS payload FROM (SELECT '+col+' FROM '+qt+') s');
        if(Number(after.count)!==item.count||sig(after.payload)!==item.fingerprint)throw Error("Row equality mismatch");
        summary[item.t]=item.count;
      }
      for(const t of extra){
        const [r]=await tx.$queryRawUnsafe("SELECT COUNT(*) AS count FROM public."+ident(t));
        if(Number(r.count)!==0)throw Error("New table unexpectedly nonempty");
        summary[t]=0;
      }
      return summary;
   },{timeout:60000,maxWait:10000});
   console.log("GMTS_MIGRATION_COUNTS="+JSON.stringify(counts));
   console.log("GMTS_MIGRATION_ROWS_MATCH=true");
   console.log("GMTS_MIGRATION_DONE=true");
 } finally {await source.$disconnect().catch(()=>{});await target.$disconnect().catch(()=>{});}
}
try{await run()}catch{console.log("GMTS_MIGRATION_FAILED_PHASE="+phase);console.log("GMTS_MIGRATION_DONE=false");}
mkdirSync("dist",{recursive:true});
writeFileSync("dist/index.html","<!doctype html><html lang='en'><title>Private build</title><p>Private review build.</p></html>");
