# Grant evidence checklist

Use this checklist to make a grant application verifiable without publishing
private user data or production secrets. Evidence should be dated, attributable,
and consistent with the grant program's rules.

## Public evidence already in this repository

- Product areas and status boundaries: [`PRODUCT.md`](PRODUCT.md),
  [`FRAMES.md`](FRAMES.md), and [`MARKETS.md`](MARKETS.md).
- System boundaries and Solana role: [`ARCHITECTURE.md`](ARCHITECTURE.md).
- Project-level funding narrative: [`GRANT-APPLICATION.md`](GRANT-APPLICATION.md).
- Independently testable public client with examples and mock-based tests:
  [`../packages/api-client/`](../packages/api-client/).
- License, contribution process, and security-reporting guidance at the
  repository root.

These materials explain the project and public client. They do not prove
production service availability, user adoption, transaction totals, or an
independent security audit.

## Evidence to prepare before applying

| Claim in an application | Appropriate evidence | Publication notes |
| --- | --- | --- |
| Product is currently available | Dated walkthrough, route list, and tested browser/device | Remove personal data and expired campaign states |
| Users are participating | Aggregated counts with definitions, time window, and query method | Never publish wallet-linked rows or identifying analytics |
| Market data is working | Dated quote and outage/recovery observations | Do not expose provider keys or paid-plan headers |
| Simulated trading is correct | Reproducible scenario report covering fees, PnL, margin, liquidation, and TP/SL | Describe limitations and tests not run |
| Solana flows work | Public Devnet transaction references or a redacted verification report | State exactly what each transaction represents |
| A milestone is complete | Release, demo, test report, or linked public artifact | Separate shipped work from planned work |
| Team can deliver | Public biographies and named milestone owners | Obtain consent before publishing personal information |
| Budget is reasonable | Itemized cost table, assumptions, and requested period | Match the program's eligible-cost rules |

## Metrics recording template

For each metric, record:

- Metric name and exact definition.
- Start and end timestamps, including timezone.
- Source system and query or collection method.
- Numerator, denominator, and exclusions where applicable.
- Whether the number is unique users, sessions, wallets, trades, or requests.
- Privacy review and aggregation method.
- Reviewer and date checked.

Do not publish an unlabeled “total users,” “volume,” “transactions,” or
“growth” figure. Those terms can mean different things across systems.

## Review before public release

- Remove API keys, private keys, seed phrases, tokens, cookies, signed URLs,
  and authentication headers.
- Remove wallet-linked user exports, support conversations, and admin data.
- Inspect screenshots and video frame by frame for browser tabs, addresses,
  account identifiers, and internal controls.
- Verify any partner, exchange, grant, token allocation, or launch claim with
  dated authorization before including it.
- Label planned work, testnet behavior, and mainnet functionality separately.
