# API documentation

The NestJS API listens on `PORT` (4000 by default). Swagger is available at `/docs`; `/health`
returns a basic process response. Protected routes require a Supabase access token in
`Authorization: Bearer <token>`. The API validates that token with Supabase and scopes records to
the corresponding internal user. `GET /auth/me` includes the signed-in user's saved first name, last
name, and phone when provided.

## Routes

| Area                | Routes                                                                                                                            |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Health and identity | `GET /health`, `GET /auth/me`                                                                                                     |
| Wallets             | `GET /wallets`, `POST /wallets`, `GET /wallets/:id`, `PATCH /wallets/:id`, `DELETE /wallets/:id` (archive)                        |
| Beneficiaries       | `GET /beneficiaries`, `POST /beneficiaries`, `DELETE /beneficiaries/:id` (archive)                                                |
| Split rules         | `GET /split-rules`, `POST /split-rules`, `PATCH /split-rules/:id/pause`                                                           |
| Collection account  | `GET /collection-account`, `POST /collection-account`                                                                             |
| KYC                 | `GET /kyc/status`, `GET /kyc/profile`, `PATCH /kyc/profile`, `POST /kyc/submissions`, `POST /kyc/submissions/:id/refresh`         |
| Notifications       | `GET /notifications`                                                                                                              |
| Dashboard           | `GET /dashboard/summary`                                                                                                          |
| Transactions        | `GET /transactions`, `GET /transactions/:id`, `POST /transactions/:receiptId/run-now`, `POST /transactions/:transferId/reconcile` |
| Demo payments       | `GET /demo/status`, `POST /demo/salary-payments`, `POST /demo/transfers/:transferId/outcome`                                      |
| Provider webhooks   | `POST /webhooks/paystack`, `POST /webhooks/dojah`                                                                                 |

`GET /transactions` accepts `page`, `limit` (1–100), `type`, `status`, and `search` filters.

Demo routes require the normal authenticated user session. The salary route also requires an
`Idempotency-Key` header and a positive integer `amountMinor` string no greater than 500,000,000
kobo. It is enabled only by the API's server-side mock/demo configuration. A transfer outcome can
only be simulated for an owner-scoped transfer recorded with provider `MOCK` and in an initiated
reconcilable state. See [payment integration](integrations/payments.md) for demo database isolation
and simulated-payment limitations. Supported types are `SALARY_RECEIPT`, `WALLET_ALLOCATION`, and
`BENEFICIARY_TRANSFER`. Money is serialized as integer minor-unit strings. A transaction response
includes fields such as:

`GET /dashboard/summary` returns per-currency confirmed salary totals and six monthly buckets,
computed from persisted salary receipts for the signed-in user. Months without a receipt are zero;
no expected salary or forecast is included.

```json
{
  "type": "WALLET_ALLOCATION",
  "status": "COMPLETED",
  "amountMinor": "300000",
  "currency": "NGN"
}
```

To submit KYC, send the required consent and an allowed identity type. Identity data itself is
collected by the provider widget and is not sent in this request:

```http
POST /kyc/submissions
Authorization: Bearer <supabase-access-token>
Content-Type: application/json

{"consent":true,"identityType":"NIN"}
```

`GET /kyc/profile` returns only the signed-in user's country and phone. `PATCH /kyc/profile` accepts
`{"country":"NG","phone":"+2348034567890"}` and validates the phone server-side. Identity numbers,
document images, and biometric data are not accepted by PaySplit endpoints.

## Webhook and data boundaries

Provider webhook routes are public because the providers cannot present a user token. They verify
signatures over the raw request body before accepting event data. Paystack salary events are also
checked through the provider transaction API. Only redacted webhook metadata is persisted.

Beneficiary account numbers are encrypted at rest; collection-account details are returned only to
their owner. Provider calls are kept outside database transactions. Paystack and Dojah are
test/sandbox-only, and no provider round trip has been verified. See
[payment integration](integrations/payments.md) and [KYC integration](integrations/kyc-provider.md).
Repeated collection-account requests return active or pending status; a pending dedicated-account
assignment is checked with Paystack before its confirmed details are returned, without initiating a
second account creation request.
