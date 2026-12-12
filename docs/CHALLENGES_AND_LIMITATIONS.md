# Challenges and current limitations

This record distinguishes code that exists from behavior that has been verified with a real service.
The repository has fixtures and mocked tests; those are not substitutes for provider or deployment
round trips.

## Supabase project references

- **What happened:** The frontend and API have separate Supabase configuration, and the project
  history identified mismatched project references in local/deployed settings.
- **Why:** Supabase Auth identity verification and the database-backed app profile must refer to the
  intended, matching project.
- **Response/status:** The configuration is environment-specific and not committed. The code does
  not itself prove that the current Render, Vercel and database settings point to one project.
- **Next step:** Compare the project reference in Render's `SUPABASE_URL`, Vercel's public Supabase
  URL, and the Supabase database project without exposing keys.

## Prisma schema and migration synchronization

- **What happened:** The project has accumulated additive and encryption-related migrations; a prior
  read-only review found a KYC workflow migration pending on the checked database, while the
  account-number encryption migration needed data-safety review because it drops a plaintext column
  without backfill.
- **Response/status:** Migration files and schema are in the repository. Do not infer deployed state
  from those files or apply a migration until the target database and schema are checked.
- **Next step:** Review the current migration history and inspect whether the encrypted account
  fields were populated before relying on old collection-account rows.

## Profile provisioning race

- **What happened:** Parallel first authenticated requests could race while creating the unique
  `UserProfile.userId` row and produce Prisma P2002.
- **Why:** Prisma's empty-update upsert can be emulated as a read followed by insert; both requests
  can observe no profile.
- **Response/status:** `UsersService` recognizes the specific unique-key conflict, reads the row
  created by the competing request, and rethrows unrelated database errors. A service test covers
  the conflict path.
- **Next step:** Keep the conflict handling narrow and retain the concurrency regression test.

## Render startup and Vercel workspace installation

- **What happened:** The API previously failed Nest startup because `AdminModule` did not import the
  module exporting `UsersService`; Vercel also detected a workspace lockfile mismatch when it used
  an outdated app-local lockfile.
- **Response/status:** `AdminModule` imports `AuthModule` and `UsersModule`; the root pnpm workspace
  lockfile is canonical. Render uses the API workspace's compiled entry point. These source fixes do
  not independently prove the latest deployed release started successfully.
- **Next step:** Verify deployment commit, logs and `/health` from the provider dashboards.

## Paystack Dedicated Virtual Account Test-Mode Limitation

Paystack Support confirmed that Dedicated Virtual Accounts (DVA) are available only to registered
businesses in Nigeria and can only be accessed in Live Mode. The support response also linked to
Paystack's
[business upgrade guidance](https://support.paystack.com/en/articles/2128898#upgrade_your_starter_business).

The PaySplit assessment integration was intentionally kept in Test Mode. As a result, actual
Paystack DVA provisioning could not be demonstrated in the assessment environment. This reflects the
provider eligibility and mode limitation confirmed by Support; it is not evidence that PaySplit's
salary-processing implementation is broken, nor a claim that DVA is unavailable to every business or
in every test environment.

An opt-in mock payment provider was introduced to demonstrate the salary-receipt, split-execution,
ledger, Wallet allocation, Beneficiary transfer, and transaction-history workflows without
processing real money. Mock activity is explicitly simulated and does not create a real bank account
or represent a real payment. The supporting
[Paystack Support email screenshot](evidence/paystack-dva-test-mode-limitation.png) is included as
assessment evidence.

## Paystack identity and Dojah KYC

- **What happened:** Paystack's customer identification requirements are separate from Dojah's
  identity-verification workflow. A Dojah approval does not establish Paystack DVA eligibility.
- **Response/status:** The API enforces its KYC result server-side; provider access remains test or
  sandbox only. Paystack and Dojah adapters have fixture coverage but no verified real callback or
  sandbox round trip in this code-review record.
- **Next step:** Confirm each provider's requirements independently and test signed success,
  failure, incomplete and retry/reconciliation paths in each provider sandbox before relying on it.

## Supabase Auth email

- **What happened:** Users may not immediately see confirmation mail or may find it in spam.
- **Why:** Authentication mail is sent by Supabase Auth using its configured SMTP provider; the
  application only knows the auth request result.
- **Response/status:** The frontend retains resend behavior and now advises checking Spam/Junk
  without claiming delivery. Resend is configured in Supabase SMTP, not called by the API.
- **Next step:** Verify the SMTP sender/domain and Supabase Auth email templates and redirect URLs.

## Free hosting and operational scope

- **What happened:** Render free services can sleep, and first requests may take longer. A simple
  process health response does not establish database or provider health.
- **Response/status:** The landing page performs a bounded anonymous health request and keeps the
  page interactive. The API `/health` response is process-level only. Current deployment status must
  be checked in Render/Vercel; the provided URLs are not deployment evidence by themselves.
- **Next step:** Add monitored database/provider health, alerting, an automated reconciliation
  worker, and an operational incident process before a real-money pilot.

## Other current limits

- No real provider sandbox round trip has been claimed or verified here; live money movement remains
  disabled.
- The API has a test suite, but the web workspace has no standalone component test or browser E2E
  suite.
- Notification preferences and in-app notification records exist, but email/push delivery is not
  implemented by PaySplit.
- Production compliance, data-retention, key rotation, rate limiting and operational review remain
  necessary before handling real funds or identity decisions.
