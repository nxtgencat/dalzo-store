---
name: Haat
description: A premium market stall for the weekly grocery shop
colors:
  paper: "#FBF7EE"
  paper-2: "#F3EBDA"
  paper-3: "#E9DEC8"
  ink: "#14201A"
  ink-2: "#3A4A41"
  ink-3: "#5E6A61"
  leaf-950: "#0B1A12"
  leaf-900: "#10261B"
  leaf-700: "#1E4A33"
  leaf-500: "#2F7A4F"
  leaf-200: "#BFD9C2"
  leaf-100: "#DDEBD9"
  turmeric-500: "#F2B01E"
  turmeric-200: "#FBE3A3"
  chilli-600: "#BF3A22"
  chilli-100: "#F7D9D1"
  beet-600: "#7A1F3D"
  tint-veg: "#DDEBD9"
  tint-fruit: "#FCE3B0"
  tint-dairy: "#E8EEF2"
  tint-bakery: "#F2DDC4"
  tint-pantry: "#EADBC5"
  tint-spice: "#F4C9A6"
  tint-frozen: "#DDEBF0"
  tint-meat: "#F3D8D5"
  tint-baby: "#E9DFF0"
  tint-organic: "#E5EAD2"
  image-outline: "oklch(0 0 0 / 0.1)"
  white-rule: "rgb(255 255 255 / 0.18)"
typography:
  display:
    fontFamily: "Bricolage Grotesque Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 1.55rem + 4.4vw, 5.1rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bricolage Grotesque Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 1.5rem + 2.9vw, 3.5rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Bricolage Grotesque Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 1.4rem + 1.4vw, 2.5rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.025em"
  section:
    fontFamily: "Bricolage Grotesque Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 1.1rem + 0.55vw, 1.5rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  card-title:
    fontFamily: "Bricolage Grotesque Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  subheading:
    fontFamily: "Bricolage Grotesque Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Figtree Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1rem, 0.95rem + 0.25vw, 1.125rem)"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  numeral-lg:
    fontFamily: "Bricolage Grotesque Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "64px"
    fontWeight: 800
    lineHeight: 0.85
    letterSpacing: "-0.05em"
  numeral-xl:
    fontFamily: "Bricolage Grotesque Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "88px"
    fontWeight: 800
    lineHeight: 0.85
    letterSpacing: "-0.05em"
  numeral-sm:
    fontFamily: "Bricolage Grotesque Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "48px"
    fontWeight: 800
    lineHeight: 0.85
    letterSpacing: "-0.05em"
  body:
    fontFamily: "Figtree Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  body-sm:
    fontFamily: "Figtree Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  card:
    fontFamily: "Figtree Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0em"
  label:
    fontFamily: "Figtree Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0em"
  micro:
    fontFamily: "Figtree Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0em"
rounded:
  card: "20px"
  inner: "12px"
  ctl: "12px"
  control-sm: "10px"
  control-xs: "8px"
  badge: "6px"
  tag: "5px"
  panel: "4px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  section: "64px"
  section-lg: "112px"
components:
  button-primary:
    backgroundColor: "{colors.leaf-700}"
    textColor: "#FFFFFF"
    rounded: "{rounded.ctl}"
    padding: "0 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.leaf-900}"
  button-secondary:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.ctl}"
    height: "44px"
  input:
    backgroundColor: "#FFFFFF"
    textColor: "{colors.ink}"
    rounded: "{rounded.ctl}"
    height: "44px"
  card-product:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "10px"
---

# Design System: Haat

## Overview

**Creative North Star: "The Market Stall Receipt"**

Haat should feel like the paper side of a good neighbourhood market: a printed price tag
with the per-kilo rate, a receipt with a perforated edge, a crate stamped "fresh today".
The interface is calm and confident, never loud. Big Bricolage headlines do the shouting in
one or two places; everything else is Figtree at a readable size on warm paper.

The palette is a light stall in daylight: cream paper, deep bottle green for structure and
primary action, turmeric for one warm fill and chilli for discount stickers and errors.
Colour is flat. There are no gradients except the tonal placeholder panels and the skeleton
shimmer, both of which stand in for photography.

Density is that of a working shop: a grocery listing has to show many things at once, so
product grids are tight (2 to 5 columns) while editorial sections breathe. The home page is
the only place with staged entrance motion; every other screen behaves like an app.

