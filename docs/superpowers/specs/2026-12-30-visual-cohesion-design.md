# Visual cohesion pass: continuous background + bigger buttons

## Intent & why

Josie's direct feedback: "it looks too choppy," "I don't see any cohesiveness," and (separately,
now fixed) buttons that didn't work. The site's recent reorganization (PR #19, merged) made the
"choppy" problem more visible, not less: the homepage is now 6 distinct, individually color-banded
sections (`bg-gradient-to-b from-[...] to-[...]` with a `border-t`/`border-y` between each), and
the same per-section-background pattern repeats across most other pages. A side-by-side look at
PBS Kids and Starfall (both well-regarded kids' sites) shows the opposite: one continuous
background scene/wash runs behind all content, with no hard color seams between sections, and
buttons are large and obviously tappable. This project closes that specific gap.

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
- Pages are plain React components rendering stacked `<section>` elements; no shared "Page"
  wrapper component exists today — each page owns its own section markup.
- Must not touch `packages/canon` or anything already in flight on `claude/nice-knuth-xvq2rr`
  (PR #18, KDP trim-size work) or `fix/site-button-audit` (PR #20, cart drawer + voice fix).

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

### Continuous background

Each page component that currently stacks differently-colored `<section>`s will instead:

- Wrap its sections in one outer container with a single long `bg-gradient-to-b` (or, where a page
  is one visual "mood" throughout, a single flat `bg-[var(--bennie-...)]`) spanning the whole
  page's height, built from that page's own existing color stops in sequence (e.g. HomeHub's
  current sunshine → white → pale-blue → white → sunshine stops become one continuous gradient
  with those same colors as stops, instead of 4 separately-restarting gradients).
- Remove each inner `<section>`'s own `bg-*`, `border-t`, and `border-y` classes (keep `py-*`
  spacing, keep all content, cards, and existing per-card `bg-white` styling untouched — only the
  section-level flat-color backgrounds and divider borders go).
- Decorative blurred color blobs (e.g. the existing `bg-[#bde5ff]/35 blur-3xl` circle in HomeHub's
  hero) stay — they already work in the "ambient scene" direction and reinforce cohesion.

Pages to update (all currently have the stacked-section pattern): `HomeHub.tsx`,
`BookshopAndAuthor.tsx`, `KidsPlayground.tsx`, `LittlePawsClub.tsx`, `WorldBible.tsx`,
`PrintablesStudio.tsx`, `AboutCreator.tsx`, `StoryReader.tsx`. (`WorldAtlas.tsx`, `PhonicsGames.tsx`,
`SingWithBennie.tsx` don't use this pattern today — left alone unless the builder finds the same
issue there.)

### Bigger buttons

Primary action buttons/pills (the `rounded-full ... px-* py-* text-sm/text-xs font-extrabold`
pattern used everywhere) move from their current ~`py-2`–`py-3.5`/`text-xs`–`text-sm` sizing to a
single larger baseline: `py-3.5` minimum, `text-sm` minimum, comfortably clearing a ~48px tap
height in practice (full 75×75px per NN/g's guidance isn't realistic for inline pill buttons
without a layout overhaul — this is the practical compromise: noticeably bigger and easier to hit
without breaking any existing layouts). Secondary/icon-only buttons (nav items, sub-nav pills) are
left as-is — this targets the *primary* CTAs users described as "not working."

### What's left to the builder

- The exact gradient color stops per page (reuse that page's existing stops; builder's call where
  a page has more than 2–3 distinct section colors today).
- Whether a shared helper (e.g. a `PageBackground` wrapper component) is worth extracting vs. each
  page keeping its own inline gradient — builder's call; given only 8 files, inline is fine unless
  it gets repetitive.
- Exact button padding/size bump per component — follow the baseline above, adjust by eye against
  a real screenshot.
