# Testing and quality checks

Run checks from the repository root:

```sh
pnpm test:api
pnpm test:e2e:api
pnpm lint:api
pnpm lint:web
pnpm format:check
pnpm build:api
pnpm build:web
pnpm --dir apps/api exec prisma validate --config prisma7.config.ts
pnpm --dir apps/api exec prisma generate --config prisma7.config.ts
```

The API suite uses Vitest. Unit tests cover split arithmetic, ledger posting, webhook signatures,
KYC provider decisions, and KYC service behavior. `apps/api/test/financial-flow.integration.spec.ts`
composes API services with an in-memory Prisma fixture and mocked Paystack calls. It covers signed
salary delivery and deduplication, allocations, balanced ledger entries, pending and failed
transfers, settlement, duplicate Run Now, transaction history, and ownership. It is not a
database-backed HTTP test or a real provider test.

The current e2e suite contains a small API root-route check. The web workspace has lint and
production build scripts, but no separate frontend test suite. No browser automation suite is
configured.

Prisma 7 generates TypeScript client sources into the ignored `apps/api/generated/prisma` directory.
The Nest build compiles these into `apps/api/dist`; the Vitest resolver points source-level `.js`
imports at the generated TypeScript so tests do not load stale ignored JavaScript files.

Provider fixtures validate request mapping and status handling only. They do not demonstrate that
Paystack or Dojah credentials, accounts, webhooks, or sandbox round trips work.
