# Wallets

Wallets are internal savings destinations. The authenticated API supports creating, listing,
viewing, updating, and archiving a user's own Wallets. Optional targets are informational; they do
not trigger or guarantee a transfer.

When a confirmed salary split includes a Wallet, the ledger records a debit to the collection
account and a matching credit to the Wallet account. The displayed balance is derived from ledger
entries rather than maintained as a separate mutable balance. See
[ledger and transactions](ledger-and-transactions.md).
