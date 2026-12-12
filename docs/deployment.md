# Deployment readiness

The project owner supplied these deployment URLs: Vercel frontend `https://pay-split-xi.vercel.app/`
and Render API `https://paysplit-api-nhk2.onrender.com`. Their current availability and dashboard
settings are not independently verified by this document update; a URL alone is not evidence of a
healthy release.

## Web app on Vercel

Set Vercel's Root Directory to `apps/web`. Keep workspace installation anchored to the repository
root lockfile `pnpm-lock.yaml`; use the web workspace's `pnpm run build` build command. Set
`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, and `NEXT_PUBLIC_API_URL` for
each deployment environment. These values are public browser configuration; never place server
secrets in Vercel's `NEXT_PUBLIC_` variables.

Add the deployed callback URL to Supabase Auth's allowed redirect URLs. Confirm email verification
and recovery links return to the correct production origin.

## API on Render

Set Render's Root Directory to the repository root. The previously verified commands are:

**Build command**

```sh
pnpm install --frozen-lockfile && pnpm --dir apps/api exec prisma generate --config prisma7.config.ts && pnpm build:api
```

**Start command**

```sh
pnpm --filter api start:prod
```

The Nest app listens on the platform-provided `PORT` or defaults to 4000. Configure private API
variables from [the environment reference](environment-variables.md), including `DATABASE_URL`,
`DIRECT_URL`, matching Supabase Auth settings, `WEB_ORIGIN`, and `PAYOUT_ENCRYPTION_KEY`.

Set `WEB_ORIGIN` to the exact deployed web origin. The API currently allows one CORS origin.
Configure provider webhook URLs to:

- `https://<api-host>/webhooks/paystack`
- `https://<api-host>/webhooks/dojah`

Both controllers require raw request bytes for signature validation. Verify the endpoints are
reachable over HTTPS and keep provider secrets only in Render's server environment.

## Database release step

Before running migrations, compare the direct database URL to the intended Supabase project and
inspect migration history. Apply only reviewed migrations:

```sh
pnpm --dir apps/api exec prisma migrate status --config prisma7.config.ts
pnpm --dir apps/api exec prisma migrate deploy --config prisma7.config.ts
```

Do not run reset, schema push, or migration resolution commands on a database with application data.
Verify migration history and schema after deployment.

## Deployment and readiness notes

Paystack and Dojah adapters are restricted to test/sandbox mode. Paystack's test DVA request has
returned HTTP 403 (`Dedicated NUBAN is not available for your business`); it remains an external
provider eligibility/availability blocker. No real provider round trip is verified here. Render free
services may sleep and take time to respond. For Test Mode webhooks, Paystack Support confirmed the
legacy HMAC method with the test secret key; the optional timestamped signing secret is not set
unless issued for the account. A Dojah widget and webhook subscription were previously reported by
the project owner, but current settings are not independently verified. Keep live money movement
disabled. Configure health monitoring, error alerts and scheduled reconciliation before a pilot.
