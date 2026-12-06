import { z } from "zod";

export const announcementPreview = [
  { id: "gmts-news-academy-2027", title: "GMTS Cybersecurity Academy — coming January 3, 2027", summary: "GMTS announces the planned launch of its Cybersecurity Academy on January 3, 2027.", displayOrder: 10 },
  { id: "gmts-news-st-kitts-nevis", title: "International trade mission to St. Kitts and Nevis", summary: "GMTS reports an international trade mission to St. Kitts and Nevis led by Chief Strategy Officer Danielle Carr.", displayOrder: 20 },
  { id: "gmts-news-cumto", title: "CUMTO and SBTTAC memorandum of understanding", summary: "GMTS reports that CUMTO signed an MOU with SBTTAC for transportation, logistics and IT support.", displayOrder: 30 },
] as const;

export type PublicNews = { id: string; title: string; summary: string; displayOrder: number };

const content = z.string().trim().min(1);
const newsSchema = z.object({
  id: z.string().trim().min(1).max(100).optional(),
  title: content.max(120),
  summary: content.max(350),
  displayOrder: z.number().int().min(0).max(9999),
  isPublished: z.boolean(),
});

export function parseNewsForm(form: FormData) {
  const id = form.get("id");
  const displayOrder = form.get("displayOrder");
  return newsSchema.safeParse({
    id: id === null || id === "" ? undefined : id,
    title: form.get("title"),
    summary: form.get("summary"),
    displayOrder: typeof displayOrder === "string" && /^\d{1,4}$/.test(displayOrder) ? Number(displayOrder) : NaN,
    isPublished: form.get("isPublished") === "on",
  });
}

export function parseNewsDelete(form: FormData) {
  return z.object({ id: z.string().trim().min(1).max(100), confirm: z.literal("on") }).safeParse({ id: form.get("id"), confirm: form.get("confirmDelete") });
}
