# KYC workflow

The API exposes authenticated KYC status, consented submission, and provider-result refresh routes.
A submission stores an opaque reference and consent timestamp; identity numbers and raw provider
payloads are not stored. Financial allocation checks the latest KYC attempt on the server and is
blocked unless it is `APPROVED`.

The Dojah adapter accepts signed webhooks and server-to-server verification results. A completed
widget flow alone does not establish approval: the overall result must pass and every configured
`DOJAH_REQUIRED_STEPS` result must be present and successful. Incomplete evidence remains under
review. Terminal approved/rejected/failed results cannot be overwritten by later duplicate events.

The project owner previously reported creating a Dojah sandbox widget and webhook subscription.
Current provider and Render settings are not independently verified, and no credentialed sandbox
round trip is recorded. Do not fabricate a successful result or treat mock-backed adapter tests as
provider verification.

The migration `20261209110000_kyc_provider_workflow` adds nullable `consentedAt` and `failureCode`
columns. A prior read-only review reported it pending on the database inspected; inspect the current
target's migration history before deploying it.
