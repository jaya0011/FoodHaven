# FreshBite: Implementation Plan

Based on [plan.md](plan.md), which remains the product brief. This file covers how to build it.

## 1. Decisions and assumptions

Change any of these before Phase 0.

| Topic | Decision |
|---|---|
| Frontend | Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion |
| Backend | Node.js, Express, TypeScript, Mongoose, Zod for validation |
| Database | MongoDB Atlas free tier (MongoDB is not installed on this machine) |
| Repo | pnpm workspaces: `apps/web`, `apps/api`, `packages/shared` |
| Auth | Email and password, bcrypt, JWT in an httpOnly cookie |
| API access | Next.js rewrites `/api/*` to Express, so cookies stay same-origin |
| Client data | TanStack Query for server data, Zustand for the guest cart |
| Payments | Cash on delivery and a clearly labelled demo card option. No real gateway |
| Currency | INR (₹), formatted in one helper. Prices stored as integers in paise |
| Order tracking | Simulated: status advances on a timeline from the order time |
| Images | Free-licence food photos (Unsplash or Pexels), saved locally with credits |

Additions the brief needs but does not list: **Login**, **Register**, **Restaurant Details**, and a **404** page.

Out of scope: admin dashboard, restaurant owner portal, delivery partner app, real payments, maps, email and SMS. Data is managed by a seed script.

## 2. Folder structure

```
foodbite/
  apps/
    web/src/
      app/                 routes
      components/ui/       Button, Card, Input, Modal, Toast, Skeleton
      components/food/     FoodCard, CustomizeSheet, ReviewList
      components/layout/   Header, Footer, MobileNav
      features/            auth, cart, wishlist, orders
      lib/                 api client, price formatter
    api/src/
      models/  routes/  controllers/  services/  middleware/  seed/
  packages/shared/         Zod schemas and types used by both apps
```

## 3. Design system

| Token | Value | Use |
|---|---|---|
| primary | `#F47B35` | Buttons, highlights |
| background | `#FFF9F0` | Page background |
| text | `#39291F` | Body and headings |
| accent | `#8C9B68` | Badges, veg markers, decoration |

- Headings use Outfit, body text uses Inter, both through `next/font`.
- **Contrast:** white text on the orange is about 2.7:1, below the 4.5:1 guideline. Orange buttons use the dark text colour (about 5:1). The green is not used for small text.
- Spacing on an 8px rhythm, soft borders in place of heavy shadows, no decorative gradients.
- Motion: short fades, hover lift, cart drawer, page transitions. Respect `prefers-reduced-motion`.
- Breakpoints to check: 360, 768, 1024 and 1440px.

## 4. Pages

| Route | Contents |
|---|---|
| `/` | Hero with search, categories, popular dishes, top restaurants, offers, how it works, footer |
| `/explore` | Search, category, price, veg and rating filters, sorting, paging. Filters kept in the URL |
| `/restaurants` | Restaurant search and cuisine filter |
| `/restaurants/[slug]` | Info, menu by category, reviews |
| `/food/[slug]` | Gallery, customization, quantity, wishlist, reviews, related dishes |
| `/cart` | Quantities, remove, coupon, price breakdown |
| `/checkout` | Address, delivery slot, payment method, place order (login required) |
| `/orders`, `/orders/[id]` | History, tracking timeline, cancel, reorder, rate |
| `/profile` | Details, addresses, wishlist, password |
| `/login`, `/register` | Forms that return the user to where they were |

Every data page has loading, empty and error states.

## 5. Data model

| Collection | Main fields |
|---|---|
| User | name, email, passwordHash, addresses[], wishlist[] |
| Restaurant | name, slug, cuisines[], image, rating, deliveryTime, deliveryFee |
| Category | name, slug, image |
| Food | restaurant, category, name, slug, price, images[], isVeg, optionGroups[], rating |
| Cart | user, restaurant, items[] (food, options, qty), coupon |
| Coupon | code, type, value, minOrder, maxDiscount, expiresAt, usageLimit |
| Order | user, items[] (price snapshot), totals, address, payment, status, timeline[] |
| Review | user, food, order, rating, comment (one per user per ordered item) |

Cart rules:
- One restaurant per cart. Adding from another asks before replacing it.
- The same dish with different options is a separate line.
- A guest cart is stored in the browser and merged into the account at login.

## 6. API

| Area | Endpoints (under `/api`) |
|---|---|
| Auth | `POST /auth/register`, `/auth/login`, `/auth/logout`, `GET /auth/me` |
| Catalogue | `GET /categories`, `/foods`, `/foods/:slug`, `/restaurants`, `/restaurants/:slug`, `/search` |
| Cart | `GET /cart`, `POST /cart/items`, `PATCH` and `DELETE /cart/items/:id`, `POST /cart/merge`, `POST` and `DELETE /cart/coupon` |
| Wishlist | `GET /wishlist`, `PUT` and `DELETE /wishlist/:foodId` |
| Orders | `POST /orders`, `GET /orders`, `GET /orders/:id`, `POST /orders/:id/cancel` |
| Reviews | `GET /foods/:slug/reviews`, `POST /reviews` |
| Profile | `PATCH /profile`, address create, edit and delete, `PATCH /profile/password` |

The server recalculates all prices and discounts and never trusts totals sent by the browser. Also: rate limiting on auth, Helmet, input validation, and ownership checks on carts, orders and reviews.

## 7. Build phases

Each phase ends with its check passing before the next one starts.

| Phase | Work | Done when |
|---|---|---|
| 0. Setup | Workspaces, Next.js, Express, lint, env files, tokens, fonts, UI components | Both apps run with one command |
| 1. Homepage | All homepage sections with typed sample data, header, footer, mobile menu | Correct at all four widths. **You review and approve it** |
| 2. Backend | Models, seed (about 8 restaurants, 60 dishes, 3 coupons), catalogue API | API tests pass, homepage reads real data |
| 3. Discovery | Explore, Restaurants, Restaurant Details, Food Details, search, filters | Filters combine and survive a refresh |
| 4. Accounts | Register, login, logout, protected routes, profile, wishlist | Session survives reload, protected pages redirect |
| 5. Cart | Customization, cart, quantities, coupons, guest merge | Totals match the server in every case |
| 6. Orders | Checkout, order placement, history, tracking, cancel, reorder | A new user can order from start to finish |
| 7. Reviews | Ratings and reviews after delivery | Averages update on dish and restaurant |
| 8. Polish | Tests, accessibility, performance, SEO metadata, deployment | Section 8 passes |

The wishlist heart and add-to-cart buttons appear on the homepage in Phase 1. They work with browser storage then and move to the server in Phases 4 and 5, so no button is ever dead.

## 8. Testing and release

- **API:** Vitest and Supertest, mainly for auth, price calculation, coupons and order rules.
- **End to end:** Playwright for register, search, customize, cart, coupon, checkout, tracking and review, on desktop and mobile.
- **Manual:** keyboard navigation, screen reader labels, slow network, empty states.
- **Targets:** Lighthouse 90+ for performance, accessibility, best practices and SEO on the homepage.
- **Deployment:** two services (web and API) plus Atlas. Host to be chosen in Phase 8.

## 9. Before starting

1. A MongoDB Atlas connection string, needed from Phase 2. It goes in `apps/api/.env`, which is not committed.
2. Confirm the currency (INR assumed).
3. Confirm that simulated payments are enough.

Node 24, pnpm 12 and Git are already installed.
