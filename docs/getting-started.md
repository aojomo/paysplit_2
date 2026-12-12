# Getting started

## Requirements

- Node.js 24 or later
- pnpm 11 (the repository pins 11.24.0)
- A Supabase project for Auth and PostgreSQL if you need to run authenticated flows

## Install and configure

1. Clone the repository and open a shell at its root.
2. Install the locked workspace dependencies:

   ```sh
   pnpm install
   ```

3. Copy `apps/api/.env.example` to `apps/api/.env` and `apps/web/.env.example` to
   `apps/web/.env.local`.
4. Set the same Supabase project URL and publishable key for the server and browser. Set
   `DATABASE_URL` for the running API and `DIRECT_URL` for Prisma CLI migrations. Generate a
   separate random 32-byte key for `PAYOUT_ENCRYPTION_KEY` and base64-encode it.
5. Set API `WEB_ORIGIN` to `http://localhost:3000` for local development. Provider variables are
   optional unless you are exercising those workflows; use test/sandbox values only.

See [environment variables](environment-variables.md) for each setting and its security boundary.
Never copy actual secrets into an example file or commit a private env file.

The API loads `apps/api/.env` through `dotenv/config`; Next.js reads `apps/web/.env.local`. The API
requires a PostgreSQL `DATABASE_URL` to start and a matching Supabase URL/key for authenticated
routes. Prisma generation uses the schema/configuration without connecting to the database. Do not
apply migrations until the target database is identified and every pending migration has been
reviewed.

## Start the apps

In two terminals from the repository root:

```sh
pnpm dev:api
```

```sh
pnpm dev:web
```

The web app is at <http://localhost:3000>. The API listens on port 4000 by default. Its Swagger UI
is at <http://localhost:4000/docs>, and its process health endpoint is
<http://localhost:4000/health>.

## Database setup

Validate the schema and inspect the target database before applying migrations:

```sh
pnpm --dir apps/api exec prisma validate --config prisma7.config.ts
pnpm --dir apps/api exec prisma migrate status --config prisma7.config.ts
```

If the database is new, or a reviewed migration is pending, apply migrations with
`pnpm --dir apps/api exec prisma migrate deploy --config prisma7.config.ts`. Confirm that
`DIRECT_URL` targets the intended project first. Do not use database reset or schema push for a
database with application data.

## Useful checks

See [testing](testing.md) for the full command list. The root scripts include API and web
builds/lints, API tests and API e2e checks. No standalone frontend test script is configured.

## Supabase and database values

Create or select the Supabase project used by both apps. The browser uses the project URL and
publishable key; the API uses the matching server URL/key to verify sessions. Obtain the PostgreSQL
runtime URL for `DATABASE_URL` and a direct PostgreSQL URL for `DIRECT_URL` from that same project.
The API uses `DATABASE_URL` at runtime; Prisma CLI commands load `DIRECT_URL` from the API
configuration. Generate `PAYOUT_ENCRYPTION_KEY` as 32 random bytes encoded in base64. Keep generated
keys and database credentials out of Git.

Paystack and Dojah variables are not needed for API startup. Provider actions fail closed if their
test/sandbox configuration is absent. Use `.env.example` as the variable-name reference and
[environment variables](environment-variables.md) for purpose and sensitivity.
