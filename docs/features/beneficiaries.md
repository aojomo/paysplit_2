# Beneficiaries

A Beneficiary is an external payout destination with an owner-scoped name, category, bank details,
and currency. The API encrypts the account number with AES-256-GCM before storage and returns a
masked suffix for display. The API requires `PAYOUT_ENCRYPTION_KEY` for operations that create or
use the payout account details.

Beneficiaries can be selected by split rules. When an eligible salary is allocated, the ledger
reserves the full allocation before the Paystack transfer call. The transfer remains pending or
requires reconciliation until provider status is confirmed. The application does not mark a transfer
successful from the initiation response.

Paystack recipient and transfer operations are test-mode only. No real Paystack sandbox payout has
been verified. See [payments](../integrations/payments.md) for provider limits and retry behavior.
