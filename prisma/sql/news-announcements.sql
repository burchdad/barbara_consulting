-- Apply only after approval, against the explicitly confirmed target database.
-- Additive and idempotent; never resets edits or republishes deleted items except if
-- the operator deliberately reapplies the seed. Run this once on initial setup.
BEGIN;
CREATE TABLE IF NOT EXISTS "NewsAnnouncement" (
  "id" TEXT PRIMARY KEY,
  "title" VARCHAR(120) NOT NULL,
  "summary" VARCHAR(350) NOT NULL,
  "displayOrder" INTEGER NOT NULL DEFAULT 0,
  "isPublished" BOOLEAN NOT NULL DEFAULT false,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL
);
-- Nullable media fields for both newly created and existing announcement tables.
ALTER TABLE "NewsAnnouncement" ADD COLUMN IF NOT EXISTS "photoUrl" VARCHAR(2048);
ALTER TABLE "NewsAnnouncement" ADD COLUMN IF NOT EXISTS "videoUrl" VARCHAR(2048);
CREATE INDEX IF NOT EXISTS "NewsAnnouncement_isPublished_displayOrder_idx" ON "NewsAnnouncement" ("isPublished", "displayOrder");
INSERT INTO "NewsAnnouncement" ("id","title","summary","displayOrder","isPublished","updatedAt") VALUES
  ('gmts-news-academy-2027','GMTS Cybersecurity Academy — coming January 3, 2027','GMTS announces the planned launch of its Cybersecurity Academy on January 3, 2027.',10,false,CURRENT_TIMESTAMP),
  ('gmts-news-st-kitts-nevis','International trade mission to St. Kitts and Nevis','GMTS reports an international trade mission to St. Kitts and Nevis led by Chief Strategy Officer Danielle Carr.',20,false,CURRENT_TIMESTAMP),
  ('gmts-news-cumto','CUMTO and SBTTAC memorandum of understanding','GMTS reports that CUMTO signed an MOU with SBTTAC for transportation, logistics and IT support.',30,false,CURRENT_TIMESTAMP)
ON CONFLICT ("id") DO NOTHING;
COMMIT;
