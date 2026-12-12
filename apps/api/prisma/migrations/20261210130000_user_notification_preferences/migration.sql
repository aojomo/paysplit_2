ALTER TABLE "UserProfile"
  ADD COLUMN "salaryNotifications" BOOLEAN NOT NULL DEFAULT true,
  ADD COLUMN "transferNotifications" BOOLEAN NOT NULL DEFAULT true;
