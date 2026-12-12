# Project status

Updated 11 December 2026. This page distinguishes implemented code, local automated checks and
external deployment/provider evidence. A green local build does not prove a remote deployment or a
provider round trip.

## Implemented in the repository

- Next.js user and administrator interfaces for authentication, onboarding, dashboard, Wallets,
  Beneficiaries, split rules, KYC, settings, transactions and admin activity.
- Supabase Auth verification with internal profile provisioning and persisted `CUSTOMER`/`ADMIN`
  role checks.
- Prisma/PostgreSQL records for collection accounts, receipts, split executions and outcomes,
  transfers, KYC attempts, notifications and ledger postings.
- Integer-minor-unit split calculations and balanced double-entry financial postings.
- Paystack test-mode webhook, DVA and transfer adapters; raw-body signature verification and
  explicit reconciliation for uncertain transfer status.
- Dojah sandbox KYC adapter, signed webhook handling and server-enforced verification states.
- Encrypted Beneficiary account details, owner-scoped API reads and transaction history.
- Admin APIs protected by both authentication and persisted-role authorization.

## Verification performed for this documentation and UX update

- API lint: passed.
- Web lint: passed.
- API TypeScript check (`tsc --noEmit -p tsconfig.build.json`): passed.
- Web TypeScript check (`tsc --noEmit`): passed.
- API unit suite: 18 files, 56 tests passed. Provider calls in tests use fixtures/mocks.
- API e2e suite: 1 file, 1 test passed; this is the configured starter API check, not full workflow
  coverage over a production database.
- API production build: passed.
- Web production build: passed.
- Prisma schema validation: passed; Prisma Client generation completed to the ignored generated
  directory. No migration was run and no database was contacted for these checks.
- Full repository `pnpm format:check`: fails on formatting warnings in files outside this change.
  The changed source and documentation files pass a targeted Prettier check; unrelated files were
  left untouched.
- `git diff --check`: passed; Git emitted only line-ending normalization notices.
- No browser-driven interaction or screenshot test was run. The UX changes were checked through
  source behavior, lint, type checks and production compilation.

## External services and deployment evidence

- The project owner supplied Vercel frontend URL `https://pay-split-xi.vercel.app/` and Render API
  URL `https://paysplit-api-nhk2.onrender.com`. Current deployment commit, status, health response,
  environment values and database connectivity were not independently checked in this task.
- `GET /health` exists in the API and returns a process-level JSON response. That route does not
  establish database or provider health; remote reachability was not tested here.
- A Dojah sandbox widget ID and webhook subscription were previously reported as configured by the
  project owner. Current Dojah dashboard/Render settings and a real callback round trip were not
  independently verified.
- Paystack test integration exists, but test Dedicated NUBAN provisioning has returned HTTP 403
  (`Dedicated NUBAN is not available for your business`). Provider eligibility remains unresolved.
  Paystack Support confirmed the legacy Test Mode webhook method uses `PAYSTACK_SECRET_KEY` and
  `X-Paystack-Signature`; tests do not constitute a real webhook round trip.
- No real provider round trip or live money movement is claimed. Provider operations remain in
  test/sandbox mode.

## Database and migrations

Migration files are in `apps/api/prisma/migrations`; their presence does not prove that a particular
database applied them. A previous read-only review on 9 December 2026 reported the initial,
collection-account encryption and salary-execution migrations as applied and
`20261209110000_kyc_provider_workflow` as pending on the database then inspected. It also noted a
project-reference mismatch that prevented confidently identifying that database as the same project
configured for API Auth. Recheck the intended project's history before deployment; no migration was
applied during this task.

## Remaining before a production pilot

- Independently verify current Render/Vercel deployment commit, health and runtime environment.
- Confirm Render, Vercel and PostgreSQL belong to the intended matching Supabase project.
- Resolve Paystack test DVA eligibility and complete real sandbox tests for incoming salary and
  outgoing transfer callbacks.
- Verify the previously reported Dojah widget, webhook subscription, signing secret and callback
  delivery in the current sandbox setup.
- Review pending migrations and existing account-number ciphertext before relying on old collection
  account records.
- Add browser E2E tests, monitored dependency health, alerting and scheduled reconciliation.
- Complete provider, regulatory, security and operational review. Live money movement is not enabled
  by this implementation.
