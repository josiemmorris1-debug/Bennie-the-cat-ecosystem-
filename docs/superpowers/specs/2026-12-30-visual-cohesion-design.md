# Visual cohesion pass: continuous background + bigger buttons

## Intent & why

Josie's direct feedback: "it looks too choppy," "I don't see any cohesiveness," and (separately,
now fixed) buttons that didn't work. The site's recent reorganization (PR #19, merged) made the
"choppy" problem more visible on the homepage specifically: it's now 6 distinct, individually
color-banded sections (`bg-gradient-to-b from-[...] to-[...]` with a `border-t`/`border-y` between
each). A builder-check against the actual repo found that the other 7 target pages below don't
have that same banded-section pattern — they're card-stacks sitting on the plain body background,
with no hard seams of their own. Decided (Josie, after seeing this): extend the continuous-scene
treatment to every page anyway, not just Home, matching PBS Kids and Starfall's "one continuous
background runs behind all content" look everywhere, not only where there was an obvious seam to
fix. This project closes that gap, site-wide.

Commissioned illustrated background art was considered (see Approaches) but is blocked today —
Gemini's free tier has a hard zero quota for image generation, and switching to OpenAI needs a
billing-enabled account Josie doesn't have yet. Josie decided: ship the cohesion fix now with
existing assets; revisit custom art later if/when a working image-generation key exists.

## Goals

- Remove the hard color-block seams between sections on every page that has them, replacing
  per-section flat/gradient backgrounds + dividing borders with one continuous background treatment
  per page.
- Enlarge the primary tappable buttons/pills site-wide toward research-backed "obviously tappable"
  sizing for a kids' app (bigger padding/min-height, not necessarily bigger text everywhere).
- Do this with the color palette and illustrations the site already has — no new assets, no new
  dependencies.

## Non-goals

- No new illustrated artwork (deferred; revisit once an image-gen key with real quota exists).
- No content, copy, navigation, or feature changes. Same sections, same order, same text.
- No redesign of the nav bar itself (already reorganized in PR #19) or of game mechanics
  (memory match, coloring pad, etc.) — those already work.

## Anti-goals

- Don't make any page feel slower or heavier (no added images, keep it CSS-only).
- Don't lose the existing warm/handmade "storybook" character of the palette.

## Constraints

- Tailwind v4, CSS-first config (`apps/web/src/index.css`, `@import "tailwindcss"` + `--bennie-*`
  custom properties). No `tailwind.config.*` file to edit.
- Pages are plain React components; most render as a `space-y-*` stack of self-contained,
  already-bordered/rounded cards with no background color of their own on the outer wrapper — they
  currently show the plain body background through. `App.tsx`'s shared `<main>` renders every
  non-home tab inside `mx-auto w-full max-w-6xl px-4 py-8 ...`; only `home` opts out to full-bleed.
- Verified via `gh api`: PR #18 (`claude/nice-knuth-xvq2rr`) only touches `packages/canon`,
  `scripts/render_kdp_pdf.py`, and docs; PR #20 (`fix/site-button-audit`) only touches
  `CartDrawer.tsx` and `speech.ts`. Neither overlaps any file this project touches — no conflict
  risk, no constraint needed here.

## Approaches considered

1. **One continuous background wash, sections go transparent (chosen).** Each page gets one
   background gradient (reusing the same `--bennie-*` stops already in use, just applied once,
   continuously, instead of restarting per section), sections drop their own `bg-*`/`border-t`/
   `border-y` classes. CSS-only, no new assets, bounded per-file diffs.
2. **Fully illustrated scene background.** Closer to PBS Kids' look, but needs new commissioned
   art sized for pages of very different lengths — blocked today (no working image-gen key).
   Deferred, not rejected.
3. **Just soften the existing transitions** (blend each section's color into the next) without
   fully unifying backgrounds. Smaller than (1) but leaves the "stacked blocks" feeling partly in
   place; doesn't fully answer "no cohesiveness." Rejected as insufficient on its own — though (1)
   naturally includes this effect anyway (a single gradient has no hard seams by construction).

Josie picked (1), to ship now, on top of the current `main` (post–PR #19), with no new art.

## Design

### Continuous background — one global wash, not per-page

Since every page's outer container is already transparent over the plain body background, the
simplest and lowest-risk way to get a continuous scene *everywhere* is one change at the root,
not eight separate per-page treatments:

- In `apps/web/src/index.css`, replace the flat `body { background-color: #fffefb; }` with one
  long `linear-gradient` built from the existing `--bennie-*` tokens (sunshine → parchment →
  pale-blue-tinted → parchment, in that order, echoing the stops already used piecemeal today).
  A plain CSS gradient on `body` naturally stretches to whatever height the page's content needs —
  no per-page sizing, no JS, no new assets.
- `HomeHub.tsx` is the one page that currently *fights* this with its own opaque per-section
  backgrounds: remove its 5 sections' `bg-gradient-to-b ...` and `border-t`/`border-y` classes
  (keep `py-*` spacing and all content/cards) so the new global wash shows through continuously
  there too, instead of being covered by its own flat bands. Keep the existing decorative blurred
  color blobs (e.g. `bg-[#bde5ff]/35 blur-3xl`) — they reinforce the scene rather than fight it.
- The other 7 pages (`BookshopAndAuthor.tsx`, `KidsPlayground.tsx`, `LittlePawsClub.tsx`,
  `WorldBible.tsx`, `PrintablesStudio.tsx`, `AboutCreator.tsx`, `StoryReader.tsx`) need **no
  structural changes** — their cards already float on a transparent wrapper, so the new global
  background shows through behind them automatically, the same way PBS Kids' cards float on its
  sky scene. Double check each visually after the CSS change; only touch one if its outer wrapper
  turns out to set an opaque background after all.

### Bigger buttons

In scope: buttons that perform a primary action — "Buy Now," "Add to Cart," "Read Now," "Notify
Me," song/activity play buttons, emotion-picker buttons, Volume/tab selectors a user clicks to
switch content. Out of scope: anything with no `onClick` (decorative badges/tags like "24 Pages"
or eyebrow labels), and nav/sub-nav pills (already sized reasonably, not what users meant by
"buttons don't work").

In-scope buttons move from their current ~`py-2`–`py-3.5`/`text-xs`–`text-sm` sizing to a single
larger baseline: `py-3.5` minimum, `text-sm` minimum — noticeably bigger and easier to hit, without
restructuring any grid/flex layout they sit in (full 75×75px per NN/g's guidance isn't realistic
for inline pill buttons without a layout overhaul this project isn't doing).

### What's left to the builder

- The exact gradient stops/order for the global `body` background — reuse the palette already in
  `index.css`; keep it subtle enough that white/cream cards still read clearly on top of it.
- Whether any of the 7 "automatic" pages needs a one-line fix if its wrapper turns out not to be
  transparent after all (check visually; fix only if actually needed).
- Exact button padding/size bump per component — follow the baseline above, adjust by eye against
  a real screenshot.
