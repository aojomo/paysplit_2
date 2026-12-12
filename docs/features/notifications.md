# Notifications

The API stores notification records and exposes them to the authenticated owner. Current payment
events create records for salary receipt and Beneficiary transfer status changes. Delivery status is
tracked in the database.

The profile stores salary and transfer notification preferences. These preferences and notification
records do not currently control email/push delivery: PaySplit does not send those messages.
Supabase Auth email delivery is configured separately through the Supabase project's SMTP settings;
see [email integration](../integrations/email.md).
