# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Vite + React 19 + TypeScript strict, Tailwind v4, TanStack Query, Zustand, React Router, Radix + Vaul, Motion, Vitest. Demo data behind async repositories; no backend.

## Users

Busy Indian households ordering weekly staples plus fresh produce. They scan fast, reorder often, and care about price per unit, freshness and delivery slot. Most traffic is phones.

## Product Purpose

A premium online grocery storefront for a working brand name, Haat. Success means a first-time visitor can browse, judge freshness and price, fill a basket, apply an offer, check pincode serviceability, pick a slot, pay (demo) and see the order in their account without confusion.

## Positioning

A calm, tactile market stall rather than a tech startup: cream paper, deep bottle green, big confident type, price-tag and receipt details. The demo behaves like a real shop — real serviceability checks, real slot availability, real coupon errors — so the owner can drop in photos and a backend.

## Operating Context

India: ₹ with en-IN formatting, prices inclusive of taxes, 6-digit pincodes, UPI/COD, phone-first login. Demo data only; every business claim is labelled DEMO in `src/data/brand.ts`.

## Capabilities and Constraints

All pages in the brief, demo data (12 categories, ~70 products, variants, recipes, bundles, coupons, pincodes, slots), cart persisted locally, checkout with OTP demo code, idempotent order placement, account area, wishlist and saved lists. Payment is a stub; Cashfree comes later. No real images: designed placeholders with real-photo slots.

## Brand Commitments

Name Haat; tagline, delivery promise, thresholds and legal strings centralised in `src/data/brand.ts`. Light theme only. No gradients outside placeholder tones and skeleton shimmer. No fake urgency, no invented reviews presented as real.

## Evidence on Hand

None. No real product photography, testimonials, licence number, or reviews. Future work must not fabricate them; the placeholder system is explicit.

## Product Principles

1. The price tag is the interface: price, unit price and savings are never ambiguous.
2. Reordering is the primary job; keep the path from basket to paid order short.
3. Demo data must be honest about being demo.
4. Calm over busy: one accent per view, quiet motion, no urgency theatre.

## Accessibility & Inclusion

WCAG AA, keyboard-complete flows, 44 px touch targets, reduced-motion support, lang="en-IN".
