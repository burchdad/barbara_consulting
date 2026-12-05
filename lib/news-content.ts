import { z } from "zod";

export const announcementPreview = [
  { id: "gmts-news-academy-2027", title: "GMTS Cybersecurity Academy — coming January 3, 2027", summary: "GMTS announces the planned launch of its Cybersecurity Academy on January 3, 2027.", displayOrder: 10 },
  { id: "gmts-news-st-kitts-nevis", title: "International trade mission to St. Kitts and Nevis", summary: "GMTS reports an international trade mission to St. Kitts and Nevis led by Chief Strategy Officer Danielle Carr.", displayOrder: 20 },
  { id: "gmts-news-cumto", title: "CUMTO and SBTTAC memorandum of understanding", summary: "GMTS reports that CUMTO signed an MOU with SBTTAC for transportation, logistics and IT support.", displayOrder: 30 },
] as const;

export type PublicNews = { id: string; title: string; summary: string; displayOrder: number; photoUrl?: string | null; videoUrl?: string | null };

// Accept an explicitly public, approved HTTPS media link. Do not fetch, proxy, or embed it.
export function publicMediaUrl(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!/^https:\/\//i.test(trimmed) || trimmed.length > 2048) return null;
  try {
    const url = new URL(trimmed);
    return url.protocol === "https:" && url.hostname && !url.username && !url.password && url.href.length <= 2048
      ? url.href : null;
  } catch {
    return null;
  }
}

const mediaUrl = z.preprocess(
  value => value === null || (typeof value === "string" && !value.trim()) ? null : value,
  z.string().trim().max(2048).refine(value => publicMediaUrl(value) !== null,
    "Use a public HTTPS link without sign-in credentials.")
    .transform(value => publicMediaUrl(value)!).nullable(),
);
const content = z.string().trim().min(1);
const newsSchema = z.object({
  id: z.string().trim().min(1).max(100).optional(),
  title: content.max(120),
  summary: content.max(350),
  displayOrder: z.number().int().min(0).max(9999),
  isPublished: z.boolean(),
  photoUrl: mediaUrl,
  videoUrl: mediaUrl,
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
    photoUrl: form.get("photoUrl"),
    videoUrl: form.get("videoUrl"),
  });
}

export function parseNewsDelete(form: FormData) {
  return z.object({ id: z.string().trim().min(1).max(100), confirm: z.literal("on") }).safeParse({ id: form.get("id"), confirm: form.get("confirmDelete") });
}
