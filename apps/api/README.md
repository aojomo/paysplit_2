# PaySplit API

The API is a NestJS 12 ESM application. It verifies Supabase access tokens, authorizes requests
against the internal user ID, and stores product and financial records in PostgreSQL through Prisma
7 and the PostgreSQL driver adapter.

## Local commands

Run commands from the repository root unless shown otherwise:

```sh
pnpm dev:api
pnpm build:api
pnpm lint:api
pnpm test:api
pnpm test:e2e:api
```

The app listens on `PORT` or port 4000 by default. Open `/docs` for Swagger and `/health` for the
process health response.

## Database

The runtime adapter reads `DATABASE_URL`. Prisma CLI reads `DIRECT_URL` from `prisma7.config.ts`.
Inspect migration state with:

```sh
pnpm --dir apps/api exec prisma migrate status --config prisma7.config.ts
```

Validate and generate the client with the same config. Apply reviewed migrations with
`prisma migrate deploy`; do not use reset or schema push for a database that contains application
data.

## Financial processing

`payments/` owns Paystack-specific validation and execution orchestration. `split-engine/`
calculates allocations; `ledger/` validates balanced postings; `transactions/` exposes persisted
financial outcomes. External provider requests are made outside database transactions. See
[salary processing](../../docs/features/salary-processing.md) and
[payment integration notes](../../docs/integrations/payments.md).

Paystack and Dojah are test/sandbox-only in this repository. A mock-based passing test is not
evidence of a provider sandbox round trip.
