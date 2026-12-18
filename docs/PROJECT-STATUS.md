# Project status and evidence boundaries

This summary reflects product direction and repository source reviewed on
18 December 2026. It is not a live uptime report or independent security audit.

| Component | Source-level status | What this public repository proves |
| --- | --- | --- |
| Frames testnet | Frames creation, discovery, simulated token trading, points and community routes exist in the application source | This repo explains the system and exposes a small read/API client; the private service remains authoritative. |
| TokenFT/NFT testnet | NFT market, bidding, listing, ownership, and campaign routes exist in source | Testnet NFT state is application-managed; this repo includes no mint program and does not prove mainnet minting. |
| Folester Markets | BTC, ETH, SOL, and BNB market configuration and a server-side market engine exist in source; CoinGecko REST/WebSocket feed code exists | This repo documents the simulated product but does not expose or independently build the execution/risk engine. |
| Airdrop registration | Separate wallet and Solana USDC registration code exists in the private application | This repo documents announced user-facing terms, but contains no verifier, receiving address, user records, or guarantee of payout. |
| Public API client | Included under `packages/api-client` | It is independently testable with mocked fetch responses; deployed CORS/auth compatibility has not been live-tested here. |

The live product's status can differ from source-level capability. Review the
official site and project announcements before citing feature availability,
campaign status, counts, uptime, or delivery dates in a grant application.
