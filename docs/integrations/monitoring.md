# Monitoring

The API includes NestJS Observe instrumentation. It sends no telemetry until `OBSERVE_APP_KEY` and
`OBSERVE_APP_SECRET` are configured; the app has not been linked to an Observe account in this
repository. Follow the current NestJS Observe setup to create and store those server-side keys.

`GET /health` is a basic process response, not a database or provider readiness probe. The API logs
successful Prisma startup but does not yet expose a comprehensive dependency health report. Sentry
is not configured.

Before handling real users or funds, configure error alerts and monitor webhook failures, transfer
reconciliation backlog, database connectivity, and provider errors. Ensure logs and traces exclude
secrets, raw webhook payloads, identity information, and complete account numbers.
