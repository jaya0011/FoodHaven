# FreshBite

Good food. Great mood. Every bite matters.

Food ordering web app. See [plan.md](plan.md) for the brief and [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md) for the phases.

## Run

```
pnpm install
pnpm dev
```

The web app starts on http://localhost:3000, or the next free port (shown in the terminal). The API starts on http://localhost:4000.

## Check

```
pnpm typecheck
pnpm lint
pnpm build
```

## Status

Phases 0 (setup) and 1 (homepage) are built. The homepage uses sample data from `apps/web/src/lib/data.ts`, and the cart, wishlist and offer are stored in the browser. Checkout, accounts and the database come in later phases.

Dish and restaurant photos are from [Unsplash](https://unsplash.com/license). The hero animation uses layers cut from one owner-supplied burger image, plus a cola glass made from an Unsplash photo (`apps/web/public/hero`). The pizza animation uses layers cut from an owner-supplied pizza image (`apps/web/public/pizza`).
