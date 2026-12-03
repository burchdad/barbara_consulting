import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type { PrismaClient } from "@prisma/client";

// Use only known public fixtures. Never connect to the production database.
const legacy = { name: "GSA MAS", contractNumber: "GSF290CA", agency: "GSA",
  period: "Active", beginDate: null, expirationDate: null, summary: "legacy",
  isPublished: true, displayOrder: 1, programManager: "Alexis Muse",
  email: "alexis@example.test", phone: "5555550001", id: "mas-old" };
const rows = [
  legacy,
  { ...legacy, id: "mas-correct", name: "GSA MAS Schedule", contractNumber: "GS-35F-290CA", programManager: "Barbara A. Gray", email: "barbara@example.test", phone: "5555550002" },
  { ...legacy, id: "oasis", name: "GSA Oasis Plus 8a", contractNumber: "47QRCA23R0002", programManager: "Barbara Gray", email: "barbara@example.test", phone: "555-555-0002" },
  { ...legacy, id: "sewp", name: "NASA SEWP VI", contractNumber: "80TECH26DXXX", programManager: "Christa Moyer", email: "christa@example.test", phone: "5555550003" },
  { ...legacy, id: "faa", name: "FAA eFAST BPA", contractNumber: "693KA9-22-A-00152" },
];
const empty = { count: async () => 1, findMany: async () => [] };
global.prisma = {
  $executeRawUnsafe: async () => 0,
  globalSetting: { count: async () => 1, findFirst: async () => null },
  job: empty, caseStudy: empty, leadershipMember: empty, testimonial: empty, serviceItem: empty, missionPartner: empty,
  contract: { count: async () => rows.length, findMany: async () => rows },
  partnershipContact: { count: async () => 1, findMany: async () => [{ id: "bill", name: "Bill Pratt", organization: "Gov-IT Works, former CTO DHS", category: "technologist" }] },
} as unknown as PrismaClient;
Object.assign(globalThis, { React });

async function main() {
  const Contracts = (await import("../app/(public)/contracts/page")).default;
  const Partnerships = (await import("../app/(public)/partnerships/page")).default;
  const Home = (await import("../app/(public)/page")).default;
  const html = renderToStaticMarkup(await Contracts());
  assert.equal((html.match(/GS-35F-290CA<\/dd>/g) ?? []).length, 1);
  assert.match(html, /47QRCA25DA249/);
  assert.doesNotMatch(html, /47QRCA23R0002|GSF290CA/);
  assert.match(html, /GMTS reports subcontracting pathways through GSA MOBIS, MDA SHIELD MA-IDIQ, Navy SeaPort NxG, DHS EAGLE II and CATS/);
  assert.match(html, /not prime awards or independently verified current access/);
  const sageSection = html.slice(html.indexOf("SageTech Solutions LLC — company-reported designations"));
  assert.doesNotMatch(html.slice(0, html.indexOf("SageTech Solutions LLC — company-reported designations")), /SDVOSB/);
  assert.match(sageSection, /XZPZCQAY8WD9/);
  assert.match(sageSection, /8HTM5/);
  assert.match(sageSection, /SDVOSB/);
  assert.match(sageSection, /current SBA certification status has not been independently verified/);
  assert.match(sageSection, /These designations are not attributed to GMTS/);
  assert.match(html, /reported by the procurement team as GMTS experience, with final entity attribution pending confirmation/);
  assert.match(html, /Alexis Muse/);
  assert.match(html, /Barbara A\. Gray/);
  assert.match(html, /Christa Moyer/);
  assert.match(html, /Confirm current ordering availability with the SEWP VI team/);
  assert.match(html, /Company-reported pathway/);
  const partners = renderToStaticMarkup(await Partnerships());
  assert.match(partners, /Former Director, Enterprise Technology Governance, DHS/);
  assert.doesNotMatch(partners, /former CTO DHS/);
  assert.match(partners, /original GMTS DUNS identifier is historical/);
  const home = renderToStaticMarkup(await Home());
  assert.match(home, /Entity-specific certifications, contract access and past-performance attribution/);
  assert.match(home, /original GMTS DUNS identifier is historical/);
  assert.equal((home.match(/GSA Multiple Award Schedule \(MAS\)/g) ?? []).length, 1);
  assert.match(home, /GSA OASIS\+ 8\(a\)/);
  console.log("Rendered contracts, partnerships and homepage using isolated legacy fixtures.");
}
main().catch(error => { console.error(error); process.exitCode = 1; });
