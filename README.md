# Haat

A premium online grocery storefront for the weekly shop, built for the Indian market and running
entirely on demo data.

**The weekly market, sorted.** Fresh produce from the morning mandi, the staples you reorder without
thinking, and a delivery slot you pick.

```bash
pnpm install
pnpm dev          # http://localhost:5173
```

## What is here

A complete storefront, not a landing page:

- **Home** — hero, 12 category tiles, fresh-today tabbed rail, offer pair with a mini receipt,
  shop-by-need, basket builders, bestsellers, recipes with add-all, deals, trust strip, brand
  marquee, FAQ.
- **Listing** — `/c/:slug`, `/offers`, `/search`; desktop filter column, mobile filter sheet, sort,
  removable filter chips, load more, skeletons, empty and error states. Every filter, sort and page
  is in the URL, so views are shareable and the back button behaves.
- **Product** — gallery, variant rail, quantity stepper, pincode check, description/nutrition/
  storage/origin accordions, frequently-bought bundle, reviews labelled demo, similar products,
  mobile sticky buy bar.
- **Search** — `/` opens an overlay with recent searches, trending, instant results and keyboard
  navigation; `/search?q=` is the full listing.
- **Cart** — line editing with undo, free-delivery progress, coupon states (applied, invalid,
  expired, below-minimum), substitution preference, forgot-something rail, receipt summary.
- **Checkout** — five collapsible steps (contact, address, slot, payment, review), inline validation
  with an error summary that takes focus, price-changed and payment-failed states, double-submit
  protection, idempotent order placement.
- **Order confirmation** — animated tracker, items, bill, slot and address.
- **Auth and account** — phone-first OTP (demo code `123456`), overview, orders with filters and
  reorder, order detail, address CRUD, wishlist, saved lists, profile, wallet, payment methods, help.
- **Static** — about, contact, FAQ, delivery, returns, terms, privacy, brands, plus a 404 and an
  error boundary.

## Demo behaviour you should know about

- Every business claim, threshold and contact string is in **`src/data/brand.ts`**, and every one of
  them is demo content. Change them there, not in components.
- The OTP is always **123456**. No SMS or email is sent.
- Payments are a **local stub**: any UPI ID works except one containing `fail`; any card works except
  one ending `0002`. No card data is stored.
- Product photography is replaced by **designed placeholders** tinted by category. Drop a `src` onto
  a fixture in `src/data/db/products.ts` and `ProductImage` renders the real photo with no layout
  change.
- Ratings and reviews are demo data and are labelled as such where they could mislead.
- Serviceability is a **15-pincode demo list** in `src/data/db/pincodes.ts`.
- A dev-only **Reset demo data** link sits in the footer.

## Architecture

```
src/
  app/        router, providers, shell layout
  pages/      one thin file per route
  features/   catalog, cart, checkout, search, account, home: components + hooks + queries
  ui/         design-system primitives (Button, Input, Sheet, Receipt, Placeholder, …)
  motion/     tokens, presets, reduced-motion hook, Reveal
  state/      zustand: cart, wishlist, ui, auth, checkout
  data/       the data layer — brand, schemas, fixtures, repositories
  lib/        pricing, money, format, url-state, cn, a11y
  styles/     tokens.css, base.css
```

The UI never imports fixtures. It reads through **repositories** in `src/data/repositories`, which
are async functions shaped exactly like a real API and validate their output with zod. The cart
stores only ids and quantities; prices are always resolved from the catalogue, so they cannot go
stale.

**To connect a real backend, read [`src/data/README.md`](src/data/README.md).** It is one page and
nothing else changes.

## Design

The visual system is documented in [`DESIGN.md`](DESIGN.md): warm paper, deep bottle green,
turmeric and chilli accents, Bricolage Grotesque for display and Figtree for UI, sticker badges,
perforated receipts and price tags. Product truth lives in [`PRODUCT.md`](PRODUCT.md).

## Checks

```bash
pnpm check              # type-check + unit tests
pnpm test               # pricing, cart store, order idempotency (28 tests)
pnpm verify:responsive  # 72 page/width pairs, horizontal-overflow check
pnpm verify:a11y        # skip link, reduced motion, keyboard paths
pnpm lint               # oxlint, including the data-layer boundary rule
pnpm build              # production build
node scripts/flow-test.mjs   # full purchase flow in a real browser
```

`scripts/flow-test.mjs`, `scripts/a11y-motion.mjs` and `scripts/responsive.mjs` need the dev server
running and use your local Chrome through `playwright-core`.

Screenshots from the build session are in `shots/`.

## Stack

Vite 8, React 19, TypeScript strict, Tailwind v4, TanStack Query, Zustand, React Router, Radix UI and
Vaul for accessible overlays, Motion for the small amount of choreography, Sonner for toasts,
react-hook-form with zod, Vitest.

## Not included, by design

No Cashfree or other payment provider yet — checkout calls `payments.ts`, a stub with the same shape
a provider integration would have. No backend, no analytics, no tracking scripts.
