# Haat — implementation plan

Spec: the approved prompt (sections 1–13). Stack pinned there. Design world pinned there.
This file tracks task order; the prompt is the authority on detail.

## Phase 1 — context + tokens — DONE
- [x] Vite + React + TS strict, Tailwind v4, alias, Vitest
- [x] PRODUCT.md, DESIGN.md
- [x] tokens.css, base.css, fonts, motion tokens
- [x] Contrast measured for every text pair (ink-3 on paper 5.29:1, white on leaf-700 10.08:1)

## Phase 2 — data + state — DONE
- [x] brand.ts, schemas.ts, db fixtures (12 categories, 74 products, 6 recipes, 4 bundles, 4 coupons, 15 pincodes, 3-day slots)
- [x] seed + network (jitter, `?fail=1`) + 10 repositories
- [x] lib/money, lib/pricing (+14 tests), lib/url-state, lib/format, lib/a11y
- [x] state/cart, wishlist, ui, auth, checkout
- [x] TDD: pricing, cart store, placeOrder idempotency (28 tests green)

## Phase 3 — primitives — DONE
- [x] Button, Input, Field, Sheet, Dialog, Accordion/Tabs, Select, Badge, Price, QuantityStepper,
      Skeleton, EmptyState, Placeholder, ProductImage, Chip, Rating, Receipt, Sticker, Toast, DemoMark
- [x] motion tokens, Reveal (visible at rest), useReducedMotion

## Phase 4 — Home hero alone — DONE
- [x] Hero + crate + sticker + slots; screenshotted and revised at 390 and 1440

## Phase 5 — shell + Home sections — DONE
- [x] Announcement, header, mega-menu, location sheet, search overlay, cart drawer, footer, 404,
      offline banner, skip link, scroll restoration
- [x] All 12 home sections built and reviewed on screen

## Phase 6 — listing/search/product — DONE
- [x] /c/:slug, /offers, filter panel + sheet, sort, chips, load more, skeletons/empty/error
- [x] /search + overlay keyboard flow
- [x] /p/:slug gallery, variants, sticky bar, accordions, FBT, similar, reviews, OOS, not found

## Phase 7 — cart + checkout — DONE
- [x] /cart, drawer, receipt, coupon states, substitution, free-delivery bar
- [x] Checkout five steps, validation, error summary, processing, failure, idempotency
- [x] /order/:id tracker

## Phase 8 — auth + account — DONE
- [x] /login phone OTP demo (clean full-screen route)
- [x] Account overview/orders/detail/addresses/wishlist/lists/profile/wallet/payments/help
- [x] Static pages and 404

## Phase 9 — motion pass — DONE
- [x] Gated every animation; removed dead motion; capped search-open at 120 ms; made the marquee
      pause on hover and rest under reduced motion; fixed under-budget issues

## Phase 10 — responsive pass — DONE
- [x] 72 page/width pairs at 360–1920: no horizontal overflow
- [x] Reduced motion and keyboard flow verified by script
- [x] Fixed grid `min-w-0` overflow in cart and account, sticky bar padding, 768 nav wrap-off,
      mobile filter button leaking to desktop

## Phase 11 — quality gates — DONE
- [x] `impeccable detect` on src (clean) and on the rendered page (only brief-pinned forms remain)
- [x] hallmark sloplint: 0 errors category-wise except documented false positives; ring literals
      tokenised; arrow-glued labels and middle-dot direction fixed; uppercase coupon field removed
- [x] Text floor raised to 12 px everywhere
- [x] Deep review of home, listing, product, cart, checkout, account, login, offers, FAQ
- [x] Full purchase-flow regression test passes

## Phase 12 — security + wrap-up — DONE
- [x] Client security review in `docs/security-review.md`; no injection sink, no secrets,
      `pnpm audit --prod` clean
- [x] Corrections log in `docs/corrections.md` (no user corrections this session)
- [x] Production build succeeds; bundle split so no chunk exceeds 500 kB
