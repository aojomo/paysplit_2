# Decisions

These notes describe the repository decisions made during implementation. They are not attributed to
the original product team.

## ADR 001: Keep the existing pnpm monorepo

**Date:** 2026-12-08

**Problem:** The repository already contained web and API workspaces, dependencies, and a lockfile.

**Options:** Recreate the workspace or preserve and extend it.

**Decision:** Preserve the current workspace.

**Reason:** It preserves working setup and gives both applications one dependency lockfile.

**Consequences:** App-specific configuration remains in each workspace; shared commands live at the
repository root.

## ADR 002: Keep financial core provider-independent

**Date:** 2026-12-08

**Problem:** Payment and verification providers differ by region and capability.

**Decision:** Keep allocation and ledger rules independent from provider-specific request code.

**Reason:** Provider behavior and eligibility vary. Provider confirmation must not determine local
money arithmetic or ledger invariants.

**Consequences:** Paystack and Dojah adapters remain isolated and test-only until their accounts,
credentials, and sandbox behavior are verified.

## ADR 003: Use integer minor units and double-entry records

**Date:** 2026-12-08

**Problem:** Floating point and mutable balances can lose or invent value.

**Decision:** Store money as integer minor units and derive balances from balanced ledger entries.

**Reason:** This is a mandatory source business rule.

**Consequences:** Every financial action needs atomic ledger recording and reconciliation.
