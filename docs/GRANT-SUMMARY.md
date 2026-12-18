# Folester grant summary

For the detailed funding narrative, proposed delivery phases, and suggested
success measures, see [`GRANT-APPLICATION.md`](GRANT-APPLICATION.md). The
[`DEMO-GUIDE.md`](DEMO-GUIDE.md) and [`GRANT-EVIDENCE.md`](GRANT-EVIDENCE.md)
help prepare a current demonstration and supporting evidence.

## Project

Folester is building an integrated ecosystem for community token
markets and simulated crypto trading, with a unique collectible layer tied to
Frames.

## Problem

Creators and communities often rely on disconnected launch, discovery,
trading, and participation tools. New participants also need a way to learn
market interfaces before trading real assets.

## Approach

Folester combines Frames token creation and discovery, TokenFT collectibles,
community programs, and simulated Folester Markets trading for
BTC, ETH, SOL, and BNB reference prices. Simulated balances let users explore
market interactions without implying derivatives trades using real money.

## Technical contribution

The product uses wallet identity, testnet state kept in the app, external
market data, simulated positions, and a unified client experience. Markets
source includes a Solana Devnet receipt path for settlement digests. Order
execution stays in the application. The public repository describes this
boundary and includes a small API client. Production execution and security
controls remain private.

## Grant outcomes to propose

Funding can support robust market data handling, auditable simulated account
flows, testing of risk and liquidation behavior, accessibility and mobile
improvements, developer documentation, and a safe path to deeper Solana
integration. Define measurable deliverables and dates with the grant program
before submission.

## Evidence and limits

Use the live product and this repository together when demonstrating Folester.
This repository is not the entire application source. Do not say simulated
trades settle on Solana or that NFTs are minted on mainnet unless verified.
Do not promise token value or unconfirmed exchange listings. Add verified
adoption, transaction, and test metrics only with dated evidence and a privacy
review.

This summary is project documentation, not an independent audit, legal
opinion, grant award, or guarantee of delivery. Confirm the live product state
and all requirements of the selected program on the date of submission.
