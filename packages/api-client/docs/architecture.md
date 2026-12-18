# Architecture and release boundary

```text
Application or script
        |
        v
FolesterClient (this repository)
  URL construction, fetch, HTTP/error handling
        |
        v
Folester-compatible API (separately operated)
  wallet session, authoritative data, business rules, persistence
```

The package does not implement a trading engine. Its job is to make HTTP calls
and return parsed server responses. It does not cache or alter balances, create
orders, sign wallet messages, verify payment, or calculate awards.

The current application is a Next.js App Router application coupled to private
server routes and storage. Its production deployment uses Oracle-hosted Node.js
and SQLite, with Cloudflare services also present in the repository. That
application is deliberately not copied into this package. In particular,
database migrations, server modules, private operational scripts, deployment
configuration, secrets, and production data are excluded.

The live service's browser flows use same-origin HTTP-only wallet sessions.
The public client cannot assume arbitrary cross-origin access. A separately
hosted caller needs the service operator to explicitly support its origin,
credentials, CSRF protections, and rate limits. This package does not alter
those settings.

## Data boundary

- Public discovery methods make GET requests for Frames, NFT market, and
  leaderboards.
- Account-scoped reads may require the caller's existing authenticated session.
- Mutating requests require server authorization and validation. The generic
  request helper does not imply permission to use a route.
- Testnet balances and records are server-managed application data. This SDK
  does not represent them as Solana token balances.
