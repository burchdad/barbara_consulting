# News editor: optional photo and video links

This is an incremental follow-up to the existing Gray Matters news editor. No live site, access settings, or database have been changed.

## Editorial workflow (after approved production release)
1. Sign in to the existing admin dashboard and open **News & Announcements**.
2. Enter a headline, summary and display order. Keep **Published** unchecked to save a draft.
3. If needed, paste an approved, already-public HTTPS photo or video URL. Avoid signed URLs, private files, or links requiring sign-in. The editor verifies URL format only; the editor must verify the link is actually accessible and the content approved for publication.
4. Save, confirm the draft is listed, then edit and check **Published** to show the item in the homepage ticker and the news archive. The archive shows a clickable **View photo** or **Watch video** link, not an embed.
5. Uncheck **Published** to remove the item from public view; clear optional link fields to remove old links.

This release does NOT upload files, connect new storage services, embed videos, or fetch external media. Original file management remains a separate feature and requires scope, storage and permissions validation.

## Database setup and release gates
- If the NewsAnnouncement table does not exist, the current reviewed `prisma/sql/news-announcements.sql` creates the table, optional media columns and the three unpublished seed announcements.
- If the table already exists, use only the additive `prisma/sql/news-media-links.sql` upgrade. It preserves existing records and avoids reseeding deleted items.
- Apply SQL only to an explicitly approved target database, never from a review deployment. Existing admin authentication and approval gates still apply.
- Hosted preview intentionally uses static review announcements. Its news editor is read-only. No draft/publish persistence can be validated there.
- Before release, test against an isolated database and approved admin test login: create draft with known public media URLs, verify it is not on the public archive, publish and verify both links, edit/clear links, unpublish, and verify the archive and ticker reflect the changes. Confirm the original production site/database remained untouched.
