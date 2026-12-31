# Stories & Phonics — 5 Switchable Styles Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Give `StoryReader.tsx` (the 250-book shelf + 24-page open-book reader) and `PhonicsGames.tsx`
(the word-builder + sight-word wall) their own fully distinct JSX for each of the 5 `SiteStyle`
values PR #21 already established on Home — Bluey, PBS KIDS, Pete the Cat, Dr. Seuss, Storyline
Online — with zero change to either component's state, data, or reading/game logic.

**Architecture:** `StoryReader.tsx` stays the state owner. It gains a `siteStyle` prop and bundles
every value/handler its JSX needs into one `StoryReaderViewProps` object, then dispatches to one
of 5 new sibling components under `apps/web/src/components/story-styles/` — one per style, each
rendering both the shelf and the open-book reader for that style (mirroring `HomeHub.tsx`'s own
`if (siteStyle === "x") { return (...) }` chain, ending in an unconditional fallback for the last
style). `PhonicsGames.tsx` stays a single file and gains the same prop plus 5 inline branches,
following `HomeHub.tsx`'s convention directly, since its total size after all 5 branches stays
small. The illustrated page art (`renderBookPageCard`) and the phonics game's challenge/tile logic
are never duplicated — every style calls the same functions, only the chrome around them differs.

**Tech Stack:** React + TypeScript + Vite + Tailwind v4 (`apps/web`), pnpm monorepo.
**No unit/component test framework exists in `apps/web`.** Per this repo's own precedent (the
2026-12-30 visual-cohesion plan, which restyled JSX with no logic changes the same way), each
task's proof is: `pnpm --filter @bennie/web typecheck` at 0 errors, plus Playwright (pre-installed
in this environment) driving the real dev server and asserting the specific elements/text/colors
a step names. This is the project's real TDD substitute for pure-markup work — asserting a div
has a certain Tailwind class would prove nothing; asserting the expected visible content renders,
and the existing book/game logic still works untouched, is the actual spec here.

**Spec:** `docs/superpowers/specs/2026-12-30-stories-phonics-5-styles-design.md`

## Global Constraints

- Branch off current `origin/main` (already done: branch `feature/stories-phonics-5-styles`,
  created from `origin/main` post-PR #21). Never branch off the old, stale
  `feature/visual-cohesion` branch.
- Classic is out of scope entirely (deferred to its own later project) — never add a `"classic"`
  case or touch the `SiteStyle` type, `StyleSwitcherBar.tsx`, or `App.tsx`'s `VALID_STYLES`.
- The shared `App.tsx`-level chrome (`SectionSubNav`, `StorybookBanner`) is never touched — it
  stays visually neutral across every style, by design doc decision.
- No new illustrated art, no new books, no change to reading mechanics, sight-word data, quiz
  content, or the phonics challenge/tile-bank data.
- `StoryReader`'s and `PhonicsGames`' existing state, hooks, and handler logic are never changed
  — only new JSX branches and the plumbing to reach them.
- Default `siteStyle` value on both components is `"petethecat"`, matching `HomeHub.tsx`'s own
  default (`apps/web/src/components/HomeHub.tsx:98`).
- Each style's palette/motif must match the table in the design doc exactly (reused from
  `HomeHub.tsx`): Bluey `#2f96eb`/`#22354d`; PBS KIDS `#142582` + `#f26a2e` rings; Pete the Cat
  `#ffe100` + `rounded-md`; Dr. Seuss cyan gradient `#24c6f5`→`#1ab5e8`; Storyline Online dark
  `#182230` + teal `#1a9ba8`.
- Style components for `StoryReader` live under `apps/web/src/components/story-styles/`, one
  file per style, each a named export taking a single `StoryReaderViewProps` argument.

## Review Focus

