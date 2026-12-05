-- Apply only after approved database target is explicitly confirmed.
-- Existing announcement table only. Does not seed or update existing announcements.
BEGIN;
ALTER TABLE "NewsAnnouncement" ADD COLUMN IF NOT EXISTS "photoUrl" VARCHAR(2048);
ALTER TABLE "NewsAnnouncement" ADD COLUMN IF NOT EXISTS "videoUrl" VARCHAR(2048);
COMMIT;
