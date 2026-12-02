# Swapping the demo data layer for a real backend

Nothing in the UI talks to fixtures. Every screen reads through a **repository** — an async function
that already looks like an API call. To connect a real backend, replace the body of each repository
function. No component, page, store or query changes.

```
UI  →  feature queries.ts (TanStack Query)  →  data/repositories/*.ts  →  data/db/* (fixtures)
                                                     ↑
                                            replace this layer
```

## Rules the repositories already keep

- Every function is `async` and returns plain JSON-shaped objects.
- Every returned object is validated with a zod schema from `src/data/schemas.ts`.
- Returned data is cloned, so callers cannot mutate the fixtures.
- Latency goes through `delay()` in `src/data/network.ts` (120–450 ms with jitter). Keep it while
  demoing; remove it when the network provides real latency.
- Server-like paging uses a cursor (`nextCursor: number`). A real API can map it to `offset`/`page`.
- Mutations (`placeOrder`, address CRUD, user updates) write to `localStorage` under
  `haat-demo-db` with a version key, then return the written record exactly as a server would.

## The swap, one function at a time

Example — `src/data/repositories/products.ts`:

```diff
 async listProducts(args: ListProductsArgs = {}): Promise<ListProductsResult> {
-  await delay()
-  return filterFixtures(args)
+  const params = new URLSearchParams()
+  if (args.category) params.set('category', args.category)
+  if (args.q) params.set('q', args.q)
+  if (args.sort) params.set('sort', args.sort)
+  params.set('cursor', String(args.cursor ?? 0))
+  params.set('limit', String(args.limit ?? 12))
+  const res = await fetch(`/api/products?${params}`)
+  if (!res.ok) throw new Error('Could not load products')
+  return listProductsResultSchema.parse(await res.json())
 }
```

That is the whole pattern: build the request from the arguments the UI already passes, call
`fetch`, parse the response with the same zod schema.

## What each repository covers

| File | Functions | Notes |
| --- | --- | --- |
| `products.ts` | `listProducts`, `getProduct`, `getProductsByIds`, `bestsellers`, `freshByCategory`, `deals`, `categories` | Listing filters and facets are computed here today; a real server should return the same shape, including `facetBrands` and `priceBounds`. |
| `search.ts` | `suggest`, `trending`, `needs` | `suggest` is debounced in the UI at 150 ms. |
| `users.ts` | profile, wishlist, saved lists, recent searches | Wishlist and lists are already optimistic in the UI. |
| `users.ts` (`addressesRepository`) | `list`, `create`, `update`, `remove` | Keep "exactly one default" server-side too. |
| `orders.ts` | `placeOrder(draft, clientKey)`, `list`, `get` | **Idempotency**: the client sends a `clientKey`; the server must return the same order for a repeat. This is tested in `orders.test.ts`. |
| `coupons.ts` | `get`, `list` | Validation rules live in `src/lib/pricing.ts` and must move server-side; the client check is a courtesy. |
| `slots.ts` | `list` | Return capacity and booked counts so full slots can be disabled. |
| `pincodes.ts` | `check`, `popular` | Six-digit pincodes; anything not in the list is "not serviceable yet". |
| `payments.ts` | `pay` | **Stub.** Replace with Cashfree (or another PSP) later. Keep the `PaymentResult` shape so checkout does not change. |
| `recipes.ts` | `list`, `bundles` | Bundles resolve product ids to current prices. |

## Rules that must move to the server

These are enforced in the client for the demo. A real backend must not trust the client for them:

1. **Prices and totals.** `lib/pricing.ts` recomputes from the catalogue. The server must recompute
   the bill from its own prices and reject a mismatched total.
2. **Coupon eligibility.** Minimums, caps, expiry and first-order rules belong on the server.
3. **Stock.** Checked at add-to-cart and shown on the PDP. Re-check at order placement.
4. **Slot capacity.** Disabled full slots client-side; the server must enforce the booking atomically.
5. **Idempotency.** `clientKey` must be unique per order and stored server-side.

## Env and failure injection

- `?fail=1` on any URL makes the next repository call throw once, so error states can be reviewed.
- `VITE_DEMO_FAIL=1` at build time does the same.
- A dev-only "Reset demo data" link in the footer clears local state.

## Suggested server contract

```
GET  /api/products?category=&q=&sort=&cursor=&limit=&brand=&diet=&min=&max=&rating=&discount=&stock=
GET  /api/products/:slug
GET  /api/categories
GET  /api/search/suggest?q=
POST /api/coupons/validate            { code, subtotalPaise, isReturningCustomer }
GET  /api/slots
POST /api/pincodes/:pincode/check
POST /api/orders                      { draft, clientKey }  → Order
GET  /api/orders?status=
GET  /api/orders/:id
GET  /api/account/addresses
POST/PATCH/DELETE /api/account/addresses/:id
PATCH /api/account/profile
POST /api/payments/intent             (Cashfree: create order, return payment_session_id)
POST /api/payments/webhook            (Cashfree: verify signature, mark order paid)
```

Validate every response with the zod schemas in `src/data/schemas.ts`; that is the contract.
