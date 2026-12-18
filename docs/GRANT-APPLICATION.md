# Folester grant application brief

This document is a reusable project brief, not an application to a specific
grant program. Adapt the scope, requested amount, eligibility language, and
milestones to the program's current rules before submitting.

## Executive summary

Folester is a Solana ecosystem product combining creator-led community token
markets (Frames), a related collectible experience (TokenFTs), community
participation tools, and a simulated multi-asset market terminal. It is built
to make market participation more approachable by putting creation,
discovery, social participation, and simulated trading in one product.

Folester Markets uses external BTC, ETH, SOL, and BNB reference prices for
simulated long and short positions. Frames and Markets testnet balances and
positions are application-managed. The product is not representing these
features as real-money derivatives or as on-chain balances. Solana is used for
wallet identity and designated network actions; the source reviewed for this
public release also contains a Devnet receipt path for closed-position
settlement digests. That receipt is an audit reference, not financial
settlement.

The public repository provides product and architecture documentation plus a
small dependency-free API client. The production application and its
execution, risk, authentication, and administration logic remain private.

## Problem and opportunity

Early-stage creators and communities often need separate products for
launching an asset, helping an audience discover it, encouraging participation,
and learning how markets work. This fragmentation makes it harder to create a
coherent community experience. At the same time, real-money leveraged trading
is not an appropriate first step for many learners.

Folester's approach is to connect these activities in one product and provide
a simulated environment for market interaction. The intended outcome is a
more understandable path from community creation to market literacy, while
keeping testnet balances distinct from real assets.

## Product and users

### Frames

Creators launch image-led community assets called Frames. Participants can
discover and trade them in the Frames testnet. Points, check-ins, missions,
referrals, and leaderboards support participation programs. These balances,
trades, and rewards are application records governed by service-side rules.

### TokenFTs

TokenFTs connect a Frame with a unique collectible experience. The product
design includes an initial bidding phase and later marketplace actions such as
bidding, listing, and trading. The current testnet experience is application
managed; this repository does not contain a minting program or establish that
each testnet collectible is a mainnet NFT.

### Folester Markets

Markets provides simulated exposure to BTC, ETH, SOL, and BNB reference prices,
including long and short positions. The private service handles simulated
balances, positions, PnL, margin, liquidation, and risk transitions. External
market data informs the displayed reference prices; it is not a derivatives
execution venue or an oracle for real-money settlement.

## Why Solana

Folester is designed around Solana wallet identity and selected Solana user
flows. This gives the product a native path to the Solana community and a
clear boundary between wallet actions and application-managed testnet
accounting. The project does not claim that simulated Frames or Markets
balances are Solana assets. The present architecture keeps the product usable
as a testnet while leaving future on-chain product decisions to separate
design and security review.

## What a grant would enable

Funding would support a defined development and verification program rather
than token distribution or speculative market activity. Candidate work areas:

1. Market-data reliability: freshness checks, provider outage behavior,
   historical data correctness, and visible recovery states.
2. Simulated trading integrity: independent scenario tests for position
   accounting, fees, margin, liquidation, take-profit, and stop-loss behavior.
3. Solana integration quality: document and validate the scope of wallet flows
   and Devnet receipts without implying that receipts settle positions.
4. Creator and collector experience: improve the Frames-to-TokenFT journey,
   mobile usability, accessibility, and error recovery.
5. Public developer surface: maintain the API client, examples, integration
   documentation, and a safe contribution process.

The final funded scope should be narrowed to the grant's mandate and approved
budget. No requested amount is stated here because a program and budget have
not been supplied.

## Proposed delivery plan

These are proposed relative milestones, not commitments or completed work.

| Phase | Proposed deliverables | Acceptance evidence |
| --- | --- | --- |
| 1. Baseline and design | Confirm funded scope, document data boundaries, define market and Frames test scenarios | Signed-off scope, architecture note, test matrix |
| 2. Reliability | Improve quote freshness and outage handling; add observable failure states | Recorded provider failure/recovery scenarios and logs with sensitive data removed |
| 3. Trading correctness | Validate fees, PnL, margin, liquidation, TP/SL, and close-position accounting | Reproducible test report covering normal, boundary, and adversarial cases |
| 4. User experience | Improve mobile/accessibility flows across the agreed Frames and Markets journeys | Device-size review, accessibility checklist, completion recordings |
| 5. Public release and report | Update docs/API client, publish non-sensitive implementation evidence, report outcomes | Public release notes, API examples, final metrics and grant report |

The grant owner should replace phases with calendar dates after award terms and
team capacity are confirmed.

## Proposed success measures

Targets should be agreed with the grant program after collecting a baseline.
Do not present these measures as current Folester statistics.

| Measure | How to measure | Baseline needed |
| --- | --- | --- |
| Quote reliability | Valid quote availability and stale-quote rejection rate over a defined observation period | Dated service monitoring export |
| Trading correctness | Pass rate of documented position/risk scenarios, including edge cases | Test run report and scenario set |
| User journey completion | Completion rate and median time for selected onboarding, launch, and simulated trade flows | Privacy-reviewed, aggregated analytics |
| Mobile quality | Critical flow success across agreed device/browser matrix | Dated manual/device test record |
| Developer usability | API client examples run successfully against a documented environment | Reproducible example output; no secrets |
| Solana integration | Successful verification of the stated wallet/Devnet receipt flows | Public transaction references or redacted verification record, where safe |

Avoid publishing wallet-level user activity, private account data, or
unverified volume and adoption claims. Use aggregate metrics with a collection
window, methodology, and source.

## Security, user safety, and scope boundaries

- Markets trading described here is simulated and does not execute real-money
  derivatives.
- Testnet ANUL balances and simulated positions are not represented as
  redeemable assets or collateral.
- Market data is an input to the application, not a secure derivatives oracle.
- Server-side authorization and accounting are authoritative; the public
  client is not trusted to decide balances or rewards.
- Public documentation excludes secrets, private keys, user records,
  production network details, and private execution rules.
- Mainnet trading, asset custody, NFT issuance, and changes to real-money
  payment flows require separate technical, legal, and security decisions.

This repository is not an independent security audit. A grant reviewer should
evaluate any claims about audits, compliance, or production controls against
separate evidence.

## Sustainability

The near-term operating model is to continue developing the integrated
product, keep its simulated trading boundary explicit, and maintain a small
public integration surface. Grant-funded work should produce durable
engineering outputs such as test scenarios, reliability improvements,
documentation, and reusable client examples. Any future fees, token utility,
or revenue model must be described only after it is approved and documented;
this brief does not promise a specific business model.

## Information to add for a specific application

This repository cannot substantiate facts that have not been provided or
independently verified. Complete these items for each grant application:

- Applicant legal entity, jurisdiction, and grant-eligible contact.
- Named team members, roles, relevant experience, and time allocation.
- Requested amount, itemized budget, exchange-rate assumptions, and funding
  period.
- Grant-specific Solana ecosystem fit and how each deliverable advances it.
- Dated product demo and reproducible demonstration environment.
- Verified adoption/activity metrics with definitions and collection window.
- Delivery dates, dependencies, risks, and a named owner for each milestone.
- Any required IP, open-source, reporting, or conflict-of-interest disclosures.

Do not fill these gaps with invented credentials, traction, partnerships,
exchange listings, or future guarantees.
