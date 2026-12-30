# Visual Cohesion Pass Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the site read as one continuous, cohesive scene instead of stacked flat-color blocks, and make primary action buttons obviously bigger/tappable — using only existing assets.

**Architecture:** Replace the flat `body` background in `apps/web/src/index.css` with one long CSS gradient built from the site's existing `--bennie-*` palette tokens. Because every page's own content wrapper is already transparent over `body`, this alone makes the continuous-scene look show through on every page except `HomeHub.tsx`, which currently paints its own opaque per-section backgrounds over it — so `HomeHub.tsx`'s 6 sections get those backgrounds and divider borders stripped in the same pass. Separately, bump the padding/size of primary action buttons (Buy Now, Add to Cart, Read Now, Notify Me, play/activity buttons, tab/volume selectors) across the affected page components.

**Tech Stack:** React + TypeScript + Vite, Tailwind v4 (CSS-first config, no `tailwind.config.*`), Playwright (pre-installed at `/opt/pw-browsers/chromium`, package resolvable from `/opt/node-tools`) for visual verification.

**Spec:** `docs/superpowers/specs/2026-12-30-visual-cohesion-design.md`

## Global Constraints

- No new image/art assets, no new dependencies (design doc Non-goals).
- No content, copy, navigation, or feature changes — same sections, same order, same text (design doc Non-goals).
- CSS-only where possible; no added network weight (design doc Anti-goals).
- Keep the existing warm/handmade "storybook" character of the palette — gradient stops must come from the palette already in `apps/web/src/index.css`'s `--bennie-*` tokens, not new colors (design doc Anti-goals).
- Don't restructure any grid/flex layout a button sits in while resizing it (design doc, Bigger buttons).
- Must not touch `packages/canon`, `scripts/render_kdp_pdf.py`, `CartDrawer.tsx`, or `speech.ts` — none of this plan's files overlap those anyway (verified via `gh api` against PR #18 and PR #20), so this is a non-issue in practice, but no task below should start touching them either.

## Review Focus

- **A page whose own outer wrapper turns out to have an opaque background** (the design doc assumed all 7 non-Home pages are transparent over `body`, based on a sampled read — a reasonable person would expect the global gradient to be visible on literally every page, not "every page except the one no one checked"). Task 1's verification step visually checks all 7, not just a sample.
- **A button bumped in padding that breaks its row/grid wrapping** (a reasonable person resizing a tappable button would not expect it to suddenly wrap onto its own line or overflow its card on a normal viewport width). Task 2's verification takes a real screenshot of each touched page, not just a diff review.
- **The gradient being too strong/saturated and making card text or images harder to read** (a reasonable person expects "continuous background" to stay in the background — cards must still read clearly on top of it). Task 1's chosen stops are deliberately close to the existing `--bennie-parchment`/`--bennie-sunshine` near-white tones already used as gradient endpoints elsewhere in the codebase, and the verification step includes a screenshot check of text-on-card legibility.
- **Decorative, non-interactive elements that share the same `rounded-full`/`py-*` classes as real buttons getting bumped by mistake** (a reasonable person would not expect a "24 Pages" badge or an eyebrow label to suddenly grow). Task 2 explicitly filters to elements with an `onClick` handler before resizing, and its verification step screenshots cards that have both a badge and a real button side by side (Bookshop) to confirm only the button grew.
- **Print output** (`PrintablesStudio.tsx` has `no-print` classes and the app has real print styles — a reasonable person printing a coloring page would not expect a new background gradient to bleed into the printed page). Task 1's verification explicitly checks that `@media print` behavior is unaffected (the gradient lives on `body`, and the existing print styles already constrain what prints — verification step confirms this rather than assuming it).

---

## Task 1: Global continuous background + flatten HomeHub's section backgrounds

**Files:**
- Modify: `apps/web/src/index.css`
- Modify: `apps/web/src/components/HomeHub.tsx`

