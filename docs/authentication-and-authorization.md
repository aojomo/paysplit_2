# Authentication and authorization

Supabase Auth handles registration, sign-in, password recovery, email confirmation, and browser
sessions. The frontend sends the session access token to protected API routes as
`Authorization: Bearer <token>`.

The API's `AuthGuard` verifies the token by calling Supabase Auth's `getUser`; it does not trust
user IDs or KYC/payment state supplied by the browser. A verified Supabase identity is synchronized
to an internal `User` by `authUserId`, with a related `UserProfile`. If two initial requests race to
create the profile, the losing request reads the row created by the winner after a matching P2002
unique-key conflict. New application users default to `CUSTOMER`. Missing or invalid tokens are
rejected before protected operations run.

Authentication establishes the user identity. Authorization is enforced separately by scoping
Wallet, Beneficiary, split-rule, collection-account, KYC, and transaction records to that user.
Transaction details and reconciliation requests return not found when the record is not owned by the
caller. Financial execution also checks the latest KYC attempt on the server.

Administrator routes use both `AuthGuard` and `AdminGuard`. The latter checks the role loaded from
the application database; browser state or Supabase user metadata cannot grant admin access. See
[roles and permissions](roles-and-permissions.md) and the
[admin and assessor guide](ADMIN_AND_ASSESSOR_GUIDE.md).
