import { prisma } from "@/lib/prisma";
import { announcementPreview, type PublicNews } from "@/lib/news-content";

// Hosted previews use only proposed copy. Do not query or mutate the shared database.
export function isNewsPreview() {
  return process.env.VERCEL_ENV === "preview";
}

export async function getPublishedNews(): Promise<PublicNews[]> {
  if (isNewsPreview()) return announcementPreview.map((item) => ({ ...item }));
  try {
    return await prisma.newsAnnouncement.findMany({
      where: { isPublished: true },
      select: { id: true, title: true, summary: true, displayOrder: true, photoUrl: true, videoUrl: true },
      orderBy: [{ displayOrder: "asc" }, { id: "asc" }],
      take: 50,
    });
  } catch (error) {
    console.error("[news] Published announcements unavailable.", error);
    return [];
  }
}
