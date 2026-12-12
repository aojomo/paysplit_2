# PaySplit

PaySplit helps salaried users decide where a confirmed salary payment should go. Users create
internal savings Wallets and external Beneficiaries, then configure ordered fixed-amount or
percentage split rules. Once a salary payment has been verified by the API, PaySplit records the
receipt, allocation outcomes and balanced ledger postings. It is a financial execution workflow,
rather than a static budget or expense tracker: the displayed history is built from persisted
payment, allocation, transfer and ledger records.

## Project links

- Source repository: [github.com/aojomo/paysplit_2](https://github.com/aojomo/paysplit_2)
- Deployed frontend URL supplied for this project:
  [pay-split-xi.vercel.app](https://pay-split-xi.vercel.app/)
- Deployed API URL supplied for this project:
  [paysplit-api-nhk2.onrender.com](https://paysplit-api-nhk2.onrender.com)
- API health route:
  [paysplit-api-nhk2.onrender.com/health](https://paysplit-api-nhk2.onrender.com/health)
- Figma design:
  [PaySplit design file](https://www.figma.com/design/lvhOGOmnrBQYJDRNdbIP9D/PaySplit?node-id=6239-53883)

The web and API URLs above are the deployment addresses provided for the project. This repository
review does not independently certify current host availability or a successful provider round trip;
see [deployment](docs/deployment.md) and [project status](docs/project-status.md).

## What is implemented

- Supabase Auth registration, email verification, login and recovery, with API-side identity
  verification and internal user provisioning.
- Onboarding and a provider-independent KYC state model, with a Dojah sandbox adapter. Identity
  approval remains server-controlled.
- Salary collection account setup through Paystack's test-mode Dedicated Virtual Account flow.
  Paystack Support confirmed DVA is available only to registered businesses in Nigeria and in Live
  Mode, while this assessment intentionally stays in Test Mode. The limitation and evidence are
  documented in [Challenges and limitations](docs/CHALLENGES_AND_LIMITATIONS.md).
- Owner-scoped Wallet and Beneficiary management. Beneficiary account numbers are encrypted at rest
  and displayed in masked form.
- Fixed and percentage split rules, calculated using integer minor units. Percentages are based on
  original salary; fixed rules allocate in full or are skipped.
- Salary receipt ingestion, duplicate protection, execution records, double-entry ledger postings,
  Wallet allocations and Beneficiary transfer reservations.
- An opt-in mock payment adapter for a separate assessment demo API/database. It creates clearly
  labeled simulated salary receipts and transfer outcomes through the same KYC, split and ledger
  workflow; it is not enabled on the existing production deployment and does not move money.
- Provider status reconciliation, transaction history and transaction detail views. A transfer is
  not shown as successful until confirmed by the provider.
- Persisted notification records and user notification preferences. These records do not mean that
  email or push messages were delivered.
- An admin interface and backend routes protected by a Supabase-authenticated user with persisted
  `ADMIN` role.

Paystack and Dojah code is restricted to test/sandbox use. Provider adapters and financial flows
have mock/fixture tests, not verified live-provider round trips. The Paystack DVA Test-Mode
limitation and other deployment constraints are described in
[Challenges and limitations](docs/CHALLENGES_AND_LIMITATIONS.md).

## Run locally

Requirements: Node.js 24+ and pnpm 11.24.0. From the repository root:

```sh
pnpm install
Copy-Item apps/api/.env.example apps/api/.env
Copy-Item apps/web/.env.example apps/web/.env.local
```

Fill in your own Supabase and PostgreSQL configuration in the ignored local env files. Generate a
private 32-byte `PAYOUT_ENCRYPTION_KEY`; keep all provider credentials server-side and use
test/sandbox credentials only. See [setup and installation](docs/getting-started.md) and the
[environment variable reference](docs/environment-variables.md).

In separate terminals, run `pnpm dev:api` and `pnpm dev:web`. The web app defaults to
<http://localhost:3000>; the API defaults to <http://localhost:4000>, Swagger is at `/docs`, and the
process health route is `/health`.

## Assessment deliverables

- Public source: [GitHub repository](https://github.com/AYD-7/PaySplit)
- Deployed frontend: [PaySplit web app](https://pay-split-xi.vercel.app/)
- Setup, architecture, implementation approach and tool choices: see documentation below.
- Testing instructions and current evidence: [testing and quality](docs/testing.md)
- Demo video: **To be added before submission.** See the
  [3–5 minute recording outline](docs/DEMO_VIDEO.md).

## Documentation

### Start here and implementation

- [Documentation index](docs/README.md)
- [Project overview](docs/project-overview.md)
- [Current project status and verification evidence](docs/project-status.md)
- [Setup and installation](docs/getting-started.md)
- [Architecture and implementation approach](docs/architecture.md)
- [Tools and technology choices](docs/submission/tool-choice.md)
- [Technology stack reference](docs/technology-stack.md)
- [Feature and user-flow index](docs/features/README.md)
- [API routes and contracts](docs/api-documentation.md)

### Data, security and operations

- [Database and financial design](docs/database-design.md)
- [Authentication and authorization](docs/authentication-and-authorization.md)
- [Authentication and email verification](docs/authentication.md)
- [Roles and permissions](docs/roles-and-permissions.md)
- [Security controls and limitations](docs/security.md)
- [Environment variables](docs/environment-variables.md)
- [Admin and assessor guide](docs/ADMIN_AND_ASSESSOR_GUIDE.md)
- [Deployment guide](docs/deployment.md)
- [Testing and quality](docs/testing.md)
- [Troubleshooting](docs/TROUBLESHOOTING.md)
- [Challenges and limitations](docs/CHALLENGES_AND_LIMITATIONS.md)
- [Demo video outline](docs/DEMO_VIDEO.md)

### Feature and integration details

- [Wallets](docs/features/wallets.md)
- [Beneficiaries](docs/features/beneficiaries.md)
- [Split rules](docs/features/split-rules.md)
- [Salary processing](docs/features/salary-processing.md)
- [Ledger and transactions](docs/features/ledger-and-transactions.md)
- [Collection accounts](docs/features/collection-accounts.md)
- [KYC workflow](docs/features/kyc.md)
- [Feature authentication flow](docs/features/authentication.md)
- [Notification preferences and delivery](docs/features/notifications.md)
- [Paystack integration](docs/integrations/payments.md)
- [Dojah KYC integration](docs/integrations/kyc-provider.md)
- [Email configuration](docs/integrations/email.md)
- [Monitoring](docs/integrations/monitoring.md)
- [Engineering decisions](docs/decisions/README.md)

The API workspace also has its own [developer README](apps/api/README.md), and the web workspace has
a [frontend README](apps/web/README.md).
