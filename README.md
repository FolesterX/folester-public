# Folester

Folester is a Solana ecosystem for markets where creators launch tokens,
communities trade collectibles, and users practice simulated crypto trading.

**Project:** [folester.xyz](https://folester.xyz)

This public repository contains product and architecture documentation and a
small API client. The production app, its trading rules, user records,
authentication, and infrastructure remain private.

## Product

| Area | What it does |
| --- | --- |
| Frames | Creators launch tokens built around community artwork. Users can discover and trade them on the testnet. |
| TokenFTs | Each Frame has a related collectible, with an initial auction and later marketplace trading. |
| Markets | Users practice simulated long and short trades using BTC, ETH, SOL, and BNB reference prices. |
| Community | Points, missions, daily check-ins, referrals, and leaderboards support participation. |
| ANUL | The testnet denomination. Testnet balances are app records, not Solana tokens or real collateral. |

Frames and Markets testnet balances, trades, and collectible ownership are
managed in the app. They do not represent mainnet assets. Markets does not
execute derivative trades with real funds.

## Architecture

```mermaid
flowchart LR
  U[User] --> W[Wallet connection]
  W --> F[Frames]
  W --> M[Markets]
  F --> S[Folester service]
  M --> S
  S --> L[(App records)]
  S --> P[Market data]
  W -. selected wallet actions .-> C[Solana]
```

The Folester service manages testnet balances, trades, and
community records. Markets uses CoinGecko price data. Selected wallet flows
use Solana. Source reviewed for this release also contains a Devnet receipt
path for settlement digests. It is an audit reference, not trade settlement.

The public client in [`packages/api-client`](packages/api-client/) provides
HTTP helpers and examples. It does not implement the private trading engine,
accounting, authentication, or risk rules. Live API access depends on service
authentication and origin settings.

## Grant materials

- [Grant summary](docs/GRANT-SUMMARY.md)
- [Grant application brief](docs/GRANT-APPLICATION.md)
- [Demo guide](docs/DEMO-GUIDE.md)
- [Evidence checklist](docs/GRANT-EVIDENCE.md)
- [Product overview](docs/PRODUCT.md)
- [Frames](docs/FRAMES.md)
- [Markets](docs/MARKETS.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [Tokenomics](docs/TOKENOMICS.md)

## Public client

Requirements: Node.js 18 or newer. No install step is required.

```sh
npm test
npm run check
```

See [`packages/api-client/README.md`](packages/api-client/README.md) for
examples. The client uses mocked tests. Those tests do not prove that a live
deployment is available.

## Status and security

Check the live product and current announcements for feature availability and
campaign dates. This repository makes no promise about token value, exchange
listings, investment returns, or rewards.

Do not commit API keys, private keys, wallet phrases, user data, database files,
logs, or production infrastructure details. See [`SECURITY.md`](SECURITY.md),
[`.env.example`](.env.example), [`LICENSE`](LICENSE), and [`NOTICE`](NOTICE).
The project name and third party marks remain with their owners.

## Contributing

Read [`CONTRIBUTING.md`](CONTRIBUTING.md) before opening an issue or pull
request. This public repository does not grant access to private production
systems.
