import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import type { PrismaClient } from "@prisma/client";
import { announcementPreview, parseNewsForm, parseNewsDelete } from "../lib/news-content";

function form(fields: Record<string, string>) {
  const result = new FormData();
  for (const [key, value] of Object.entries(fields)) result.set(key, value);
  return result;
}
const valid = { title: "  News  ", summary: "  Company update  ", displayOrder: "10" };
const draft = parseNewsForm(form(valid));
assert(draft.success);
assert.deepEqual(draft.data, { id: undefined, title: "News", summary: "Company update", displayOrder: 10, isPublished: false });
const published = parseNewsForm(form({ ...valid, id: "gmts-news-1", isPublished: "on" }));
assert(published.success && published.data.isPublished);
for (const bad of [
  { ...valid, title: "" }, { ...valid, title: "x".repeat(121) },
  { ...valid, summary: "" }, { ...valid, summary: "x".repeat(351) },
  { ...valid, displayOrder: "-1" }, { ...valid, displayOrder: "10000" },
  { ...valid, displayOrder: "1.5" }, { ...valid, displayOrder: "" },
]) assert.equal(parseNewsForm(form(bad)).success, false);
assert.equal(parseNewsDelete(form({ id: "" })).success, false);
assert.equal(parseNewsDelete(form({ id: "id" })).success, false);
assert.equal(parseNewsDelete(form({ id: "id", confirmDelete: "on" })).success, true);

let calls = 0;
const persistent = [{ id: "id", title: "Published", summary: "Only published item", displayOrder: 0 }];
global.prisma = { newsAnnouncement: { findMany: async (query: unknown) => {
  calls++;
  assert.deepEqual(query, {
    where: { isPublished: true }, select: { id: true, title: true, summary: true, displayOrder: true },
    orderBy: [{ displayOrder: "asc" }, { id: "asc" }], take: 50,
  });
  return persistent;
} } } as unknown as PrismaClient;

async function main() {
  const { getPublishedNews } = await import("../lib/news");
  process.env.VERCEL_ENV = "preview";
  assert.deepEqual(await getPublishedNews(), announcementPreview);
  assert.equal(calls, 0, "preview must not query shared DB");
  delete process.env.VERCEL_ENV;
  assert.deepEqual(await getPublishedNews(), persistent);
  assert.equal(calls, 1);
  const actions = readFileSync("lib/news-actions.ts", "utf8");
  for (const name of ["saveNewsAction", "deleteNewsAction"]) {
    assert.match(actions, new RegExp("export async function " + name + "\\(form: FormData\\) \\{\\s*await requireAdmin\\(\\);\\s*if \\(isNewsPreview\\(\\)\\) finish\\(\"preview\"\\);"));
  }
  const sql = readFileSync("prisma/sql/news-announcements.sql", "utf8");
  for (const item of announcementPreview) assert(sql.includes(item.id) && sql.includes(item.title) && sql.includes(item.summary));
  assert.match(sql, /ON CONFLICT \("id"\) DO NOTHING/);
  assert(!announcementPreview.some((item) => /Danielle|SageTech/i.test(item.title + item.summary)));
  console.log("News input validation, draft visibility query, preview DB isolation, action guards and seed consistency passed.");
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
