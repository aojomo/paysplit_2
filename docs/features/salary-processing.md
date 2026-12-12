# Salary processing

The flow begins only after a payment provider reports a salary receipt. `POST /webhooks/paystack`
checks the configured test-mode signature against the exact raw request bytes, parses the event, and
independently fetches the transaction from Paystack. The API requires a successful test-domain
transaction in NGN and matches its amount, reference, and receiving account to the user's active
collection account.

An explicitly isolated demo API can accept `POST /demo/salary-payments` with an authenticated user
session and an idempotency key. It generates a simulated receipt on the server and calls the same
salary-ingestion method after validating that the user owns an active MOCK collection account. The
mock path is unavailable unless `PAYMENT_PROVIDER=mock`, `PAYMENT_DEMO_MODE=true`, and a separate
`PAYMENT_DEMO_DATABASE_URL` are configured. It never enters the Paystack webhook route.

After verification, one database transaction records the payment, salary receipt, split execution,
salary ledger posting, and allocation outcomes. Provider event/payment IDs and execution constraints
make duplicate webhook delivery idempotent. A latest KYC state other than `APPROVED` leaves the
receipt recorded but the execution blocked.

Rules use priority, creation time, and stable ID ordering. Percentages use the original salary
amount with basis points and integer rounding. A fixed rule is allocated in full or skipped.
Unallocated funds remain in the collection account. Wallet allocations debit the collection account
and credit the Wallet ledger account.

Beneficiary allocations reserve funds in the ledger during the split transaction. The API then
initiates each provider transfer outside that transaction. A local initiation response does not mark
success. Provider-confirmed success settles the reservation; failure releases it; reversal records
compensating entries. An uncertain outcome requires transfer-reference reconciliation and is never
blindly retried. The manual Run Now path locks the receipt and refuses an already processed
execution.

The Paystack adapter path is test-mode only. The demo adapter is simulated and does not move money.
Tests use mocks and fixtures; no Paystack sandbox round trip has been completed. Paystack webhook
signing-secret configuration awaits confirmation from Paystack.
