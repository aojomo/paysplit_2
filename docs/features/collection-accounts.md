# Collection accounts

`GET /collection-account` returns the signed-in user's account status and account details only when
active. `POST /collection-account` creates/reuses a Paystack customer and requests a test-bank NGN
dedicated virtual account. Provider requests happen outside database transactions. Asynchronous
account assignment is reconciled through Paystack's assignment webhook and customer lookup. Account
numbers are encrypted at rest and masked in the dashboard.

This path requires Paystack test credentials and uses test mode only. No provider credentials or
sandbox round trip were supplied, so account creation has not been verified against a live sandbox.
Production DVA eligibility is provider controlled. Incoming salary is accepted only after signed
webhook processing and transaction verification.
