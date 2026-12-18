# API usage

`FolesterClient` targets the Folester HTTP API. The route names below
were observed in the current application source; response shapes may evolve.
The server remains authoritative and can return authorization, throttling,
unavailable, or validation errors.

## Client methods

| Method | HTTP route | Notes |
| --- | --- | --- |
| `getFrames({ sort, query })` | `GET /api/play/frames` | Public frame discovery. Sort values include `hot`, `new`, `cap`, `gain`, `loss`. |
| `getFrame(id)` | `GET /api/play/frame/{id}` | Frame detail; availability depends on service configuration. |
| `getNfts(options)` | `GET /api/play/nfts` | NFT market listing; supports `offset`, `limit`, `filter`, `query`, and optional `owner`. |
| `getNft(id)` | `GET /api/play/nfts/{id}` | NFT detail; availability depends on service configuration. |
| `getNftBounty()` | `GET /api/play/nfts/bounty` | Current bounty response from service. |
| `getFramesLeaderboard(options)` | `GET /api/play/leaderboard` | Frames leaderboard; query parameters passed through. |
| `getNftLeaderboard(options)` | `GET /api/play/nfts/leaderboard` | NFT leaderboard; query parameters passed through. |
| `getMarketsLeaderboard(options)` | `GET /api/markets/leaderboard` | Market leaderboard; response and access are controlled by service. |
| `request(path, options)` | caller-selected | Generic JSON request. Mutations must only be used with authorized routes. |

## Error handling

Non-2xx responses throw `FolesterApiError` with `status`, `code`, and parsed
`details` where available. Network errors and invalid JSON are surfaced to the
caller. The client does not automatically retry writes because retrying an
order, transfer, bid, or payment could duplicate an action unless the service
supports idempotency.

## CORS and sessions

Current production routes are designed for the Folester application's own
origin and wallet session. A separate website cannot assume cookies or CORS
will work. Configure and review origin allowlists, cookie policy, CSRF
protections, rate limiting, and authentication on the service before using a
deployment from another site's origin. Do not solve CORS by exposing secrets
in the browser.
