-- Additive only. Run after explicit database mapping verification and approval.
BEGIN;
CREATE TABLE IF NOT EXISTS "AdminEmailCode" (
  "key" TEXT PRIMARY KEY,
  "digest" TEXT NOT NULL,
  "nonce" TEXT NOT NULL,
  "expiresAt" TIMESTAMP(3) NOT NULL,
  "nextRequestAt" TIMESTAMP(3) NOT NULL,
  "windowStart" TIMESTAMP(3) NOT NULL,
  "requestCount" INTEGER NOT NULL,
  "remainingAttempts" INTEGER NOT NULL,
  "version" TEXT NOT NULL
);
COMMIT;
