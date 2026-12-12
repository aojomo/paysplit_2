-- Collection account numbers are financial identifiers and are stored encrypted,
-- with only a masked suffix available for display. The previous column was empty
-- in the verified assessment database when this migration was prepared.
ALTER TABLE "CollectionAccount"
  DROP COLUMN "accountNumber",
  ADD COLUMN "accountNumberCiphertext" TEXT,
  ADD COLUMN "accountNumberLast4" TEXT;
