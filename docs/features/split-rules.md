# Split rules

An authenticated user can create, list, and pause rules for an owned Wallet or Beneficiary.
Validation allows one rule per destination and requires a valid positive fixed minor-unit amount or
a percentage from 1 through 10,000 basis points.

Execution order is priority, creation time, then stable ID. Percentage amounts use the original
salary receipt, not the shrinking remainder, and are rounded to the nearest minor unit with half-up
behavior. A fixed allocation is all-or-nothing: it is skipped when it exceeds the remaining amount,
and later rules may still run. Unallocated funds remain in the collection account.

Every configured rule gets a persisted allocation outcome when an execution runs, including skips
and reasons. The pure calculator is covered by unit tests; salary execution is integrated with the
receipt, KYC gate, and ledger in the API.
