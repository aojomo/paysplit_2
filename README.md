# PaySplit

PaySplit is a fintech application that gives salaried users more control over how their income is distributed. Users can create savings Wallets, add external Beneficiaries and set up automated split rules using fixed amounts or percentages. When an incoming salary payment is successfully verified by the API, the platform processes the configured allocations, records the payment and maintains balanced ledger entries. Every transaction and allocation is stored, allowing users to review how their money is distributed through their transaction history.

## Project links

- Source repository: [github.com/aojomo/paysplit_2](https://github.com/aojomo/paysplit_2)
- Deployed frontend URL supplied for this project:
  [paysplit-2.vercel.app](https://paysplit-2.vercel.app/)
- Deployed API URL supplied for this project:
  [paysplit-2.onrender.com](https://paysplit-2.onrender.com)
- API health route:
  [paysplit-2.onrender.com/health](https://paysplit-2.onrender.com/health)
- Figma design:
  [PaySplit design file](https://www.figma.com/design/lvhOGOmnrBQYJDRNdbIP9D/PaySplit?node-id=6239-53883)

The links above provide access to the project's source code, deployed frontend, backend API and design reference. The deployment addresses are the ones supplied for this project. Their current availability and successful payment-provider connections have not been independently verified. For more information, see [deployment](docs/deployment.md) and [project status](docs/project-status.md).

## Features and implementation

- **User authentication:** Supabase Auth supports account registration, email verification, login and password recovery. The API also verifies user identity and creates the corresponding application user records.
- **Onboarding and KYC:** The application supports an onboarding process and a provider-independent KYC state model connected to a Dojah sandbox adapter. Final identity approval is controlled by the server.
- **Salary collection:** Users can set up salary collection accounts through Paystack's test-mode Dedicated Virtual Account integration. Paystack Support confirmed that DVA is available only to registered businesses in Nigeria and in Live Mode. This assessment uses Test Mode. More details are available in [Challenges and limitations](docs/CHALLENGES_AND_LIMITATIONS.md).
- **Wallets and beneficiaries:** Users can create and manage their own savings Wallets and external Beneficiaries. Beneficiary account numbers are encrypted when stored and displayed in a masked format.
- **Automated split rules:** Users can create fixed-amount and percentage-based allocation rules. Calculations use integer minor units, percentages are calculated from the original salary amount, and fixed allocations are either completed in full or skipped.
- **Salary processing:** The system records incoming salary receipts, prevents duplicate processing, creates split execution records and maintains double-entry ledger postings. It also handles Wallet allocations and reserves funds for Beneficiary transfers.
- **Mock payment option:** An optional mock payment adapter is available for a separate assessment demo API/database. It produces clearly identified simulated salary receipts and transfer outcomes using the same KYC, split and ledger workflow. It is not enabled on the existing production deployment and does not move actual money.
- **Transaction tracking:** Users can view their transaction history and individual transaction details. Provider statuses are reconciled before a transfer is marked successful.
- **Notifications:** The application stores notification records and user notification preferences. These records do not indicate that email or push notifications have been delivered.
- **Administration:** An admin interface and protected backend routes are available to authenticated users with a persisted `ADMIN` role.

Paystack and Dojah integrations are configured for test and sandbox use. Automated tests use mocks and fixtures to verify provider adapters and financial workflows; successful live-provider round trips have not been verified. The Paystack DVA Test-Mode restriction and other known limitations are documented in [Challenges and limitations](docs/CHALLENGES_AND_LIMITATIONS.md).

## Run locally

**Requirements:** Node.js 24+ and pnpm 11.24.0.

From the root directory of the project, install the dependencies:

```sh
pnpm install
```

Create the local environment files:

```powershell
Copy-Item apps/api/.env.example apps/api/.env
Copy-Item apps/web/.env.example apps/web/.env.local
```

Add your own Supabase and PostgreSQL configuration to the local environment files. Generate a private 32-byte `PAYOUT_ENCRYPTION_KEY`. Keep provider credentials on the server and use test or sandbox credentials only.

For additional instructions, see [setup and installation](docs/getting-started.md) and the [environment variable reference](docs/environment-variables.md).

Start the API and frontend in separate terminals:

```bash
pnpm dev:api
```

```bash
pnpm dev:web
```

The web application runs by default at <http://localhost:3000>; the API runs at <http://localhost:4000>. Additional API resources:
- Swagger documentation: `/docs`
- API health check: `/health`

## Assessment deliverables

- **Source code:** [GitHub repository](https://github.com/aojomo/paysplit_2)
- **Live application:** [PaySplit web app](https://paysplit-2.vercel.app/)
- **Implementation details:** Setup instructions, architecture, development approach and technology choices are covered in the project documentation.
- **Testing:** See [testing and quality](docs/testing.md) for test instructions and available verification evidence.
- **Demo video:** A completed project walkthrough is available. See the [3-5 minute recording outline](docs/DEMO_VIDEO.md).

## Documentation

### Getting started and project implementation

- [Documentation index](docs/README.md)
- [Project overview](docs/project-overview.md)
- [Current project status and verification evidence](docs/project-status.md)
- [Setup and installation](docs/getting-started.md)
- [Architecture and implementation approach](docs/architecture.md)
- [Tools and technology choices](docs/submission/tool-choice.md)
- [Technology stack reference](docs/technology-stack.md)
- [Feature and user-flow index](docs/features/README.md)
- [API routes and contracts](docs/api-documentation.md)

### Database, security and system operations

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

### Features and third-party integrations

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

The API workspace also has its own [developer README](apps/api/README.md), and the web workspace has a [frontend README](apps/web/README.md).
