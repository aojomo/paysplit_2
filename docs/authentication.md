# Authentication and registration

Updated 9 December 2026.

## Registration flow

The registration modal collects a first name, last name, email address, password, and password
confirmation. The password must contain at least eight characters, matching the existing password
recovery policy. Supabase Auth receives the email, password, and profile-name metadata; the
confirmation value is used only for client-side validation and is never sent. Supabase Auth handles
the confirmation email request; the browser cannot confirm inbox delivery. The user enters the
verification code before the web app calls `/auth/me` to provision/load the application user and
`/kyc/status` to load trusted KYC state.

Phone-number registration is not enabled: the application user model currently requires an email,
and no SMS provider is configured. The registration screen therefore asks for an email address.

Existing password sign-in remains available. Passwords are handled by Supabase Auth and are not
stored in the PaySplit database or browser storage. The existing **Forgot password?** recovery flow
remains available for resetting them.

The API verifies Supabase access tokens and rejects users whose email is not confirmed. KYC status
and financial eligibility remain separate; the existing API KYC guard continues to block restricted
financial operations until a trusted provider result marks the user approved.

## Supabase and Resend setup

Configure these values in the Supabase Dashboard for the same project used by both apps:

1. In **Authentication → Providers → Email**, enable email sign-in and require email confirmation.
2. In **Authentication → URL Configuration**, set the production Site URL and allow the local and
   production `/auth/callback` URLs used by signup and recovery redirects.
3. In **Authentication → Email Templates → Confirm signup**, use Supabase's `{{ .Token }}` variable
   to deliver the six-digit code. The callback also accepts Supabase-managed confirmation links for
   deployments that choose the `{{ .ConfirmationURL }}` template.
4. Verify the sender domain in Resend and create its SMTP credentials in the Resend dashboard.
5. In **Authentication → SMTP Settings**, enable custom SMTP and enter the Resend SMTP host, port,
   username, password, and a sender address on the verified domain. Keep the SMTP password in the
   Supabase Dashboard; it is not an application environment variable.

No Resend API SDK or `RESEND_API_KEY` is needed for Supabase authentication email. Supabase owns
confirmation, resend, recovery, and email-change messages. Delivery is not verified until a real
email has been received from the configured Supabase project.

## Local verification

Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in `apps/web/.env.local`;
set the matching `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` in `apps/api/.env`. No service-role
key belongs in the browser. Restart the web and API processes after changing local environment
files. For deployed services, set the equivalent values in the Vercel and Render environment
configuration and redeploy.

Automated API tests use mocks and do not send mail or prove a Supabase/Resend round trip. The web
workspace currently has no standalone component or browser test suite.