1. Switching styles mid-book (via the real `StyleSwitcherBar` button, not a page reload) must not
   lose the reader's place or bounce back to the shelf — owned by Task 1 (state lives in the one
   `StoryReader` instance; re-render with a new `siteStyle` prop never remounts it). Verified in
   Task 1's own step, then re-confirmed once two styles exist (Task 3).
2. `getPublicBookTitle`'s emotion-themed public titles must render correctly in every style, not
   just whichever is tested first — each of Tasks 2–6 checks the open book's title and the shelf
   card's title use the public name, never a raw `Book N` string.
3. The word-builder's in-progress state (tiles placed, current challenge) must survive a style
   switch mid-game — owned by Task 1 (no change to `PhonicsGames`' state); re-confirmed in Task 3
   once two phonics branches exist.
4. The unified shelf search box must filter identically in every style even though its visual
   placement differs — each of Tasks 2–6 types a query into that style's search input and checks
   the grid narrows to matching titles.
5. The neutral shared chrome (`SectionSubNav`, `StorybookBanner`) must not look broken next to a
   bold style — each of Tasks 2–6's full-page screenshot includes that chrome and checks it still
   renders cleanly alongside the new style.

---

### Task 1: Thread `siteStyle` through `StoryReader`, `PhonicsGames`, and `App.tsx`

**Files:**
- Modify: `apps/web/src/components/StoryReader.tsx`
- Modify: `apps/web/src/components/PhonicsGames.tsx`
- Modify: `apps/web/src/App.tsx`

**Interfaces:**
- Consumes: `SiteStyle` type, exported from `apps/web/src/components/StyleSwitcherBar.tsx`
  (already exists); `siteStyle` state already declared in `App.tsx:105`.
- Produces: `siteStyle?: SiteStyle` prop (default `"petethecat"`) on both `StoryReader` and
  `PhonicsGames`. The exported `StoryReaderViewProps` interface in `StoryReader.tsx`, with this
  exact shape (import `Dispatch`, `SetStateAction` from `"react"`; add `type BookPlanEntry` and
  `type WorldLocation` to the existing `@bennie/canon` import):

```ts
export interface StoryReaderViewProps {
  isBookOpen: boolean;

  shelfSearch: string;
  setShelfSearch: Dispatch<SetStateAction<string>>;
  shelfFilter: "featured" | number;
  setShelfFilter: Dispatch<SetStateAction<"featured" | number>>;
  shelfBooks: BookPlanEntry[];
  selectedBookNum: number;
  handleSelectBook: (bookNumber: number) => void;

  pkg: AutonomousBookPackage;
  primaryLoc: WorldLocation | undefined;
  handleBackToShelf: () => void;
  viewMode: "spread" | "single";
  setViewMode: Dispatch<SetStateAction<"spread" | "single">>;
  isSpeaking: boolean;
  handleReadVisiblePages: () => void;
  handleStop: () => void;
  onShowOnAtlas: (storyId?: string) => void;
  atlasStoryId: string | undefined;
  showQuiz: boolean;
  setShowQuiz: Dispatch<SetStateAction<boolean>>;
  visiblePages: AutonomousBookPage[];
  visiblePageNumbers: number[];
  renderBookPageCard: (page: AutonomousBookPage, side: "solo" | "left" | "right") => JSX.Element;
  quizQuestions: ReturnType<typeof buildQuizForPackage>;
  quizAnswers: Record<number, number>;
  setQuizAnswers: Dispatch<SetStateAction<Record<number, number>>>;
  currentPageNum: number;
  setCurrentPageNum: Dispatch<SetStateAction<number>>;
  goPrev: () => void;
  goNext: () => void;
  activeWord: SightWord | null;
  handleWordClick: (sw: SightWord) => void;
  sightWords: SightWord[];
}
```

  `getBookCoverArt` (currently unexported, `StoryReader.tsx:330`) becomes `export function
  getBookCoverArt(...)` — style components need to call it directly for shelf cover art.
  `getPublicBookTitle` is already exported; style components import both from `"../StoryReader"`.

- [ ] **Step 1: Add the `siteStyle` prop to `StoryReader`**

  In `StoryReader.tsx`: add `import type { SiteStyle } from "./StyleSwitcherBar";`, add
  `siteStyle?: SiteStyle;` to `StoryReaderProps`, and `siteStyle = "petethecat"` to the
  destructured function parameters. Add `export` to `getBookCoverArt`. Add the
  `StoryReaderViewProps` interface above, placed directly after `StoryReaderProps`. Do not
  construct or use it yet — no behavior changes in this step.

- [ ] **Step 2: Add the `siteStyle` prop to `PhonicsGames`**

  In `PhonicsGames.tsx`: add `import type { SiteStyle } from "./StyleSwitcherBar";`, add an
  `interface PhonicsGamesProps { siteStyle?: SiteStyle; }`, and change the function signature to
  `export function PhonicsGames({ siteStyle = "petethecat" }: PhonicsGamesProps = {})`. No branches
  yet.

- [ ] **Step 3: Wire `siteStyle` from `App.tsx`**

  In `App.tsx`, add `siteStyle={siteStyle}` to the existing `<StoryReader ...>` call
  (`App.tsx:230`) and to `<PhonicsGames />` (`App.tsx:248`, becomes `<PhonicsGames
  siteStyle={siteStyle} />`).

- [ ] **Step 4: Typecheck**

  Run: `pnpm --filter @bennie/web typecheck`
  Expected: exit 0, no errors (the new prop and interface are unused but `noUnusedParameters`/
  `noUnusedLocals` are both off in `tsconfig.base.json`, so this does not fail).

- [ ] **Step 5: Verify no visual change**

  Start the dev server (`pnpm --filter @bennie/web dev`). With Playwright, open the Stories tab
  at the default style and take a screenshot at 1440×900. Open a book, turn to page 5, and
  screenshot again.
  Expected: both screenshots are pixel-identical in layout to the component's current behavior
  before this task (same shelf grid, same toolbar, same page 5 content) — this task only adds
  plumbing, nothing user-visible changed yet.

- [ ] **Step 6: Commit**

```bash
git add apps/web/src/components/StoryReader.tsx apps/web/src/components/PhonicsGames.tsx apps/web/src/App.tsx
git commit -m "Thread siteStyle prop through StoryReader and PhonicsGames"
```

---

### Task 2: Bluey style

**Files:**
- Create: `apps/web/src/components/story-styles/BlueyStoryReader.tsx`
- Modify: `apps/web/src/components/StoryReader.tsx`
- Modify: `apps/web/src/components/PhonicsGames.tsx`

**Interfaces:**
- Consumes: `StoryReaderViewProps` (Task 1, `StoryReader.tsx`); `getBookCoverArt` and
  `getPublicBookTitle`, exported from `StoryReader.tsx` (Task 1); `BOOK_VOLUMES` from
  `@bennie/canon`, for the volume-filter pills.
- Produces: `BlueyStoryReader(props: StoryReaderViewProps)` — a named export other tasks never
  call directly (each style is independent; nothing after Task 2 consumes this file). The
  `viewProps` local variable built in this task, directly above the dispatch chain in
  `StoryReader.tsx` — Tasks 3–6 reuse it unchanged; none of them rebuild or alter it.

- [ ] **Step 1: Create `BlueyStoryReader.tsx`**

  `export function BlueyStoryReader(props: StoryReaderViewProps)`. Render `!props.isBookOpen ?
  <shelf> : <reader>` (same split as `StoryReader.tsx`'s current return). Shelf: full-bleed
  banner reusing an existing Whiskerly Woods art asset, a floating white `-rotate-1` "Browse
  Books" card over it, the search input, `BOOK_VOLUMES` + "Featured Books" as a horizontal pill
  row in `#2f96eb`, and the book grid (cover via `getBookCoverArt`, title via
  `getPublicBookTitle`, `onClick` → `props.handleSelectBook`). Reader: rounded white card frame
  around `props.renderBookPageCard(...)` for `props.visiblePages`, blue pill buttons for
  back-to-shelf / view-mode toggle / read-aloud-or-stop / view-on-atlas, the turn-page controls,
  the full 24-page jump strip, the quiz (when `props.showQuiz`), and the sight-word sidebar —
  every one of these reachable only through the props already listed in `StoryReaderViewProps`,
  with no new state.

- [ ] **Step 2: Wire the Bluey branch into `StoryReader.tsx`**

  Immediately before the existing `return (` (currently the function's only return), build:

```tsx
const viewProps: StoryReaderViewProps = {
  isBookOpen, shelfSearch, setShelfSearch, shelfFilter, setShelfFilter, shelfBooks,
  selectedBookNum, handleSelectBook, pkg, primaryLoc, handleBackToShelf, viewMode, setViewMode,
  isSpeaking, handleReadVisiblePages, handleStop, onShowOnAtlas, atlasStoryId, showQuiz,
  setShowQuiz, visiblePages, visiblePageNumbers, renderBookPageCard, quizQuestions, quizAnswers,
  setQuizAnswers, currentPageNum, setCurrentPageNum, goPrev, goNext, activeWord, handleWordClick,
  sightWords,
};

if (siteStyle === "bluey") {
  return <BlueyStoryReader {...viewProps} />;
}
```

  placed before the existing fallback `return (`. Import `BlueyStoryReader` from
  `"./story-styles/BlueyStoryReader"`.

- [ ] **Step 3: Add the Bluey branch to `PhonicsGames.tsx`**

  Before the existing `return (`, add:

```tsx
if (siteStyle === "bluey") {
  return ( /* Bluey-styled header, word-builder card, sight-word wall — see design doc */ );
}
```

  Reusing the same local state/handlers (`challenge`, `loc`, `tileBank`, `status`, `pickedTiles`,
  `handleTilePick`, `resetChallenge`, `nextChallenge`, `stars`, `challengeIdx`, `allSightWords`)
  already defined above in the same function — same palette/motif as Step 1's shelf banner.

- [ ] **Step 4: Typecheck**

  Run: `pnpm --filter @bennie/web typecheck`
  Expected: exit 0, no errors.

- [ ] **Step 5: Verify Bluey renders and behaves correctly**

  With the dev server running, Playwright to `?style=bluey`, Stories tab: screenshot at 1440×900
  and 390×844. Expected: full-bleed banner, floating white card, `#2f96eb` pill row, book grid
  all visible; `SectionSubNav` above it still renders unchanged. Type a query into the search box;
  expected: grid narrows to matching titles (Review Focus #4). Open a book; expected: title shown
  is the public emotion-themed title, not `Book N` (Review Focus #2); toolbar is blue pills.
  Switch to the Phonics tab; expected: Bluey-styled word-builder card and sight-word wall, with
  the unchanged `StorybookBanner` above it looking fine alongside it (Review Focus #5).

- [ ] **Step 6: Commit**

```bash
git add apps/web/src/components/story-styles/BlueyStoryReader.tsx apps/web/src/components/StoryReader.tsx apps/web/src/components/PhonicsGames.tsx
git commit -m "Add Bluey style to Stories & Phonics"
```

---

### Task 3: PBS KIDS style

**Files:**
- Create: `apps/web/src/components/story-styles/PbsKidsStoryReader.tsx`
- Modify: `apps/web/src/components/StoryReader.tsx`
- Modify: `apps/web/src/components/PhonicsGames.tsx`

**Interfaces:**
- Consumes: `StoryReaderViewProps` (Task 1); the `viewProps` object already built in Task 2 (no
  changes needed to it); `getBookCoverArt`/`getPublicBookTitle` (Task 1); `BOOK_VOLUMES`.
- Produces: `PbsKidsStoryReader(props: StoryReaderViewProps)`, independent of every other style.

- [ ] **Step 1: Create `PbsKidsStoryReader.tsx`**

  Same shape as Task 2 Step 1. Shelf: royal-blue (`#142582`) header with a giant circular "ALL
  BOOKS" button (ring `#f26a2e`) that clears search/filter to show the full featured set, a
  horizontal scrolling carousel of covers in flat saturated tile colors, volume filters as a
  bright pill row. Reader: royal-blue toolbar bar above the spread; giant circular icon buttons
  for read-aloud/stop/next; smaller matching pills for view-mode toggle, back-to-shelf, and
  view-on-atlas; same turn-page controls, jump strip, quiz, and sidebar as Task 2.

- [ ] **Step 2: Wire the PBS KIDS branch into `StoryReader.tsx`**

  Add, immediately after the Bluey `if` block from Task 2 and before the fallback return:

```tsx
if (siteStyle === "pbskids") {
  return <PbsKidsStoryReader {...viewProps} />;
}
```

- [ ] **Step 3: Add the PBS KIDS branch to `PhonicsGames.tsx`**

  Add, after the Bluey `if` block from Task 2:

```tsx
if (siteStyle === "pbskids") {
  return ( /* PBS KIDS-styled header, word-builder card, sight-word wall */ );
}
```

- [ ] **Step 4: Typecheck**

  Run: `pnpm --filter @bennie/web typecheck`
  Expected: exit 0, no errors.

- [ ] **Step 5: Verify PBS KIDS, and re-confirm style-switch state survival**

  Playwright to `?style=pbskids`, Stories tab: screenshot at 1440×900 and 390×844. Expected:
  royal-blue header, giant circular button, carousel, grid all visible; search narrows results
  (Review Focus #4); opened book shows public title (Review Focus #2); `SectionSubNav` still
  clean next to it (Review Focus #5). Phonics tab: PBS KIDS-styled card + wall.
  Then, using the real page (not a reload): open a book, turn to page 5, click the
  `StyleSwitcherBar` button to switch from PBS KIDS to Bluey. Expected: still on page 5 of the
  same book, now in Bluey's reader chrome (Review Focus #1). Switch to the Phonics tab, pick a
  tile, then switch styles again. Expected: the picked tile and challenge index are unchanged
  (Review Focus #3).

- [ ] **Step 6: Commit**

```bash
git add apps/web/src/components/story-styles/PbsKidsStoryReader.tsx apps/web/src/components/StoryReader.tsx apps/web/src/components/PhonicsGames.tsx
git commit -m "Add PBS KIDS style to Stories & Phonics"
```

---

### Task 4: Pete the Cat style

**Files:**
- Create: `apps/web/src/components/story-styles/PeteTheCatStoryReader.tsx`
- Modify: `apps/web/src/components/StoryReader.tsx`
- Modify: `apps/web/src/components/PhonicsGames.tsx`

**Interfaces:**
- Consumes: `StoryReaderViewProps` (Task 1); `viewProps` (Task 2); `getBookCoverArt`/
  `getPublicBookTitle` (Task 1); `BOOK_VOLUMES`.
- Produces: `PeteTheCatStoryReader(props: StoryReaderViewProps)`, independent of every other
  style.

- [ ] **Step 1: Create `PeteTheCatStoryReader.tsx`**

  Shelf: solid bright-yellow (`#ffe100`) header block featuring the current/next book large and
  centered, "DISCOVER STORIES" all-caps section below with a plain grid of covers, `rounded-md`
  (not pill) filter/search controls. Reader: solid-yellow toolbar strip; bold `rounded-md`
  buttons for every control (back-to-shelf, view-mode toggle, read-aloud/stop, view-on-atlas);
  same turn-page controls, jump strip, quiz, and sidebar as Task 2.

- [ ] **Step 2: Wire the Pete the Cat branch into `StoryReader.tsx`**

```tsx
if (siteStyle === "petethecat") {
  return <PeteTheCatStoryReader {...viewProps} />;
}
```

  placed after the PBS KIDS block from Task 3.

- [ ] **Step 3: Add the Pete the Cat branch to `PhonicsGames.tsx`**

```tsx
if (siteStyle === "petethecat") {
  return ( /* Pete the Cat-styled header, word-builder card, sight-word wall */ );
}
```

  placed after the PBS KIDS block from Task 3.

- [ ] **Step 4: Typecheck**

  Run: `pnpm --filter @bennie/web typecheck`
  Expected: exit 0, no errors.

- [ ] **Step 5: Verify Pete the Cat**

  Playwright to `?style=petethecat` (also the no-param default — confirm both resolve to this
  style, since `"petethecat"` is the default), Stories tab: screenshot at 1440×900 and 390×844.
  Expected: solid-yellow header, centered featured book, "DISCOVER STORIES" grid; search narrows
  results (Review Focus #4); opened book shows public title (Review Focus #2); `SectionSubNav`
  clean alongside it (Review Focus #5). Phonics tab: Pete the Cat-styled card + wall.

- [ ] **Step 6: Commit**

```bash
git add apps/web/src/components/story-styles/PeteTheCatStoryReader.tsx apps/web/src/components/StoryReader.tsx apps/web/src/components/PhonicsGames.tsx
git commit -m "Add Pete the Cat style to Stories & Phonics"
```

---

### Task 5: Dr. Seuss style

**Files:**
- Create: `apps/web/src/components/story-styles/DrSeussStoryReader.tsx`
- Modify: `apps/web/src/components/StoryReader.tsx`
- Modify: `apps/web/src/components/PhonicsGames.tsx`

**Interfaces:**
- Consumes: `StoryReaderViewProps` (Task 1); `viewProps` (Task 2); `getBookCoverArt`/
  `getPublicBookTitle` (Task 1); `BOOK_VOLUMES`.
- Produces: `DrSeussStoryReader(props: StoryReaderViewProps)`, independent of every other style.

- [ ] **Step 1: Create `DrSeussStoryReader.tsx`**

  Shelf: cyan-gradient (`#24c6f5`→`#1ab5e8`) full-bleed banner with bold uppercase display type,
  a 3-column `rounded-3xl` bento-tile grid for volumes/categories (image + gradient-overlay
  caption), book covers in matching `rounded-3xl` tiles. Reader: cyan-gradient toolbar strip;
  `rounded-full` buttons with bold drop-shadow text for every control; same turn-page controls,
  jump strip, quiz, and sidebar as Task 2.

- [ ] **Step 2: Wire the Dr. Seuss branch into `StoryReader.tsx`**

```tsx
if (siteStyle === "drseuss") {
  return <DrSeussStoryReader {...viewProps} />;
}
```

  placed after the Pete the Cat block from Task 4.

- [ ] **Step 3: Add the Dr. Seuss branch to `PhonicsGames.tsx`**

```tsx
if (siteStyle === "drseuss") {
  return ( /* Dr. Seuss-styled header, word-builder card, sight-word wall */ );
}
```

  placed after the Pete the Cat block from Task 4.

- [ ] **Step 4: Typecheck**

  Run: `pnpm --filter @bennie/web typecheck`
  Expected: exit 0, no errors.

- [ ] **Step 5: Verify Dr. Seuss**

  Playwright to `?style=drseuss`, Stories tab: screenshot at 1440×900 and 390×844. Expected:
  cyan-gradient banner, bold uppercase headline, bento-tile grid; search narrows results (Review
  Focus #4); opened book shows public title (Review Focus #2); `SectionSubNav` clean alongside it
  (Review Focus #5). Phonics tab: Dr. Seuss-styled card + wall.

- [ ] **Step 6: Commit**

```bash
git add apps/web/src/components/story-styles/DrSeussStoryReader.tsx apps/web/src/components/StoryReader.tsx apps/web/src/components/PhonicsGames.tsx
git commit -m "Add Dr. Seuss style to Stories & Phonics"
```

---

### Task 6: Storyline Online style (final fallback) and cleanup of the old generic layout

**Files:**
- Create: `apps/web/src/components/story-styles/StorylineStoryReader.tsx`
- Modify: `apps/web/src/components/StoryReader.tsx`
- Modify: `apps/web/src/components/PhonicsGames.tsx`

**Interfaces:**
- Consumes: `StoryReaderViewProps` (Task 1); `viewProps` (Task 2); `getBookCoverArt`/
  `getPublicBookTitle` (Task 1); `BOOK_VOLUMES`.
- Produces: `StorylineStoryReader(props: StoryReaderViewProps)` — the function's unconditional
  fallback, matching `HomeHub.tsx`'s own convention where the last style has no `if`.

- [ ] **Step 1: Create `StorylineStoryReader.tsx`**

  Shelf: compact dark (`#182230`) featured-banner + search bar (closest to this style's real
  look), horizontal scrollable rows per volume with left/right arrow-scroll buttons, teal
  (`#1a9ba8`) section headings, `rounded-xl` covers with `line-clamp-2` titles. Reader: minimal
  dark toolbar bar matching the shelf banner; small flat teal-accented buttons for every control;
  same turn-page controls, jump strip, quiz, and sidebar as Task 2.

- [ ] **Step 2: Replace `StoryReader.tsx`'s old fallback return with the Storyline dispatch**

  Delete the entire old inline JSX block that is currently the function's final `return (...)`
  (the 24-page-shelf-or-reader markup predating this plan — everything from that `return (` to
  the function's closing brace). In its place:

```tsx
return <StorylineStoryReader {...viewProps} />;
```

  This becomes the function's only remaining `return`, after the four `if` blocks from Tasks
  2–5. `renderBookPageCard` and every other helper/handler above stay exactly as they are —
  only the final JSX block is replaced, since it is now fully superseded by the 5 named styles.

- [ ] **Step 3: Replace the Phonics fallback with the Storyline branch**

  Delete `PhonicsGames.tsx`'s old final `return (...)` JSX (the header/word-builder/sight-word
  markup predating this plan) and replace it with the Storyline-styled equivalent, placed after
  the Dr. Seuss block from Task 5, as the function's only remaining `return`.

- [ ] **Step 4: Typecheck**

  Run: `pnpm --filter @bennie/web typecheck`
  Expected: exit 0, no errors. `StoryReader.tsx` should have shrunk substantially: the ~490
  lines of now-superseded generic JSX (the old lines 891–1381) are gone, replaced by the
  5-branch dispatch and a 2-line import+return — state, handlers, and `renderBookPageCard` above
  that point are otherwise untouched.

- [ ] **Step 5: Verify Storyline Online, and verify no style silently fell back to dead code**

  Playwright to `?style=storyline`, Stories tab: screenshot at 1440×900 and 390×844. Expected:
  dark compact banner, search bar, horizontal scrollable rows with arrow buttons, teal headings;
  search narrows results (Review Focus #4); opened book shows public title (Review Focus #2);
  `SectionSubNav` clean alongside it (Review Focus #5). Phonics tab: Storyline-styled card + wall.
  Then load each of the other 4 styles once more (`?style=bluey`, `?style=pbskids`,
  `?style=petethecat`, `?style=drseuss`) and confirm each still renders its own distinct look —
  proving Task 6's deletion of the old fallback didn't change any earlier `if` branch's behavior.

- [ ] **Step 6: Commit**

```bash
git add apps/web/src/components/story-styles/StorylineStoryReader.tsx apps/web/src/components/StoryReader.tsx apps/web/src/components/PhonicsGames.tsx
git commit -m "Add Storyline Online style to Stories & Phonics; remove superseded generic layout"
```