**Key Characteristics:**
- Warm paper surfaces, deep green structure, one accent per view.
- Display type is Bricolage at 700–800 with tight tracking; body is Figtree.
- Flat colour blocks; layered transparent shadows for elevation; a 1 px outline on images.
- Tactile details: rotated stickers, perforated receipts, tabular numerals on every price.
- Light theme only; mobile-first.

## Colors

A three-family palette: paper (surface), leaf (structure and action), and two spice accents
used sparingly.

### Primary
- **Bottle Green** (#1E4A33): primary buttons, active states, delivery and savings text.
  Rated 10.08:1 with white, 9.43:1 on paper.
- **Deep Leaf** (#10261B): footer, announcement bar, dark offer banner.
- **Leaf Light** (#DDEBD9 / #BFD9C2): selected rows, confirmation surfaces, badges.

### Secondary
- **Turmeric** (#F2B01E): the one warm fill — hero sticker accents, offer banner, rating
  stars, free-delivery progress. Always carries ink text (8.79:1), never white.
- **Chilli** (#BF3A22): discount stickers, errors, removal. White text at 5.46:1.

### Neutral
- **Paper** (#FBF7EE): the page. **Paper 2** (#F3EBDA): receipts, quiet panels.
  **Paper 3** (#E9DEC8): progress tracks, pressed states.
- **Ink** (#14201A): body and headings (15.7:1). **Ink 2** (#3A4A41): secondary copy.
  **Ink 3** (#5E6A61): muted meta at 5.29:1 on paper — the floor, never lighter.
- **Category tints** (veg, fruit, dairy, bakery, pantry, spice, frozen, meat, baby,
  organic): placeholder image grounds only, never text backgrounds.

### Named Rules
**The One Accent Rule.** One accent family carries a view. Turmeric fills the offer banner,
chilli marks the discount; they do not compete in the same block.

**The Contrast Floor Rule.** Ink 3 (#5E6A61) is the lightest text on paper. Anything lighter
fails 4.5:1 and is not text.

## Typography

**Display Font:** Bricolage Grotesque Variable (fallback ui-sans-serif, system-ui)
**Body Font:** Figtree Variable (fallback ui-sans-serif, system-ui)

**Character:** Bricolage gives the stall its hand-lettered confidence — slightly irregular,
wide, warm — while Figtree keeps long product names and dense metadata calm and legible.
The pairing is a sign-painter and a shopkeeper.

### Hierarchy
- **Display** (800, clamp 40–82 px, 0.95): home hero only.
- **Headline** (800, clamp 36–56 px, 0.98): page titles.
- **Title** (700, clamp 28–40 px, 1.02): section headings.
- **Subtitle** (700, clamp 20–24 px, 1.1): card headings, accordion titles.
- **Body** (400/500, 16 px, 1.55): copy; paragraphs capped around 65ch.
- **Small** (400/500, 14 px): secondary UI text.
- **Micro** (500/600, 12 px, no tracking): labels, metadata. 12 px is the floor.

All prices, quantities, weights and counts use `font-variant-numeric: tabular-nums`.
No eyebrow labels, no tracked all-caps decoration, no italic word inside a roman heading.

### Named Rules
**The Price Tag Rule.** A product's price never appears without its context: MRP struck
through when discounted, the per-unit rate beneath, both tabular.

## Layout

Container max 1360 px, gutters 16 / 24 / 32 px. An 8 px spacing grid. Section spacing 64 px
on mobile, up to 112 px on desktop. Product grids: 2 columns base, 3 at md, 4 at lg, 5 at xl.
Rails scroll horizontally with snap; desktop gets arrow buttons. Mobile shell is a top bar,
a search field, and a five-tab bottom bar with safe-area padding; checkout hides the tabs.
Breakpoints are Tailwind defaults; test at 360, 390, 768, 1024, 1280, 1440, 1920.

### Named Rules
**The One Focal Point Rule.** On home and product pages the dominant element has at least
twice the visual area of the next; one column is visually primary, never two equal halves.

## Elevation & Depth

Flat surfaces with layered transparent shadows. Depth responds to state, not decoration:
cards sit on `shadow-card`, lift to `shadow-card-hover` on hover, and only overlays and
drawers use the deep `shadow-pop`. Borders are for structure (dividers, selected, focus),
not for faking elevation. Images and placeholders carry a 1 px pure-black outline at 10%
opacity.

### Shadow Vocabulary
- **Card** (`0 0 0 1px rgb(20 32 26 / 0.06), 0 1px 2px rgb(20 32 26 / 0.06), 0 8px 18px -8px rgb(20 32 26 / 0.10)`): product cards, panels.
- **Card hover** (`... 0 16px 30px -10px rgb(20 32 26 / 0.18)`): hover/lift only.
- **Pop** (`... 0 24px 48px -16px rgb(20 32 26 / 0.28)`): dialogs, sheets, drawers.
- **Sticker** (`2px 2px 0 0 #14201A`): hard offset under rotated sticker badges only.

### Named Rules
**The Flat-At-Rest Rule.** Nothing floats without a state change or an overlay role.

## Shapes

Rounded and tactile. Cards are 20 px; anything nested inside an 8 px pad becomes 12 px, so
corners stay concentric. Controls use 12 px, pills 999 px. Discount stickers are 4–6 px with
a −5° rotation and a hard offset shadow. Receipts are square-topped with a perforated bottom
edge drawn by a CSS mask. Images are 12 px inside cards.

## Components

### Buttons
- **Shape:** 44 px tall, 12 px radius, full 999 px for icon buttons.
- **Primary:** leaf-700 fill, white text, subtle 1 px shadow; hover to leaf-900.
- **Secondary:** paper-2 fill with an inset 1 px line; outline is transparent with a 1 px
  ink line. Ghost has no fill until hover.
- **Press:** scale 0.96 on a 120 ms ease-out; focus-visible is a 2 px leaf-700 ring with a
  2 px paper offset.
- **Icon buttons:** colour swap, never a second asset; contextual icon swaps animate
  opacity, scale and blur with a 0.3 s spring, bounce 0.

### Chips
- **Style:** 32–36 px pills. Active = ink fill with paper text; idle = paper with an inset
  1 px line.
- **Filters:** removable chips are ink pills with an ×; layout animates with `layout`.

### Cards / Containers
- **Corner Style:** 20 px outer, 12 px inner.
- **Background:** paper on paper; paper-2 for quiet panels; leaf-900 for dark blocks.
- **Internal Padding:** 10 px for product cards, 16 px for content cards.

### Inputs / Fields
- **Style:** white fill, inset 1 px ink line, 12 px radius, 44 px tall, 16 px text (prevents
  iOS zoom).
- **Focus:** inset 1.5 px leaf-700 plus a 3 px 12% leaf halo.
- **Error:** inset 1.5 px chilli, with a `role="alert"` message tied by `aria-describedby`.

### Navigation
- **Desktop:** announcement bar, header with location, wide search, account, wishlist and a
  basket showing the running total; a category row with a mega-menu on 120 ms hover intent
  and full keyboard support.
- **Mobile:** logo, search and basket in the top bar; search field beneath; five-tab bottom
  bar with a count badge on Basket.

### Receipt (signature)
The bill summary sits on a paper-2 card with a semicircle mask along the bottom edge, dashed
dividers, right-aligned tabular figures, and a green "You saved ₹x" line. It appears in cart,
checkout and order pages with identical anatomy.

### Sticker (signature)
Discount and freshness badges are flat turmeric or chilli shapes rotated −5°, with a hard
1 px ink offset shadow. They stamp once (scale 1.15 → 1) on entry and never loop.

## Do's and Don'ts

### Do:
- **Do** put the MRP, sale price and per-unit rate on every price tag, all tabular.
- **Do** use paper, ink and one accent per view; let structure come from type and spacing.
- **Do** keep radii concentric: outer = inner + padding.
- **Do** label every demo business claim; the brand file is the single source of truth.
- **Do** hold text at 12 px minimum and body at 14–16 px.

### Don't:
- **Don't** use gradients outside the tonal image placeholders and the skeleton shimmer.
- **Don't** use white text on turmeric; turmeric always carries ink.
- **Don't** add urgency theatre: no countdowns, fake viewing counts or invented scarcity.
- **Don't** put an eyebrow above headings or tracked all-caps labels anywhere.
- **Don't** animate product grids on scroll, or use `transition: all`.
- **Don't** invent reviews, metrics or claims; demo ratings are labelled.
