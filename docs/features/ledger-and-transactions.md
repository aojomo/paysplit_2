# Ledger and transactions

Ledger amounts are positive integer minor units. A transaction must contain at least one debit and
one credit with equal totals, and every account must use the transaction currency. Ledger postings
are append-only and use an idempotency key; reusing a key with different posting details is
rejected.

Typical postings are:

| Event                   | Debit                        | Credit                       |
| ----------------------- | ---------------------------- | ---------------------------- |
| Confirmed salary        | Provider clearing            | User collection account      |
| Wallet allocation       | User collection account      | Wallet account               |
| Beneficiary reservation | User collection account      | Beneficiary clearing account |
| Confirmed payout        | Beneficiary clearing account | Provider clearing            |
| Failed payout release   | Beneficiary clearing account | User collection account      |

A confirmed reversal creates compensating entries rather than editing prior ledger entries. Wallet
balances are derived from the sum of their ledger entries.

`GET /transactions` returns persisted salary receipts, Wallet allocations, and Beneficiary transfers
with type/status/search filters and pagination. `GET /transactions/:id` returns the owned record and
relevant allocation, execution, transfer, and ledger references.
`POST /transactions/:receiptId/run-now` can run a blocked eligible receipt after KYC approval.
`POST /transactions/:transferId/reconcile` checks an owned transfer by provider reference; it does
not initiate another payout.
