# Folester Markets

## Scope

Folester Markets is a paper-trading feature built around BTC, ETH, SOL, and BNB
reference prices. It is designed for product learning and testnet participation,
not real-money trading.

## Trading concepts

The interface and private service cover:

- Long and short positions.
- Leverage and reserved margin.
- Entry price, position size, and simulated PnL.
- Take profit and stop loss, including price-based and amount-based controls.
- Liquidation thresholds and open-position management.
- Portfolio, order history, and trading history.

Balances, orders, positions, settlement, and risk decisions are maintained by
the private application service. This repository does not contain execution
or liquidation algorithms. The values displayed in this environment are
simulated and do not represent user-owned real assets.

## Market data

The private service uses CoinGecko REST and WebSocket feeds for external market
data. A production integration must cache responses, respect provider terms and
limits, track timestamps and freshness, handle disconnects, and reject stale
or malformed quotes. CoinGecko provides data, not Folester's order engine or
derivatives risk guarantees. Provider credentials are private and are not
included here.

## Solana relationship

Wallet connection provides ecosystem identity and can support specific Solana
flows. Simulated Markets trades do not execute as real spot or perpetual
transactions on Solana. Any receipt or settlement design is a separate
service/program boundary. The current source includes a receipt worker that
anchors a digest of closed-position settlement data in a Solana Devnet Memo
transaction and verifies the returned transaction before marking a receipt
complete. This provides an auditable on-chain reference while simulated
balances, execution, and PnL remain off-chain. The receipt is not a transfer of
funds or proof of a real-money trade. This repository does not include the
signer configuration or worker implementation, and does not independently
verify deployed Devnet receipts.

## Safety model

The server is authoritative for balances and positions. A client display is
not proof of settlement. Market-data outage, stale quotes, duplicate requests,
concurrent closes, and liquidation timing are service-level risks. The public
API client avoids automatic retries for writes to reduce duplicate-action
risk.
