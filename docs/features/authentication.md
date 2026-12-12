# Authentication

The web app supports Supabase email sign-up, sign-in, email verification callback, password
recovery, and password update. The API validates bearer tokens with Supabase on every protected
request and synchronizes a local user record. Admin pages and API routes are present and protected
by the persisted application role. Configured project redirect URLs still need to be verified in the
deployment dashboards.
