-- Store KYC consent and a non-sensitive provider failure code. Identity data remains with the provider.
ALTER TABLE "KYCVerification"
  ADD COLUMN "consentedAt" TIMESTAMPTZ(6),
  ADD COLUMN "failureCode" TEXT;
