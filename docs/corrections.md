# Corrections log (learn-taste)

`learn-taste` audits a session for corrections the *user* made. This session ran unattended from a
single approved brief: the user gave the design authority up front and did not intervene, so there
are **no user corrections to record**.

The rules the brief pinned are already written into `DESIGN.md` and are enforced where possible:

| Brief instruction | Where it lives | Enforced by |
| --- | --- | --- |
| Warm paper, bottle green, turmeric, chilli; light only | `DESIGN.md` › Colors, `src/styles/tokens.css` | Tokens; `impeccable detect` contrast check |
| Bricolage display + Figtree body | `DESIGN.md` › Typography | `@font-face` in `styles/index.css` |
| Never below 12 px | `DESIGN.md` › Typography | Fixed across the codebase (a detector run caught the breaches) |
| Flat colour, no gradients except placeholders/shimmer | `DESIGN.md` › Elevation | Detector + review |
| No eyebrow labels, no tracked all-caps | `DESIGN.md` › Typography | hallmark `sloplint` |
| Sticker, receipt, price tag, weight stepper, tonal placeholders | `DESIGN.md` › Components | Implemented as signature components |
| One accent per view; turmeric carries ink text | `DESIGN.md` › Named Rules | Contrast script |
| No urgency theatre, no invented reviews | `DESIGN.md` › Do's and Don'ts | Demo labels on ratings and reviews |
| Motion: quiet, fast, reduced-motion aware | `DESIGN.md` › Components, `src/motion/` | `scripts/a11y-motion.mjs` |
| Data layer swappable for a real backend | `src/data/README.md` | ESLint boundary rule |

If the owner later reviews the built site and asks for changes, those corrections belong here and in
`DESIGN.md`, in the format the skill specifies: the rule, the reason, and a dated comment quoting the
correction.
