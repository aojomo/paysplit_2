# Paystack integration

## Provider selection and isolated demo mode

The API selects one payment adapter at startup using `PAYMENT_PROVIDER`. Omitted configuration
defaults to `paystack`; Paystack remains the existing production integration and the current Render
service must stay in that mode. The Paystack webhook at `POST /webhooks/paystack` remains
Paystack-specific: it checks the raw-body signature and verifies incoming transactions directly with
Paystack before calling the shared salary ingestion transaction.

For an assessment demo, a separate API may set `PAYMENT_PROVIDER=mock` and `PAYMENT_DEMO_MODE=true`.
It must also set `PAYMENT_DEMO_DATABASE_URL` to a separate database; startup rejects mock mode
without that URL or when it points to the same host/database as `DATABASE_URL`. The API uses the
demo URL as its runtime database connection in mock mode. Do not reuse the production Render service
or database for this mode. No Paystack credentials are required by the mock adapter.

The authenticated API exposes `GET /demo/status`, `POST /demo/salary-payments`, and
`POST /demo/transfers/:transferId/outcome`. The salary endpoint accepts a positive integer amount in
kobo up to 500,000,000 kobo (₦5,000,000) and requires an `Idempotency-Key` header. User, provider
payment reference, provider event ID, and confirmation timestamp are generated or derived on the
server. The payment is labeled `MOCK` and `simulated` in the persisted provider/metadata fields. It
passes through the same KYC gate, receipt/execution transaction, split calculator, double-entry
ledger, Wallet allocations, Beneficiary transfer reservations, and transaction history as a verified
Paystack receipt.

Mock provisioning creates a **PaySplit Demo Account** with no account number. It cannot accept a
bank transfer. Beneficiary transfers are initiated as pending mock transfers. An authenticated owner
may choose a simulated success or failure; the resulting provider-shaped outcome is checked against
the stored amount/reference and then applied through the normal transfer status and ledger
reconciliation path. These are simulated records, not money movement or a Paystack sandbox round
trip. Mock controls are hidden from the frontend whenever the API reports demo mode disabled.

To run a separate local demo API, copy `apps/api/.env.example`, configure Supabase auth and the
required security settings as usual, then set `PAYMENT_PROVIDER=mock`, `PAYMENT_DEMO_MODE=true`, and
`PAYMENT_DEMO_DATABASE_URL` to a dedicated demo database. Start the API with `pnpm dev:api`.
Configure a separate demo frontend's `NEXT_PUBLIC_API_URL` to that API. Create a demo account,
complete approved KYC, configure Wallets/Beneficiaries and split rules, provision the demo account,
then submit an amount in kobo from the Salary setup review. Pending transfers can be resolved from
their transaction details. Never use demo database records as production financial records.

## Implemented test-mode flow

The Paystack adapter refuses to run outside test mode and requires a secret key with the `sk_test_`
prefix. It supports customer lookup/creation, test-bank dedicated virtual account assignment,
transaction verification, transfer-recipient creation, transfer initiation, and transfer lookup by
reference.

Paystack Support confirmed that DVA is restricted to registered businesses in Nigeria and Live Mode.
The assessment integration remains in Test Mode, so the DVA could not be provisioned there. The
separate mock provider supports the internal assessment flow without real money movement. See
[Challenges and limitations](../CHALLENGES_AND_LIMITATIONS.md) and its linked support evidence.

`POST /webhooks/paystack` verifies signatures against the exact raw request bytes. The
implementation supports a timestamped signature using `PAYSTACK_WEBHOOK_SECRET` and the legacy
raw-body HMAC using the Paystack test key. The account-specific signing-secret configuration is
awaiting confirmation from Paystack; do not assume the example placeholder is valid.

On `charge.success`, the API independently verifies the transaction and matches its status, test
domain, amount, currency, reference, and receiving account before recording a salary receipt.
Provider event and transaction IDs plus database constraints make duplicate delivery idempotent.
Receipt, execution, allocation results, and balanced ledger entries are committed together. If the
latest KYC result is not approved, salary is recorded but allocation is blocked.

Wallet allocations post internally. Beneficiary allocations reserve funds in the ledger, commit, and
then initiate transfer externally. Success is recorded only after provider confirmation. An explicit
provider rejection releases the reservation; an uncertain outcome moves to reconciliation and is not
retried automatically. Reconciliation checks the existing provider reference. Customer/DVA
provisioning retries look up existing provider state first to avoid duplicate customer/account
creation after a timeout.

## Verification limits

Provider calls in tests are mocks. No Paystack credentials or real sandbox round trip have been
completed, including DVA assignment, salary verification, transfer initiation, or webhook delivery.
Test-bank availability is provider-controlled. Live payout mode is deliberately rejected; production
readiness is not established.

Never log webhook bodies, credentials, or full account numbers. Only sanitized event metadata is
persisted. See [Paystack DVA](https://paystack.com/docs/payments/dedicated-virtual-accounts/),
[webhooks](https://paystack.com/docs/payments/webhooks/), and
[transfers](https://paystack.com/docs/transfers/single-transfers/) documentation.
