# News and announcements setup

The review preview intentionally uses the three proposed company-supplied announcements without querying the news table. Preview news editing is read-only, including server-side writes. Production uses only stored published records, sorted by display order.

For an explicitly approved release:

1. Verify the intended target database and confirm a current backup. Use an isolated database for pre-production mutation testing.
2. Apply the additive script once: `npx prisma db execute --schema prisma/schema.prisma --file prisma/sql/news-announcements.sql`. Do not run a destructive schema reset. No migration was applied by this branch.
3. Confirm the three initial items exist as **drafts**. The SQL preserves existing items on conflict; it may recreate a previously deleted seed as a draft, so it is not a routine deployment command.
4. Sign into the existing administrator account at `/admin/login` with a configured session secret. Use `/admin/news` to edit, review, publish/unpublish, reorder or delete. Publish only wording the company has confirmed. If the review preview is approved, publication of the approved draft entries still requires this deliberate step.
5. Confirm only published items appear in the homepage ticker. Missing/unavailable storage yields no published items and an admin setup message, not stale draft preview data.

The admin login requires configured credentials (or a valid database-admin account) and a signing secret of at least 32 characters in all environments. The preview-only fallback credentials and secret were removed; do not invent temporary production credentials or share them in messages. Existing sessions signed by a weak or missing prior default will no longer be accepted.

No database connection is required for the static hosted news preview. To test actual writes, use a separately provisioned local/staging database and valid configured administrator; do not point test mutation flows at the production database.
