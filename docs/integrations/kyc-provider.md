# KYC provider integration

## Current adapter

The web KYC route presents a three-step onboarding layout: profile basics, identity-region/method
selection, and provider-hosted liveness. Country and phone are saved through the owner-scoped
`GET/PATCH /kyc/profile` API; the existing `UserProfile.country` and `UserProfile.phone` columns are
used, so this adds no migration. Identity numbers, document images, and biometric data stay in the
Dojah hosted flow and are never sent to PaySplit APIs. The approval modal is rendered only after
`GET /kyc/status` reports the backend status `APPROVED`.

The API defines a provider-neutral `KycProvider` interface and a Dojah adapter restricted to sandbox
mode. The signed-in user submits consent and an identity type; the API creates an opaque per-attempt
reference and returns public widget configuration. The browser does not send identity numbers to
PaySplit.

The API accepts `POST /webhooks/dojah` with a signature over the exact raw request bytes, and it can
query the provider server-to-server when the user requests a refresh. A completed widget flow is not
equivalent to a passed check. The adapter requires a positive overall result plus present,
successful values for every `DOJAH_REQUIRED_STEPS` entry. Missing/incomplete checks remain in
review. Only the backend's verified outcome updates KYC state, and the latest attempt gates
financial execution.

## Access and verification limits

The project owner previously reported creating a Dojah sandbox widget and webhook subscription.
Their current provider settings and Render environment are not independently verified here, and no
credentialed provider round trip is recorded. Fixture tests validate signature handling and status
mapping, not Dojah connectivity. Do not create fake credentials or claim sandbox verification.

Before relying on submissions, confirm the actual result fields and required checks for the
published widget, verify the webhook endpoint and signing secret, and test pending, rejection,
failure, and approval outcomes in the provider sandbox. Review consent, retention, liveness, and
applicable operating requirements before production.

See [environment settings](../environment-variables.md) for the test variables and
[Dojah's widget](https://docs.dojah.io/api-reference/widget-sdks/web-javascript.md) and
[webhook signature](https://docs.dojah.io/api-reference/core-concepts/webhooks-signatures.md)
documentation.
