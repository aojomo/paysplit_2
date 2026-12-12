# Admin and assessor guide

PaySplit is a salary-allocation application. Users configure Wallets, Beneficiaries and split rules;
after a provider-confirmed salary payment, the API records an allocation execution in its ledger.
The source is at [github.com/aojomo/paysplit_2](https://github.com/aojomo/paysplit_2), and the supplied
frontend address is [pay-split-xi.vercel.app](https://pay-split-xi.vercel.app/). Deployment
availability is not certified by this guide. Start with [local setup](getting-started.md), then
review [architecture](architecture.md), [financial design](database-design.md), and
[testing](testing.md).

## Administrator access

- Login: <https://pay-split-xi.vercel.app/admin/login>
- Dashboard: <https://pay-split-xi.vercel.app/admin>

Sign in with an existing, registered PaySplit account. New users default to `CUSTOMER`. Admin routes
require the backend to load the persisted application role as `ADMIN`; browser metadata or a
frontend toggle cannot grant access. Administrator credentials must be supplied through a private
assessment channel. This public repository contains no admin password and does not create an admin
account automatically.

If you are the authorized database operator and have confirmed the correct Supabase project, use the
Supabase Dashboard SQL Editor to promote the existing account only. Replace the email literal with
the already registered email, run the statement, and confirm the returned row is the expected
account:

```sql
UPDATE public."User"
SET role = 'ADMIN'::public."UserRole",
    "updatedAt" = NOW()
WHERE email = 'YOUR_REGISTERED_EMAIL@example.com'
RETURNING id, email, role;
```

The result must show exactly the intended registered user and `ADMIN`. If no row is returned, verify
the account registration and email spelling; do not insert a new user or modify Supabase Auth user
metadata. After promotion, sign in again so the API reloads the persisted role. Keep database
credentials and administrator login details private.

## Suggested assessment walkthrough

1. Open the landing page and describe the salary-partition problem.
2. Explain registration and verification; do not promise email delivery if SMTP is not configured.
3. Sign in to a prepared demo account and show its Wallets, Beneficiaries, and configured split
   rules.
4. Walk through transaction history and explain that records represent persisted financial events.
5. Explain the integer-minor-unit ledger, duplicate protections and transfer reconciliation using
   the [financial design](database-design.md) and [test guide](testing.md).
6. If administrator credentials were privately supplied, show the read-only overview and user
   activity. Do not execute real payments during assessment.
7. State clearly that Paystack and Dojah are sandbox integrations without verified provider
   round-trips, and Paystack DVA availability currently returns a provider 403.

Demo video: **To be recorded.** See the [timed outline](DEMO_VIDEO.md).
