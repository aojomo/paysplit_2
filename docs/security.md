# Security notes

## Implemented controls

- Protected API routes verify Supabase access tokens server-side and scope records to the
  authenticated internal user.
- Paystack webhooks use the raw request body for signature verification. Dojah callbacks use
  raw-body HMAC verification. Webhook payloads persisted by the API contain a redacted subset rather
  than raw provider data.
- The API independently verifies incoming Paystack salary transactions before recording receipts.
- Salary receipt identity, split execution, transfer references, and ledger postings use unique
  constraints and transaction/row-lock protection against duplicate processing.
- Payout account numbers are stored as AES-256-GCM ciphertext; encryption key material is
  server-only, and account views are masked.
- KYC approval is evaluated and enforced on the server. A widget completion event or frontend status
  does not authorize financial execution.
- Provider adapters reject live mode. No production money movement is enabled.

## Configuration and operational limits

Keep database URLs, provider secrets, `PAYOUT_ENCRYPTION_KEY`, and Observe secrets in private server
settings. `NEXT_PUBLIC_` values are shipped to browsers and must contain only public configuration.
Do not log webhook bodies, credentials, identity numbers, or complete account numbers.

The payout encryption key must be backed up securely. There is no key-rotation workflow yet;
changing the key without an explicit re-encryption process would make existing beneficiary
ciphertext unreadable. Production deployment also needs rate limiting, alerting, a routine
reconciliation worker, reviewed retention/access controls, and a connected operational audit policy.
An `AuditLog` table exists, but product actions are not yet comprehensively written to it.

Provider adapters have fixture/mock coverage only. Paystack Test Mode uses the support-confirmed
legacy HMAC method when the optional timestamped signing secret is absent. A Dojah widget and
webhook subscription were previously reported, but current settings and a provider round trip are
not independently verified. Do not use live credentials or infer successful provider behavior from
tests.
