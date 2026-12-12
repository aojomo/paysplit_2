# Project overview

PaySplit helps salaried users allocate a confirmed incoming salary between internal savings Wallets
and external Beneficiaries. Users set ordered fixed-amount or percentage rules, view actual receipt
and allocation records, and manage verification status. An expected salary date is informational; it
never authorizes a posting or payment.

The current implementation is a Next.js browser app, a NestJS API, Supabase Auth, PostgreSQL with
Prisma 7, a double-entry ledger, and test/sandbox-only Paystack and Dojah adapters. See
[architecture](architecture.md) for how these parts communicate.

## Financial rules

- Money is represented as integer minor units (kobo for NGN); calculations use `bigint`.
- Percentage rules use the original confirmed salary amount and integer basis points.
- Rules run by priority, creation time, and stable ID. A fixed rule either receives its full amount
  or is skipped when funds remaining are insufficient.
- Unallocated funds remain in the collection account.
- Ledger postings contain balanced debit and credit entries in a single currency. Wallet balances
  are derived from those entries.
- A salary receipt has one execution. Provider event IDs, provider payment IDs, row locks, and
  unique constraints prevent duplicate allocation.
- Beneficiary funds are reserved before transfer initiation. An uncertain transfer is reconciled
  before any retry. Only a provider-confirmed outcome settles or releases the reservation.
- The server checks the latest KYC state before financial execution. Frontend state is not trusted
  for payment or verification decisions.

## Implemented and out of scope

Wallet, Beneficiary, split-rule, salary receipt, transfer, ledger, transaction-history,
authentication, KYC status, and administrator workflows are represented in the API and web app.
Provider adapters are restricted to test/sandbox mode. No credentialed Paystack or Dojah round trip
has been verified.

Direct transactional email/push delivery, statements, scheduled reconciliation workers, mobile
clients, production money movement, and live provider support are not implemented. Authentication
emails are sent by Supabase Auth through its separately configured SMTP service. The project does
not claim that a feature is available merely because its schema or planned documentation exists.
