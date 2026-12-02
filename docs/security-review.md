# Security review — Haat client app

Scope: the browser application only. No backend, no payment provider, no deployment config is in
this repository, so nothing about servers or infrastructure is claimed here.

## Sinks checked

| Sink class | Result |
| --- | --- |
| `dangerouslySetInnerHTML`, `innerHTML`, `outerHTML`, `document.write` | **None present.** Every string renders through React JSX, which escapes by default. |
| `eval`, `new Function`, string timers | **None present.** |
| `javascript:` / `data:` URLs in links | **None.** All `to`/`href` values are static literals or template strings built from route params that originate in the repo's own slug data. |
| `window.open`, `postMessage`, `BroadcastChannel` | **None.** |
| Third-party scripts, iframes, analytics | **None.** The only network requests are to the local dev server and its own font files. |
| Reverse tabnabbing | Not applicable: no `target="_blank"` links exist. |

## Untrusted input paths

1. **URL path and query** — `useParams` and `useSearchParams` feed the product/category slug, search
   term, filters and sort. The slug is compared against fixtures and a miss renders the not-found
   state; the search term is passed to a substring filter, never to a sink. The not-found page
   renders `location.pathname` as JSX text — escaped, not interpreted.
2. **Repository data** — fixtures are code in the repo, not remote content. `placeOrder` and the
   order/address readers parse `localStorage` through zod schemas (`orderSchema`, `addressSchema`),
   so a hand-edited storage entry that fails validation throws instead of rendering arbitrary shapes.
3. **Free-text form fields** (name, address, coupon, VPA) — held in react-hook-form state, rendered
   as JSX text, validated with zod. Nothing is written to `innerHTML` and nothing is sent anywhere.

## What is stored in localStorage

| Key | Contents | Risk |
| --- | --- | --- |
| `haat-cart` | product/variant ids and quantities only | None: no prices, no personal data |
| `haat-wishlist` | product ids | None |
| `haat-auth` | a mock `{ name, phone }` session | Demo only; there is no real session or token |
| `haat-demo-db` | demo orders, demo addresses, demo user profile, saved lists | **Demo personal data** (a placeholder name, phone and two Bengaluru addresses). Documented as demo; a dev-only reset link clears it |
| `haat-announce` | `"1"` when the announcement is dismissed | None |

**Confirmed observation, low:** the demo database persists a phone number and address in
`localStorage` with no expiry. For a prototype this is intended and disclosed. A production build
must not store addresses client-side; they belong behind an authenticated API, and the session
belongs in an `HttpOnly` cookie, not `localStorage`. This is recorded as a hand-off note, not a
vulnerability in the demo.

## Client-side browser controls

- No service worker, so no cache-scope or identity-confusion surface.
- No cross-window messaging, so no origin-validation surface.
- No iframes and no `frame-ancestors` need while the app ships as a standalone page. If it is later
  embedded, add `Content-Security-Policy: frame-ancestors 'none'` plus `X-Frame-Options: DENY` at
  the host.
- No CSP is set, because there is no host config in the repo. The app loads only its own bundle and
  two local font files; a production host should add a strict CSP (`default-src 'self'`) and note
  that Vite's dev server needs looser rules than the built output.

## Dependencies

`pnpm audit --prod` reports: **No known vulnerabilities found**. Production dependencies are
clean. Demo-only packages (`vitest`, `playwright-core`, `@testing-library/*`) are dev dependencies
and are not shipped.

## Secrets

No secrets, API keys, tokens or credentials are committed. `payments.ts` is a local stub that never
calls a network. The `brand.ts` contact strings are obviously fake (`+91 90000 00000`,
`help@haat.demo`).

## Hand-off requirements before this becomes a real store

1. Move price, coupon, stock and slot validation to the server; the client checks are a courtesy.
2. Store order idempotency keys server-side and enforce them atomically.
3. Replace the payment stub with a hosted/tokenised provider flow (Cashfree later); never let card
   data touch this client.
4. Make the session an `HttpOnly`, `Secure`, `SameSite=Lax` cookie; do not persist addresses in
   `localStorage`.
5. Add a strict CSP at the host, plus HSTS, `Referrer-Policy` and `Permissions-Policy`.
6. Add rate limiting on OTP, coupon validation and order placement.

## Verdict

No confirmed cross-boundary vulnerability exists in the client as shipped: there is no injection
sink, no untrusted navigation, no messaging surface, and no secret to leak. The only confirmed
observation is the demo's deliberate local persistence of placeholder personal data, which is
documented and cleared by the reset control.
