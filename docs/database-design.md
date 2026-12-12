# Database and financial design

The PostgreSQL schema is defined in `apps/api/prisma/schema.prisma`. Prisma CLI reads `DIRECT_URL`
through `apps/api/prisma7.config.ts`; the running API uses `DATABASE_URL` with the Prisma PostgreSQL
adapter. A repository migration is not proof that the target database has applied it. Confirm the
project identity and migration status before any deployment migration.

## Product and financial records

- `User` is the application identity linked uniquely to the Supabase UUID in `authUserId`;
  `UserProfile` stores profile and notification preferences.
- `Wallet`, `Beneficiary`, and `SplitRule` model user destinations and ordered instructions. A
  destination can have at most one associated split rule under the current unique constraints.
- `CollectionAccount` holds provider account identity plus encrypted account details and a last-four
  display value.
- `Payment` and `SalaryReceipt` represent provider payment state and a verified incoming salary
  receipt.
- `SplitExecution` is unique per salary receipt; `SplitAllocation` records each rule outcome,
  including skipped or failed allocations.
- `Transfer` tracks the Beneficiary payout, provider references, status and reconciliation
  requirement.
- `LedgerAccount`, `LedgerTransaction`, and `LedgerEntry` form the append-only double-entry record.
- `WebhookEvent` uses provider event identity for deduplication and stores only a redacted payload
  subset.
- `KYCVerification` stores provider reference, status, timestamps and a non-sensitive failure code.
  The application does not persist submitted identity numbers, document images or raw KYC payloads.

Beneficiary bank-account numbers are encrypted with AES-256-GCM. Only the suffix is exposed to the
interface. The encryption key is server-only and must be backed up securely; there is no
key-rotation procedure in the current project.

## Money representation and ledger

Money uses integer minor units (kobo for NGN), persisted as `BigInt` and serialized as integer
strings at JSON boundaries. Binary floating-point arithmetic is avoided. A ledger transaction
contains positive debit and credit entries whose totals balance in the same currency. Entries are
not edited to represent later events; a reversal is recorded using compensating entries. Wallet
balances are calculated from ledger entries rather than a mutable balance column.

Typical postings are:

| Event                   | Debit                | Credit                  |
| ----------------------- | -------------------- | ----------------------- |
| Confirmed salary        | Provider clearing    | User collection account |
| Wallet allocation       | Collection account   | Wallet account          |
| Beneficiary reservation | Collection account   | Beneficiary clearing    |
| Confirmed payout        | Beneficiary clearing | Provider clearing       |
| Failed payout release   | Beneficiary clearing | Collection account      |

The salary receipt, split execution, allocation outcomes and local balanced postings are committed
atomically. Percentage rules use integer basis points against the original salary amount. Fixed
rules allocate in full or are skipped when the remaining funds are insufficient. Any unallocated
amount remains in the collection account. A projected or expected payday is not a payment event and
cannot trigger allocation.

Unique constraints and transaction/row-lock boundaries protect provider events, payment references,
salary receipt executions, and ledger idempotency keys from duplicate processing. Manual Run Now
uses the receipt-level execution guard rather than creating a second allocation.

For an external payout, a reservation posting commits before the Paystack request. Provider network
calls are outside database transactions. A clear provider rejection can release the reservation;
timeouts or ambiguous responses require reconciliation against the existing provider reference. The
system does not blindly retry an uncertain transfer or mark it successful before confirmation.

## Migrations

Migration files live in `apps/api/prisma/migrations`. The KYC workflow migration
`20261209110000_kyc_provider_workflow` adds nullable consent and failure-code columns. Review the
exact migration and configured database before applying it.

From the repository root, these commands validate and inspect without applying changes:

```sh
pnpm --dir apps/api exec prisma validate --config prisma7.config.ts
pnpm --dir apps/api exec prisma migrate status --config prisma7.config.ts
```

Only after confirming the intended Supabase project and reviewing pending migrations should an
operator run `pnpm --dir apps/api exec prisma migrate deploy --config prisma7.config.ts`. Do not use
`db push`, reset, or migration-resolution commands against a database containing application data.
