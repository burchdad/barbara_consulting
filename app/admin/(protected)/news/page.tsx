import { AdminActionRow, AdminCard, AdminCheckbox, AdminDeleteButton, AdminEditCard, AdminField, AdminSectionHeader, AdminSubmitButton, AdminTextArea } from "@/components/admin/admin-form";
import { ModuleHeader } from "@/components/admin/module-header";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { announcementPreview } from "@/lib/news-content";
import { isNewsPreview } from "@/lib/news";
import { deleteNewsAction, saveNewsAction } from "@/lib/news-actions";

const messages: Record<string, string> = {
  saved: "Announcement saved.",
  deleted: "Announcement deleted.",
  invalid: "Check headline, summary, display order (0–9999) and optional HTTPS media links.",
  failed: "The change could not be saved. Please check the news storage setup or contact support.",
  preview: "Hosted preview is read-only; no database changes were made.",
};

export default async function AdminNewsPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  await requireAdmin();
  const { status } = await searchParams;
  if (isNewsPreview()) return (
    <div className="space-y-6">
      <ModuleHeader title="News & Announcements" subtitle="Proposed homepage ticker content" />
      <AdminCard>
        <p className="text-sm text-zinc-300">Read-only review. Editing will be available after the dedicated news table is provisioned and the production release is approved. No changes to the live database can be made from this preview.</p>
        <p className="mt-2 text-sm text-zinc-300">The upcoming news editor supports optional links to public photos and videos. This preview does not upload media or save announcements.</p>
        <ul className="mt-5 space-y-4">{announcementPreview.map((item) => <li key={item.id}><h2 className="font-bold text-white">{item.title}</h2><p className="text-sm text-zinc-300">{item.summary}</p></li>)}</ul>
      </AdminCard>
    </div>
  );
  let items;
  try {
    items = await prisma.newsAnnouncement.findMany({ orderBy: [{ displayOrder: "asc" }, { id: "asc" }] });
  } catch (error) {
    console.error("[news] Admin storage unavailable.", error);
    return <AdminCard><ModuleHeader title="News & Announcements" subtitle="News storage is not ready. Contact support before editing announcements." /></AdminCard>;
  }
  return <div className="space-y-6">
    <ModuleHeader title="News & Announcements" subtitle="Create, edit, publish, unpublish and order homepage news." />
    {typeof status === "string" && Object.hasOwn(messages, status) ? <p role="status" className="rounded border border-white/20 p-4 text-sm">{messages[status]}</p> : null}
    <AdminCard>
      <AdminSectionHeader title="New announcement" description="Leave Published unchecked to save a draft. Lower display orders appear first. Confirm the accuracy of all statements before publishing." />
      <p className="mt-2 text-sm text-zinc-300">Photo and video links are optional. Paste an approved, already-public HTTPS URL that visitors can open without signing in. These links do not upload files or embed external content. Leave a URL empty to remove it.</p>
      <form action={saveNewsAction} className="mt-4 grid gap-4">
        <AdminField label="Headline (120 characters max)" name="title" required />
        <AdminTextArea label="Summary (350 characters max)" name="summary" required rows={3} />
        <AdminField label="Public photo link (optional)" name="photoUrl" type="url" />
        <AdminField label="Public video link (optional)" name="videoUrl" type="url" />
        <AdminField label="Display order (0–9999)" name="displayOrder" type="number" defaultValue={0} required />
        <AdminCheckbox label="Published" name="isPublished" />
        <AdminActionRow><AdminSubmitButton>Save Announcement</AdminSubmitButton></AdminActionRow>
      </form>
    </AdminCard>
    <AdminSectionHeader title="Manage announcements" description="Uncheck Published to remove an announcement from the ticker without deleting it." />
    {items.map((item) => <AdminEditCard key={item.id} title={item.title} meta={"Order " + item.displayOrder} published={item.isPublished}>
      <form action={saveNewsAction} className="grid gap-4">
        <input type="hidden" name="id" value={item.id} />
        <AdminField label="Headline (120 characters max)" name="title" defaultValue={item.title} required />
        <AdminTextArea label="Summary (350 characters max)" name="summary" defaultValue={item.summary} required rows={3} />
        <AdminField label="Public photo link (optional)" name="photoUrl" type="url" defaultValue={item.photoUrl} />
        <AdminField label="Public video link (optional)" name="videoUrl" type="url" defaultValue={item.videoUrl} />
        <AdminField label="Display order (0–9999)" name="displayOrder" type="number" defaultValue={item.displayOrder} required />
        <AdminCheckbox label="Published" name="isPublished" defaultChecked={item.isPublished} />
        <AdminActionRow><AdminSubmitButton>Update Announcement</AdminSubmitButton></AdminActionRow>
      </form>
      <form action={deleteNewsAction} className="mt-3 grid gap-2"><input type="hidden" name="id" value={item.id} /><AdminCheckbox label="Confirm permanent deletion" name="confirmDelete" /><AdminDeleteButton /></form>
    </AdminEditCard>)}
  </div>;
}
