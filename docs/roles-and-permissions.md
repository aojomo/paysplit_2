# Roles and permissions

The schema defines `CUSTOMER` and `ADMIN`. Admin API and frontend routes exist; admin controllers
use both the Supabase `AuthGuard` and persisted-role `AdminGuard`.

| Role          | Current API scope                                                                                                                                                       |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Customer      | Manage own Wallets, Beneficiaries, split rules, collection account and KYC attempt; read own financial history; request eligible allocation or transfer reconciliation. |
| Administrator | Read admin overview and customer list/details/activity through `/admin/*`; the persisted role must be `ADMIN`.                                                          |

Protected requests require a Supabase token verified by the API. Services and controllers use the
associated internal user ID to scope data. KYC approval and provider confirmation are checked
server-side and cannot be overridden by a frontend role or status value. New users default to
`CUSTOMER`; there is no self-service role promotion endpoint. See the
[admin guide](ADMIN_AND_ASSESSOR_GUIDE.md) for the controlled provisioning steps.
