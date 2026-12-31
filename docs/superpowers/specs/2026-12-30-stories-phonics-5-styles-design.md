# Stories & Phonics — 5 Switchable Styles Design

## Intent

PR #21 (merged to `main`) introduced a site-wide style switcher with 5 styles modeled on
top children's websites — Bluey, PBS KIDS, Pete the Cat, Dr. Seuss, and Storyline Online —
and applied it to the Home page, Navbar, and (partially, for titles/search unification)
`StoryReader.tsx`. This is the first of 6 follow-up projects extending that same switchable
system fully to every other public section of the site, one section at a time. This project
covers **Stories & Phonics** (`StoryReader.tsx`, `PhonicsGames.tsx`): when a family picks a
style, the book-shelf browsing experience and the phonics game should look like that style
too, not just the Home page.

A 6th style, **Classic** (salvaged from an earlier in-flight PR of mine — one continuous
background gradient and bigger buttons, no particular theme), is explicitly **deferred**: it
isn't wired into the style switcher, `App.tsx`'s validation, or Home/Navbar anywhere yet, and
wiring it in is its own separate follow-up project touching those shared files. This project
ships only the 5 named styles for Stories & Phonics.

## Goals

- Every one of the 5 styles gets its own fully distinct book-shelf view and phonics page,
  matching the visual language (palette, motifs, button shapes, type treatment) already
  established for that style on Home.
- The actual book pages — the illustrated 2-page spreads a child reads — look exactly as they
  do today in every style. Only the chrome around them (shelf browsing, toolbar, phonics
  layout) changes. The art is fixed; it isn't being re-illustrated 5 times.
- Switching styles mid-session never loses the reader's place: same book, same page, same
  quiz/game progress.

## Non-goals

- `MasterStudio.tsx` (internal admin tool) and `PurchaseSuccess.tsx` (receipt page) are not
  touched — confirmed out of scope for the whole 6-section initiative.
- Classic is not wired into this project (see Intent) — `StoryReader`/`PhonicsGames` only gain
  branches for the 5 named styles; no `"classic"` case, no change to the `SiteStyle` type.
- The shared `App.tsx`-level chrome above these pages — `SectionSubNav`'s tab-pill strip and
  `PhonicsGames`' `StorybookBanner` — stays exactly as it renders today, the same for every
  style. Only `StoryReader.tsx`'s and `PhonicsGames.tsx`'s own markup changes.
- No new illustrated art, no new books, no changes to reading mechanics, sight-word data, or
  quiz content.
- No changes to `StoryReader`'s or `PhonicsGames`' underlying state/logic beyond adding a
  `siteStyle` prop to branch their JSX — the public-title scheme, search behavior, and
  book-shelf/reader toggle PR #21 just built all stay exactly as they are.

## Anti-goals

- A style that's harder for a child to actually use than today's layout — bigger/bolder is
  fine, confusing or slower to navigate is not.
- Inconsistent branding within one style: if Home's Bluey style uses `#2f96eb`/`#22354d` and
  floating white cards, Stories' Bluey style must reuse that exact palette and motif, not
  invent a different "blue."

## Constraints

- `StoryReader`'s existing props (`initialStoryId`, `requestKey`, `onShowOnAtlas`) and state
  (`selectedBookNum`, `isBookOpen`, `currentPageNum`, `viewMode`, `showQuiz`, sight-word and
  read-aloud logic) are unchanged. Add one new prop, `siteStyle: SiteStyle`, and branch
  rendering with the same `if (siteStyle === "x") { return (...) }` pattern `HomeHub.tsx`
  already uses — never duplicate the state/data logic per branch.
- `PhonicsGames.tsx` takes the same new `siteStyle` prop and branches its JSX only; its word-
  building/challenge state and sight-word data are untouched.
- `App.tsx` passes `siteStyle` down to `StoryReader` and `PhonicsGames` the same way it
  already does for `HomeHub` and `Navbar`.
- Reuse each style's established palette/motif from `HomeHub.tsx` exactly (see table below) —
  don't invent new colors or component conventions for a style that already has one.
