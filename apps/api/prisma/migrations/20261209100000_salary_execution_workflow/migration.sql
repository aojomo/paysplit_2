-- Durable salary allocation records, provider references, and explicit lifecycle states.

CREATE TYPE "CollectionAccountStatus" AS ENUM ('PENDING', 'ACTIVE', 'FAILED');
CREATE TYPE "SplitAllocationStatus" AS ENUM ('SKIPPED', 'PENDING', 'PROCESSING', 'COMPLETED', 'FAILED', 'REVERSED', 'REQUIRES_RECONCILIATION');
CREATE TYPE "SplitDestinationType" AS ENUM ('WALLET', 'BENEFICIARY');

ALTER TYPE "KycStatus" ADD VALUE 'PENDING';
ALTER TYPE "KycStatus" ADD VALUE 'FAILED';
ALTER TYPE "KycStatus" ADD VALUE 'REQUIRES_REVIEW';
ALTER TYPE "SplitExecutionStatus" ADD VALUE 'BLOCKED';
ALTER TYPE "TransferStatus" ADD VALUE 'REVERSED';

ALTER TABLE "Beneficiary" ADD COLUMN "providerRecipientCode" TEXT;
ALTER TABLE "CollectionAccount" ADD COLUMN "providerCustomerCode" TEXT,
  ADD COLUMN "status" "CollectionAccountStatus" NOT NULL DEFAULT 'PENDING';
ALTER TABLE "Transfer" ADD COLUMN "providerReference" TEXT,
  ADD COLUMN "settlementLedgerTransactionId" TEXT,
  ADD COLUMN "splitAllocationId" TEXT;

CREATE TABLE "SplitAllocation" (
  "id" TEXT NOT NULL,
  "splitExecutionId" TEXT NOT NULL,
  "ruleId" TEXT,
  "destinationType" "SplitDestinationType" NOT NULL,
  "destinationId" TEXT NOT NULL,
  "destinationName" TEXT NOT NULL,
  "method" "SplitMethod" NOT NULL,
  "requestedMinor" BIGINT NOT NULL,
  "allocatedMinor" BIGINT NOT NULL DEFAULT 0,
  "status" "SplitAllocationStatus" NOT NULL,
  "reason" TEXT,
  "ledgerTransactionId" TEXT,
  "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMPTZ(6) NOT NULL,
  CONSTRAINT "SplitAllocation_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "SplitAllocation_amounts_nonnegative" CHECK ("requestedMinor" >= 0 AND "allocatedMinor" >= 0 AND "allocatedMinor" <= "requestedMinor")
);

CREATE UNIQUE INDEX "SplitAllocation_ledgerTransactionId_key" ON "SplitAllocation"("ledgerTransactionId");
CREATE INDEX "SplitAllocation_splitExecutionId_status_idx" ON "SplitAllocation"("splitExecutionId", "status");
CREATE UNIQUE INDEX "SplitAllocation_splitExecutionId_ruleId_key" ON "SplitAllocation"("splitExecutionId", "ruleId");
CREATE UNIQUE INDEX "Beneficiary_providerRecipientCode_key" ON "Beneficiary"("providerRecipientCode");
CREATE UNIQUE INDEX "CollectionAccount_provider_providerCustomerCode_key" ON "CollectionAccount"("provider", "providerCustomerCode");
CREATE UNIQUE INDEX "Transfer_providerReference_key" ON "Transfer"("providerReference");
CREATE UNIQUE INDEX "Transfer_settlementLedgerTransactionId_key" ON "Transfer"("settlementLedgerTransactionId");
CREATE UNIQUE INDEX "Transfer_splitAllocationId_key" ON "Transfer"("splitAllocationId");

ALTER TABLE "SplitExecution" ADD CONSTRAINT "SplitExecution_amounts_valid"
  CHECK ("salaryAmountMinor" > 0 AND "allocatedMinor" >= 0 AND "remainingMinor" >= 0 AND "allocatedMinor" + "remainingMinor" = "salaryAmountMinor");

ALTER TABLE "Transfer" ADD CONSTRAINT "Transfer_settlementLedgerTransactionId_fkey"
  FOREIGN KEY ("settlementLedgerTransactionId") REFERENCES "LedgerTransaction"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "Transfer" ADD CONSTRAINT "Transfer_splitAllocationId_fkey"
  FOREIGN KEY ("splitAllocationId") REFERENCES "SplitAllocation"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "SplitAllocation" ADD CONSTRAINT "SplitAllocation_splitExecutionId_fkey"
  FOREIGN KEY ("splitExecutionId") REFERENCES "SplitExecution"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "SplitAllocation" ADD CONSTRAINT "SplitAllocation_ruleId_fkey"
  FOREIGN KEY ("ruleId") REFERENCES "SplitRule"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "SplitAllocation" ADD CONSTRAINT "SplitAllocation_ledgerTransactionId_fkey"
  FOREIGN KEY ("ledgerTransactionId") REFERENCES "LedgerTransaction"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
