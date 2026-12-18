# Folester

Folester is a Solana ecosystem project for creating community-led token markets
and exploring simulated digital-asset trading. Its product has two connected
areas: **Frames**, where communities launch and trade image-led token assets,
and **Markets**, a paper-trading terminal for crypto market scenarios.

**Project:** [folester.xyz](https://folester.xyz)  
**Public code in this repository:** a dependency-free API client and public
product, architecture, security, and roadmap documentation.  
**Private by design:** production services, authentication, execution and risk
rules, user records, reward administration, and infrastructure configuration.

## Why Folester

New crypto users often encounter markets as disconnected charts and trading
tools. Folester combines creator-led token launches, community discovery,
collectible ownership, participation tasks, and a simulated multi-asset market
in one product. The testnet lets users explore trading mechanics using
application-managed ANUL balances without representing those balances as
Solana tokens or real-money collateral.

## Product map

| Area | What users do | Important boundary |
| --- | --- | --- |
| Frames | Launch, discover, and trade community tokens called Frames | Testnet balances and trades are application records. |
| TokenFTs | Explore the NFT layer associated with Frames, including auctions and secondary-market actions | Testnet NFT records are not proof of a mainnet NFT mint. |
| Folester Markets | Explore BTC, ETH, SOL, and BNB price markets with simulated long/short positions | Simulated trading only; no real-money derivatives execution. |
| Community | Participate in points, missions, check-ins, referrals, and leaderboards | Campaign rules and reward decisions are administered by the service. |
| $ANUL | Ecosystem token concept and testnet denomination | Testnet ANUL is not a real token balance and has no assumed monetary value. |

Read [the product overview](docs/PRODUCT.md), [Frames](docs/FRAMES.md),
[Markets](docs/MARKETS.md), [tokenomics](docs/TOKENOMICS.md), and the
[grant summary](docs/GRANT-SUMMARY.md). For a fuller funding narrative, see
the [grant application brief](docs/GRANT-APPLICATION.md), [demo guide](docs/DEMO-GUIDE.md),
and [evidence checklist](docs/GRANT-EVIDENCE.md).

## How it fits together

```mermaid
flowchart LR
  U[User] --> W[Wallet connection]
  W --> F[Frames application]
  W --> M[Markets interface]
  F --> S[Folester service]
  M --> S
  S --> L[(Application ledger and records)]
  S --> P[External market data provider]
  W -. selected wallet and Solana actions .-> C[Solana network]
```

The application service is authoritative for testnet balances, simulated
trades, participation records, and campaign state. The public API client in
[`packages/api-client`](packages/api-client/) provides HTTP helpers; it does
not reimplement those service rules.

## Technical overview

- Web interface: Next.js App Router, React, and TypeScript.
- Service: server-side application APIs with an application database.
- Market data: CoinGecko REST and WebSocket market-data interfaces are used
  by the private Markets service. The API key is never part of this repository.
- Solana: wallet connection is used for user identity and selected Solana
  flows. Simulated Markets positions and Frames testnet balances are not
  settled on Solana.
- Public client: plain JavaScript with TypeScript declarations and no runtime
  dependencies.

For a high-level design and explicit scope boundaries, see
[`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## Run the public client checks

Requirements: Node.js 18 or newer. No dependency installation is needed.

```sh
npm test
npm run check
```

See [`packages/api-client/README.md`](packages/api-client/README.md) for client
examples. Live access depends on an API deployment, its authentication policy,
and the caller's origin; mock tests do not imply live service access.

## Status and claims

Folester is an evolving product. This repository deliberately separates
verified architectural facts from planned or campaign-specific items. Check
the live product and current official announcements for the latest feature
availability, dates, and eligibility. This repository makes no promise of
token value, exchange listing, investment return, or future reward.

## Security and licensing

Do not commit API credentials, private keys, wallet seed phrases, user data,
database files, logs, or production infrastructure details. See
[`SECURITY.md`](SECURITY.md) and [`.env.example`](.env.example). Original
content here is offered under Apache-2.0; see [`LICENSE`](LICENSE) and
[`NOTICE`](NOTICE). Trademarks and third-party marks remain with their owners.

## Contributing

Read [`CONTRIBUTING.md`](CONTRIBUTING.md) before opening an issue or pull
request. Contributions to this repository do not grant access to Folester's
private production systems.
