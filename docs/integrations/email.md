# Email

PaySplit does not send email from its API. Supabase Auth owns registration confirmation, recovery,
and authentication email delivery. Configure a custom SMTP provider such as Resend in the Supabase
project settings. The Resend API key and verified sender identity belong in Supabase's SMTP
settings; this repository does not read `RESEND_*` variables.

PaySplit also stores in-app notification records for supported salary and transfer events. That
table is not an email queue and does not prove an email or push message was delivered. Avoid placing
credentials or identity data in user-facing messages.
