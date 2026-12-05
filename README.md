# Isoko

Week 10 Workshop 1: a Redux Toolkit shopping cart.

Pair: _name 1_, _name 2_

## Run

    npm install
    npm run dev

## Why products are in React Query and the cart is in Redux

Products are server state: the server owns them, and our copy can go stale.
React Query handles fetching, caching, loading and errors.
The cart is client state: the user owns it, many components read and change it,
and every change should be traceable. Redux gives us one store, named actions
and DevTools history.

## Changes from the handout

- Discount is not rounded in USD (small discounts were rounding to 0).
- Coupon errors are cleared on remove and on refresh.
- Out-of-stock products and inherited object keys (e.g. "constructor") are rejected.

## Still to do

- Export a DevTools session as `devtools-session.json`.
- Deploy and post the links.