- This branches off current `origin/main` (post PR #21), not off my old `feature/visual-
  cohesion` branch, which is now stale against `StoryReader.tsx`'s current structure.

## Established per-style language (from `HomeHub.tsx`, reused here)

| Style | Palette / motif |
|---|---|
| Bluey | `#2f96eb` / `#22354d`; full-bleed photo banners, floating white `-rotate-1` cards, horizontal pill/card rows, circular avatar portraits |
| PBS KIDS | `#142582` royal blue; giant circular buttons with thick `#f26a2e` rings, flat saturated carousel tiles (`#00a651`, `#7c4dff`) |
| Pete the Cat | `#ffe100` solid yellow blocks; crisp white body; bold uppercase centered headers; simple `rounded-md` buttons |
| Dr. Seuss | cyan gradient (`#24c6f5`→`#1ab5e8`) full-bleed banners; bold uppercase display type; 3-column `rounded-3xl` bento tiles with image + gradient-overlay captions |
| Storyline Online | pure white body; compact dark (`#182230`) featured-banner + search bar; horizontal scrollable rows with left/right arrow buttons; teal (`#1a9ba8`) accent |

Classic is deferred (see Intent) and has no row here — it isn't reachable via the style
switcher yet, so there is nothing to match it against.

## Per-style design: Book Shelf (250-book browse view)

1. **Bluey** — full-bleed banner (reuse an existing Whiskerly Woods scene image), floating
   white "Browse Books" card over it, featured books and volume filters as a horizontal
   card row with blue accents.
2. **PBS KIDS** — royal-blue header with a giant circular "ALL BOOKS" button, colorful
   horizontal scrolling carousel of covers in flat saturated tile colors, volume filters as a
   bright pill row.
3. **Pete the Cat** — solid yellow header block featuring the current/next book large and
   centered, "DISCOVER STORIES" all-caps section below with a plain grid of covers.
4. **Dr. Seuss** — cyan-gradient banner, 3-column bento tiles for volumes/categories, bold
   `rounded-3xl` covers with gradient-overlay captions.
5. **Storyline Online** — the existing dark compact banner + search bar (already closest to
   this style's real look), horizontal scrollable rows per volume with arrow-scroll buttons,
   teal accent.

## Per-style design: Open-Book Reader chrome

The 2-page spread itself (illustrated art, sight-word highlighting, page content) is
identical in every style. Only the toolbar/controls around it change — this covers every
interactive element in the real toolbar, not just page-turn/read-aloud/stop: the
spread/single-page view-mode toggle, the "View on Atlas" button, and the 24-page jump strip
with its color legend all restyle to match, using each style's established button shapes and
accent color from the table above:

- **Bluey** — rounded white card frame around the spread; blue pill buttons throughout.
- **PBS KIDS** — royal-blue toolbar bar above the spread; giant circular icon buttons for the
  primary actions (play/stop/next), smaller matching pills for the rest.
- **Pete the Cat** — solid-yellow toolbar strip; bold `rounded-md` buttons.
- **Dr. Seuss** — cyan-gradient toolbar strip; `rounded-full` buttons with bold drop-shadow
  text.
- **Storyline Online** — minimal dark toolbar bar matching the shelf's banner; small flat
  buttons, teal accent.

## Per-style design: Phonics page

Each style reuses that same style's header/banner treatment and button language from its
Book Shelf design above, applied to the word-building challenge card and the sight-word
sound wall grid. No style gets a structurally different phonics *game* — only its frame.

## Review Focus

1. A child mid-book who switches styles must not lose their page or bounce back to the
   shelf — `isBookOpen`/`selectedBookNum`/`currentPageNum` state must survive a style switch
   untouched.
2. PR #21's emotion-themed public book titles (`getPublicBookTitle`) must render correctly in
   all 5 styles, not just whichever one gets built/tested first.
3. The word-building game's in-progress state (tiles placed, current challenge index) must
   not reset when switching styles mid-game.
4. The unified cross-shelf search box (PR #21's `shelfSearch`) must behave identically in all
   5 styles, even where its visual placement differs (e.g., Storyline Online's dark banner
   vs. PBS KIDS' carousel header).
5. The neutral shared chrome (`SectionSubNav`'s tab strip, `PhonicsGames`' `StorybookBanner`)
   shouldn't read as visually broken or jarring next to a bold style like PBS KIDS or Dr.
   Seuss — "neutral" should mean "deliberately plain," not "looks like a bug."

## What's left to the builder

- Exact Tailwind classes/spacing for each style's shelf and reader chrome — match Home's
  established look for that style as closely as practical, verified by side-by-side
  screenshot comparison with the corresponding Home style.
- Whether `PhonicsGames` gets its own hero banner per style, or inherits a shared banner
  component — the plan should decide once it has a BookShelf implementation to reference.
- Precise microcopy per style (e.g., "ALL BOOKS" vs. "Browse Books") — follow each style's
  established voice from Home.
