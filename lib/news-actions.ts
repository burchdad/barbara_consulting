"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { isNewsPreview } from "@/lib/news";
import { parseNewsForm, parseNewsDelete } from "@/lib/news-content";

function finish(status: string): never {
  redirect("/admin/news?status=" + status);
}

export async function saveNewsAction(form: FormData) {
  await requireAdmin();
  if (isNewsPreview()) finish("preview");
  const parsed = parseNewsForm(form);
  if (!parsed.success) finish("invalid");
  const { id, ...data } = parsed.data;
  try {
    if (id) await prisma.newsAnnouncement.update({ where: { id }, data });
    else await prisma.newsAnnouncement.create({ data });
  } catch (error) {
    console.error("[news] Unable to save announcement.", error);
    finish("failed");
  }
  revalidatePath("/");
  revalidatePath("/news");
  revalidatePath("/admin/news");
  finish("saved");
}

export async function deleteNewsAction(form: FormData) {
  await requireAdmin();
  if (isNewsPreview()) finish("preview");
  const parsed = parseNewsDelete(form);
  if (!parsed.success) finish("invalid");
  try {
    await prisma.newsAnnouncement.delete({ where: { id: parsed.data.id } });
  } catch (error) {
    console.error("[news] Unable to delete announcement.", error);
    finish("failed");
  }
  revalidatePath("/");
  revalidatePath("/news");
  revalidatePath("/admin/news");
  finish("deleted");
}
