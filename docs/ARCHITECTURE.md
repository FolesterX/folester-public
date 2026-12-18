# Architecture and public/private boundary

## Architecture overview

```mermaid
flowchart TB
  Browser[Web application] --> API[Private Folester API]
  API --> DB[(Application database)]
  API --> CG[CoinGecko market data]
  Browser --> Wallet[Solana wallet adapter]
  Wallet --> Solana[Solana network for designated wallet flows]
  SDK[Public API client] --> API
```

The public API client and this documentation describe the integration boundary.
The private service owns business rules, state transitions, access checks,
rate limits, durable records, and operational monitoring.

## Observed technology

The existing application source uses Next.js App Router, React, and TypeScript
for the web interface, with Node.js server components and an application
database. It includes API routes for Frames, NFTs, Markets, accounts, and
community features. The production tree also contains multiple deployment and
database adapters; this public repository intentionally does not prescribe
which infrastructure path is active.

The Markets code uses a server engine and CoinGecko REST/WebSocket market data.
Source also contains a Solana Devnet receipt worker that publishes and verifies
a digest for closed position settlement records. Market execution and account
balances remain off chain. The receipt is an audit reference, not asset
settlement. The public release does not publish the
engine, receipt signer configuration, deployment configuration, or provider
key.

## Data and trust boundaries

- Wallet connection does not put testnet data on chain.
- Frames balances, simulated trades, Markets accounts, and testnet NFT state
  are records kept in the application.
- The server must authenticate wallets, authorize actions, and validate every
  state change.
- External quotes must be checked for freshness and validity before risk or
  settlement calculations.
- The client package never treats its own state as authoritative.

## What this repository contains

- Product and technical overview documents.
- A small HTTP API client with type declarations and no dependencies.
- Tests with mocks and examples.

## What remains private

- Production server route implementations and business logic.
- Market execution, PnL, liquidation, and risk policy.
- Wallet authentication implementation and admin controls.
- Database schema/data, migrations, backups, logs, and private user records.
- Reward, eligibility, abuse prevention, payout, and registration verification.
- Provider credentials, Oracle/Cloudflare configuration, deployment scripts,
  internal network identifiers, and uncleared brand/media assets.
