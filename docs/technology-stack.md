# Technology stack

PaySplit uses TypeScript across two pnpm workspaces: Next.js/React in `apps/web` and a NestJS API in
`apps/api`. Tailwind CSS 4 styles the frontend; API persistence uses PostgreSQL through Prisma 7.
Supabase Auth handles user credentials and sessions. Paystack and Dojah are isolated as test/sandbox
provider integrations. The detailed explanation of each tool and its selection is in
[tools and technology choices](submission/tool-choice.md).

## Framework responsibilities

- **Next.js** provides the App Router, page/layout composition and production build; **React**
  renders components and handles interactive UI state.
- **Tailwind CSS** supplies utility classes and responsive styling. Project-owned shadcn-style
  primitives live in `src/components/ui`; the app does not depend on a runtime `shadcn/ui` package.
- **Framer Motion** provides modal transitions. **React Hook Form** manages form input and
  submission. **Zod** validates runtime values and supplies types. **TanStack Query** manages
  server-backed query/mutation state and cache refresh. These tools solve separate layers of the UI.
- **NestJS** organizes API modules, controllers, services, guards and provider adapters. It uses the
  **Express platform adapter**, including raw request body support for webhook signatures.
- **Prisma 7** defines relational schema, typed access and migrations. The runtime PostgreSQL
  adapter uses `DATABASE_URL`; the Prisma CLI uses `DIRECT_URL` through `prisma7.config.ts`.
- **Supabase Auth** verifies sign-in identity. The API separately loads the persisted application
  role and KYC state. **PostgreSQL** constraints and transactions persist product and financial
  records.
- **Vitest** runs API unit/service-integration tests; **Supertest** is available to the API e2e
  harness. Provider calls in automated tests use mocks/fixtures.
- **Oxlint**, **ESLint**, **TypeScript**, and **Prettier** provide API lint, web lint, type
  checking, and formatting checks, respectively.

Vercel and Render addresses are supplied for the frontend and API. Current deployment health must be
independently checked in the provider dashboards. The project uses the Supabase Dashboard for Auth
and database configuration. No Docker deployment or Postman collection is present in the repository.
See [deployment](deployment.md), [testing](testing.md), and
[current limitations](CHALLENGES_AND_LIMITATIONS.md).