**Interfaces:**
- Consumes: existing `--bennie-*` CSS custom properties already defined in `apps/web/src/index.css` (`--bennie-parchment: #fffefb`, `--bennie-sunshine: #fff6cf`, and a new literal `#eef6ff` pale-blue tint consistent with the blues already used elsewhere, e.g. `BookshopAndAuthor.tsx`'s `to-[#eef8ff]`).
- Produces: nothing consumed by Task 2; the two tasks are independent and can be done in either order.

- [ ] **Step 1: Capture a "before" screenshot for comparison**

Start the dev server and screenshot the Home, Bookshop, and About pages (representative of: the one page with hard seams, a "card stack" page, and the shortest page) at 1440×900.

```bash
cd /home/user/Bennie-the-cat-ecosystem- && pnpm --filter @bennie/web dev &
# wait for it to be up on :5173, then from /opt/node-tools, screenshot
# each of /?tab=home, /?tab=shop, /?tab=about to /tmp/.../before-*.png
```

Expected: three PNGs saved, each showing the current flat white/cream body background and (on Home) the visible color-band seams.

- [ ] **Step 2: Replace the flat body background in `apps/web/src/index.css`**

Find:
```css
  body {
    font-family: "Nunito", ui-sans-serif, system-ui, -apple-system, sans-serif;
    background-color: #fffefb;
    color: #2d1e12;
    -webkit-font-smoothing: antialiased;
  }
```

Replace `background-color: #fffefb;` with a `background` gradient using `vh`-based stops (so the "scene" rhythm is consistent near the top of every page regardless of total page length, rather than stretching/squishing per page height):

```css
    background: linear-gradient(
      180deg,
      var(--bennie-sunshine) 0,
      var(--bennie-parchment) 50vh,
      #eef6ff 110vh,
      var(--bennie-parchment) 170vh
    );
```

(Beyond 170vh the gradient simply holds at `--bennie-parchment`, i.e. visually identical to today's flat background — so very long pages like World Bible stay calm instead of cycling through the palette repeatedly.)

- [ ] **Step 3: Flatten HomeHub's 6 sections**

In `apps/web/src/components/HomeHub.tsx`, remove each section's own background/border classes, keeping `scroll-mt-20`/`id`/`py-16` where present:

- Hero section: `className="relative overflow-hidden bg-gradient-to-b from-[#fff5c8] via-[#fffdf4] to-[#ffffff]"` → `className="relative overflow-hidden"`
- `#section-stories`: `className="scroll-mt-20 border-t border-[#f3e3d3] bg-gradient-to-b from-[#fff8f2] to-[#ffffff] py-16"` → `className="scroll-mt-20 py-16"`
- `#section-play`: `className="scroll-mt-20 border-t border-[#dff0fc] bg-gradient-to-b from-[#f3faff] to-[#ffffff] py-16"` → `className="scroll-mt-20 py-16"`
- `#section-world`: `className="scroll-mt-20 border-t border-[#d8efe0] bg-gradient-to-b from-[#f3fbf6] to-[#ffffff] py-16"` → `className="scroll-mt-20 py-16"`
- `#section-shop`: `className="scroll-mt-20 border-t border-[#f5e3b8] bg-gradient-to-b from-[#fffbf0] to-[#ffffff] py-16"` → `className="scroll-mt-20 py-16"`
- `#section-club`: `className="scroll-mt-20 border-t border-[#e8dff8] bg-gradient-to-b from-[#f8f5ff] to-[#ffffff] py-16"` → `className="scroll-mt-20 py-16"`
- `#section-about`: `className="scroll-mt-20 border-t border-[#d8efe0] bg-gradient-to-b from-[#f4fcf7] to-[#ffffff] py-16"` → `className="scroll-mt-20 py-16"`

Leave every inner `<div>`, card, and the hero's decorative blurred blob (`bg-[#bde5ff]/35 blur-3xl`) untouched — only the 7 lines above change.

- [ ] **Step 4: Typecheck**

Run: `pnpm --filter @bennie/web typecheck`
Expected: 0 errors.

- [ ] **Step 5: Visual verification — all 7 non-Home pages + Home, plus print**

From `/opt/node-tools`, with the dev server running, screenshot every tab (`home`, `stories`, `play`, `atlas`, `bible`, `shop`, `club`, `printables`, `about`) at 1440×900. Confirm for each:
- The pale sunshine→blue→parchment wash is visible behind the page's cards (not just Home).
- No hard color-block seam/border line remains on Home between former sections.
- Card text and images still read clearly on top of the new background.
- `PrintablesStudio.tsx`'s printable area still renders on plain white when the browser's print preview is used (`page.emulateMedia({ media: 'print' })` in the same script) — confirms the gradient doesn't bleed into print output.

Expected: all checks pass. If any of the 7 "automatic" pages turns out to have an opaque wrapper blocking the gradient, fix that one page's wrapper now (remove the opaque background) before moving on — do not leave it mismatched.

- [ ] **Step 6: Commit**

```bash
git add apps/web/src/index.css apps/web/src/components/HomeHub.tsx
git commit -m "Replace flat body background with one continuous gradient; flatten HomeHub's section backgrounds"
```

---

## Task 2: Bigger primary action buttons

**Files:**
- Modify: `apps/web/src/components/HomeHub.tsx`
- Modify: `apps/web/src/components/BookshopAndAuthor.tsx`
- Modify: `apps/web/src/components/KidsPlayground.tsx`
- Modify: `apps/web/src/components/LittlePawsClub.tsx`
- Modify: `apps/web/src/components/WorldBible.tsx`
- Modify: `apps/web/src/components/PrintablesStudio.tsx`
- Modify: `apps/web/src/components/AboutCreator.tsx`
- Modify: `apps/web/src/components/StoryReader.tsx`
- Modify: `apps/web/src/components/SingWithBennie.tsx`
- Modify: `apps/web/src/components/PhonicsGames.tsx`

**Interfaces:**
- Consumes: nothing from Task 1.
- Produces: nothing consumed elsewhere; this is the last task.

- [ ] **Step 1: Enumerate in-scope buttons**

In each file above, find every element with both an `onClick` handler and a `rounded-full` class whose vertical padding is currently below `py-3.5` (i.e. `py-0.5`, `py-1`, `py-1.5`, `py-2`, `py-2.5`, or `py-3`) and whose text size is below `text-sm` (i.e. `text-[10px]`, `text-[11px]`, `text-xs`). Exclude:
- Any element with no `onClick` (badges, eyebrow labels, counters).
- Nav/sub-nav items (already excluded by file list above — `Navbar.tsx` and `App.tsx`'s `SectionSubNav` are not in this task's file list).

Expected output of this step: a list of file:line matches (use `grep -n "onClick" -A2 -B2` per file, or read each file directly) — this is the concrete worklist for Step 2, not a new decision.

- [ ] **Step 2: Bump each in-scope button to `py-3.5` minimum and `text-sm` minimum**

For each match from Step 1, raise its `py-*` value to `py-3.5` (or higher if the file's own convention nearby already uses something larger — match neighbors) and its text size to `text-sm` if it was smaller. Leave every other class (color, `rounded-full`, `font-extrabold`, icon, gap) unchanged. Do not change the element's children, label text, or click handler.

- [ ] **Step 3: Typecheck**

Run: `pnpm --filter @bennie/web typecheck`
Expected: 0 errors.

- [ ] **Step 4: Visual verification — no wrapping/overflow regressions**

From `/opt/node-tools`, with the dev server running, screenshot each touched page at both 1440×900 (desktop) and 390×844 (a common phone size) and confirm:
- Every bumped button is visibly bigger than in Task 1's "before" screenshots (if available) or than its neighboring untouched elements.
- No button's row now wraps awkwardly, overflows its card, or overlaps a sibling element at either width.
- On a card that has both a decorative badge and a real action button (e.g. a Bookshop product card: "24 Pages" badge + "Add to Cart" button), only the button grew.

Expected: all checks pass. If a specific button's growth causes a layout break at either width, that button's padding bump is the one to dial back, not the whole task.

- [ ] **Step 5: Commit**

```bash
git add apps/web/src/components/HomeHub.tsx apps/web/src/components/BookshopAndAuthor.tsx apps/web/src/components/KidsPlayground.tsx apps/web/src/components/LittlePawsClub.tsx apps/web/src/components/WorldBible.tsx apps/web/src/components/PrintablesStudio.tsx apps/web/src/components/AboutCreator.tsx apps/web/src/components/StoryReader.tsx apps/web/src/components/SingWithBennie.tsx apps/web/src/components/PhonicsGames.tsx
git commit -m "Enlarge primary action buttons for easier tapping"
```
