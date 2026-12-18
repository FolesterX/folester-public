# Folester API Client

A JavaScript client with no dependencies for reading public Frames data and
making requests to the Folester API. It is a client package, not the
Folester production application or its backend.

## Scope

This release candidate contains only generic HTTP client code, endpoint
convenience methods, type declarations, examples, and documentation. Frames
trading, wallet authentication, Markets execution and risk rules, points,
rewards, airdrop registration, NFT custody, and production infrastructure stay
in the private service.

The production API currently uses routes on the Folester site and wallet
session cookies. Use from another site requires explicit service support for
that origin and its session policy. This package does not bypass that
requirement and does not sign transactions or verify identity.

## Install

Requirements: Node.js 18 or newer. The package has no runtime dependencies.

```sh
npm install
npm test
npm run check
```

For local development, copy `.env.example` to `.env` and set
`FOLESTER_API_BASE_URL` to an API deployment you are authorized to use. The
example files read that variable; the library itself accepts `baseUrl` in code.

## Example

```js
import { FolesterClient } from "@folester/api-client";

const client = new FolesterClient({ baseUrl: "https://folester.xyz" });
const frames = await client.getFrames({ sort: "hot", query: "" });
console.log(frames.frames);
```

See [`examples/`](./examples/) and [`docs/API.md`](./docs/API.md) for the
supported route map and request options.

## Data and safety

The server is authoritative. Client responses are untrusted input. A caller
must not infer a balance, position, payment, reward, or transaction outcome
from a local UI state; use server-confirmed responses. Never put API secrets,
wallet seed phrases, private keys, or administrative credentials in browser
code or `.env` files committed to source control.

## License and notices

Original files in this release are offered under Apache-2.0. See
[`LICENSE`](./LICENSE) and [`NOTICE`](./NOTICE). The Folester name, other
trademarks, and production media are not included or licensed by this package.
Before publication, the copyright owner should confirm ownership and approve
the named copyright holder in the license notice.

## Project status

This public package is not an official production SDK. Confirm API
compatibility and licensing before using it in production.
