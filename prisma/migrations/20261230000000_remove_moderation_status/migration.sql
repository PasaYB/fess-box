-- Menfess no longer goes through moderation: every submission is public
-- immediately, so the review status column is removed.
DROP INDEX IF EXISTS "Menfess_status_createdAt_idx";
ALTER TABLE "Menfess" DROP COLUMN "status";
CREATE INDEX "Menfess_createdAt_idx" ON "Menfess"("createdAt");
