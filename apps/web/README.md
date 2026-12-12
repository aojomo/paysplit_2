# PaySplit web app

The web app uses Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS 4. It provides
account access, Wallet and Beneficiary setup, split rules, KYC status, and transaction history.

## Local development

From the repository root:

```sh
pnpm dev:web
pnpm lint:web
pnpm build:web
```

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SUPABASE_URL`,
`NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, and `NEXT_PUBLIC_API_URL`. These values are public browser
configuration; do not place server or provider secrets in this file. The API separately verifies
Supabase access tokens and enforces data ownership and KYC restrictions.

There is no dedicated frontend test script yet. Build and lint are the available automated checks
for this workspace. See [environment configuration](../../docs/environment-variables.md) and
[API documentation](../../docs/api-documentation.md).
