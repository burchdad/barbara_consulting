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
const legacySettings = {
  companyName: "Gray Matters Technology Servies - Sage Tech Solutions",
  address: "Corporate Headquarters: 10011 Nicol Court E, Bowie, MD 20721 | Satellite Office: 9711 Washingtonian Blvd, Ste 550",
  email: "time@graymatterstech.com", phone: "301-966-7523",
  linkedInUrl: "https://www.linkedin.com/company/gray-matters-technology-services",
  footerStatement: "GMTS and SageTech Solutions", heroEyebrow: "Federal IT",
  heroHeadline: "Technology modernization", heroTrustBadge: "GMTS",
  heroSubheadline: "Gray Matters Technology Services with SageTech Solutions",
  capabilityStatementUrl: "/capabilities/joint-capability-statement.pdf",
};
const leaderRows = [
  { id: "sage", name: "Danielle Carr", title: "CEO", shortBio: "SageTech Solutions", fullBio: "SageTech CEO", photoUrl: "/leadership/danielle-carr.webp" },
  { id: "gmts", name: "Barbara A. Gray", title: "President", shortBio: "GMTS", fullBio: "GMTS", photoUrl: "/leadership/barbara-gray.webp" },
  { id: "alexis", name: "Alexis Muse", title: "Director of Contracts", shortBio: "Contract operations", fullBio: "Supports GMTS and SageTech", photoUrl: "/leadership/alexis-muse.webp" },
];
const excluded = /sage[\s_-]*tech|DUNS|615433088|9711 Washingtonian|XZPZCQAY8WD9|8HTM5|Technology Servies|joint-capability-statement/i;
const empty = { count: async () => 1, findMany: async () => [] };
global.prisma = {
  $executeRawUnsafe: async () => 0,
  globalSetting: { count: async () => 1, findFirst: async () => legacySettings },
  job: empty, caseStudy: empty, leadershipMember: { count: async () => leaderRows.length, findMany: async () => leaderRows }, testimonial: empty, serviceItem: empty, missionPartner: empty,
  contract: { count: async () => rows.length, findMany: async () => rows },
  partnershipContact: { count: async () => 1, findMany: async () => [{ id: "bill", name: "Bill Pratt", organization: "Gov-IT Works, former CTO DHS", category: "technologist" }] },
} as unknown as PrismaClient;
Object.assign(globalThis, { React });

async function main() {
  process.env.VERCEL_ENV = "preview";
  const Contracts = (await import("../app/(public)/contracts/page")).default;
  const Partnerships = (await import("../app/(public)/partnerships/page")).default;
  const Home = (await import("../app/(public)/page")).default;
  const html = renderToStaticMarkup(await Contracts());
  assert.equal((html.match(/GS-35F-290CA<\/dd>/g) ?? []).length, 1);
  assert.match(html, /47QRCA25DA249/);
  assert.doesNotMatch(html, /47QRCA23R0002|GSF290CA/);
  assert.match(html, /GMTS reports subcontracting pathways through GSA MOBIS, MDA SHIELD MA-IDIQ, Navy SeaPort NxG, DHS EAGLE II and CATS/);
  assert.match(html, /not prime awards or independently verified current access/);
  assert.doesNotMatch(html, excluded);
  assert.doesNotMatch(html, /SDVOSB/);
  assert.match(html, /reported by the procurement team as GMTS experience, with final entity attribution pending confirmation/);
  assert.match(html, /Alexis Muse/);
  assert.match(html, /Barbara A\. Gray/);
  assert.match(html, /Christa Moyer/);
  assert.match(html, /Confirm current ordering availability with the SEWP VI team/);
  assert.match(html, /Company-reported pathway/);
  const partners = renderToStaticMarkup(await Partnerships());
  assert.match(partners, /Former Director, Enterprise Technology Governance, DHS/);
  assert.doesNotMatch(partners, /former CTO DHS/);
  assert.doesNotMatch(partners, excluded);
  assert.match(partners, /gmts-capability-statement.pdf/);
  const home = renderToStaticMarkup(await Home());
  assert.doesNotMatch(home, excluded);
  assert.match(home, /gmts-capability-statement.pdf/);
  assert.match(home, /Latest news/);
  assert.match(home, /Working with Gray Matters/);
  assert.match(home, /Based in Bowie, Maryland/);
  assert.match(home, /Department of Labor|Contract vehicles/);
  assert.match(home, /GMTS Cybersecurity Academy/);
  assert.match(home, /greyaivideo.mp4/);
  const News = (await import("../app/(public)/news/page")).default;
  const news = renderToStaticMarkup(await News());
  assert.match(news, /January 3, 2027/);
  assert.match(news, /St\. Kitts and Nevis/);
  assert.match(news, /CUMTO/);
  assert.match(news, /SBTTAC/);
  assert.doesNotMatch(news, excluded);
  assert.equal((home.match(/GSA Multiple Award Schedule \(MAS\)/g) ?? []).length, 1);
  assert.match(home, /GSA OASIS\+ 8\(a\)/);
  const About = (await import("../app/(public)/about/page")).default;
  const Contact = (await import("../app/(public)/contact/page")).default;
  const Footer = (await import("../components/public/site-footer")).SiteFooter;
  const Podcasts = (await import("../app/(public)/podcasts-webinars/page")).default;
  const Privacy = (await import("../app/(public)/privacy/page")).default;
  const about = renderToStaticMarkup(await About());
  assert.match(about, /Barbara A\. Gray/);
  assert.match(about, /Alexis Muse/);
  assert.match(about, /Danielle Carr/);
  assert.match(about, /Chief Strategy Officer/);
  assert.match(news, /Danielle Carr/);
  for (const page of [about, renderToStaticMarkup(await Contact()), renderToStaticMarkup(await Footer()), renderToStaticMarkup(await Podcasts()), renderToStaticMarkup(await Privacy())]) {
    assert.doesNotMatch(page, excluded);
  }
  assert.match(legacySettings.companyName, /Sage Tech/);
  assert.match(leaderRows[0].name, /Danielle Carr/);
  console.log("Rendered GMTS-only public pages using isolated legacy database fixtures; original records unchanged.");
}
main().catch(error => { console.error(error); process.exitCode = 1; });
