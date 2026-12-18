# Frames and TokenFTs

## User flow

1. Connect a supported wallet to the Frames testnet.
2. Create a Frame with its name, artwork, and optional project information.
3. Discover Frames through categories and market data.
4. Trade using simulated ANUL balances maintained by the application.
5. Explore the collectible associated with the Frame in the NFT marketplace.

## NFT lifecycle

The product design uses one unique NFT record associated with each Frame. A
new collectible is offered in a 24-hour initial bidding period. Following that
period, the NFT marketplace supports listings, bids, and secondary-market
actions. The product also has a time-limited NFT bounty campaign whose award
and eligible-item rules are controlled by the service and shown in the live
interface.

## Testnet boundary

Testnet ownership, bids, sales, points, and ANUL balances are recorded in the
Folester application. This public repository contains no NFT minting program
or custody contract. Users should not interpret an application record as
on-chain ownership of a mainnet NFT.

## Tactical launches

Tactical mode is a launch configuration with creator commitment and holder
vesting rules described in the product interface. The implementation and
enforcement remain in the private service. This repository does not disclose
or simulate those rules and does not claim they are enforced by a Solana
program.
