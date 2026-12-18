# Security policy

## Scope

This public repository contains product documentation and a small HTTP client.
It does not contain production authentication, market execution, risk controls,
reward administration, database contents, or deployment credentials.

## Reporting

Do not post exploitable vulnerabilities, credentials, personal data, or live
attack details in public issues. A dedicated private reporting address has not
yet been confirmed. Until one is published, contact Folester through a
verified official channel and ask for a private disclosure route. Never send a
seed phrase or private key.

No response-time commitment is made until the maintainers publish a formal
security contact and incident process.

## Client precautions

- Treat API responses as untrusted and validate them before rendering.
- Never put privileged credentials in frontend code.
- Use HTTPS and configure origin, session, CSRF, and rate-limit policies on the
  API service before enabling cross-origin clients.
- The service, not the client, must authorize actions and maintain balances.
