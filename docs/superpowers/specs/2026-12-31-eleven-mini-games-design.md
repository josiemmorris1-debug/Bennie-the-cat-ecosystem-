# Eleven Mini-Games for Bennie the Cat — Design

## Intent and Why

The site has games scattered inside other sections today — a memory-matching
card game and a feelings activity live inside "Play & Feelings"
(`KidsPlayground.tsx`), a word-builder tile game lives inside "Phonics &
Sight Words" (`PhonicsGames.tsx`) — but there is no dedicated place for play.
This project gives the site a proper **Games** section with 11 distinct
mini-games, so a child has one obvious place to go to just play, the same
way they have one obvious place to go to read ("Books") or explore ("World").

Three of the 11 were named directly: a tidy-up game, a calming-down game, and
a brand-new matching game (the existing memory game in Play & Feelings is
untouched — this is a second, different matching game). The other 8 were
left to be worked out, pulling from content the site already has (sight
words, book pages, world locations, the friend roster) so every game feels
native to Bennie's world rather than generic, and needs no new illustrated
art to ship.

Bennie's friends (the "18 Official Animal Friends" in
`packages/canon/src/characters.ts` — Sandy, Hazel, Maple, Bluebell, Pip,
Dottie, Fern, Willow, Ollie, Coral, Luna, and more, each with a name,
species, color, and signature item) appear across the games as companions,
not as real multiplayer: no other person is ever actually playing. A friend
sits beside Bennie, cheers her on, or is a dress-up option alongside her —
the warmth of "playing with a friend" without needing any networking,
accounts, or backend.

## Goals

- 11 distinct, playable mini-games, each short enough for a young child to
  finish in a couple of minutes.
- A new top-level **Games** tab (alongside Home/Books/Play/World/Shop/
  Club/About in `Navbar.tsx`), with a hub screen showing all 11 as tiles,
  mirroring the picture more than the words (icons/colors per game, big
  touch targets).
- Every game reuses existing canon data (sight words, book pages, world
  locations, the friend roster, existing book cover/page art) wherever
  that data fits, so no new illustrated art is required to ship v1.
- Friends show up by name and personality across the games, using the
  data already in `characters.ts` — not invented names.
- A small reward loop consistent with the rest of the site (the existing
  `awardKidStar` mechanism already used by the Phonics quiz) on finishing
  a game, so finishing a mini-game feels like finishing anything else here.

## Non-Goals

- The 5-switchable-style treatment (Bluey/PBS KIDS/Pete the Cat/Dr. Seuss/
  Storyline) that Stories & Phonics just got is **not** part of this
  project. All 11 games ship with one consistent look first. Extending
  Games to the 5 styles, if wanted, is its own later project — the same
  order Stories & Phonics followed.
- The existing memory-matching game and the other activities inside
  "Play & Feelings" (`KidsPlayground.tsx`) are untouched. The new match
  game is a second, different game, not a replacement.
- `PhonicsGames.tsx`'s word-builder is untouched.
- No real multiplayer, accounts, or any networked interaction between
  real people. "Playing with a friend" means a character from the cast
  appears in the game, nothing more.
- No new books, no new world locations, no new sight words — only new
  ways to play with what exists.

## Anti-Goals

(Things that would make this a failure even if it technically works.)

- A game that's frustrating or stressful for a young child — a hard timer,
  a loud "you lose" state, or a dead end with no way to continue. Every
  game should be able to be "won" with enough tries, with no punishing
  failure state.
- A dress-up or decoration game that quietly requires a large batch of new
  illustrated art to look right — flagged below as an open cost, not
  assumed away.
- 11 games that each reinvent their own header, back button, and reward
  display — see Approaches below.

## Constraints

- Follow the established codebase conventions: a `PlaygroundTab`-style
  enum for which game is open, components under
  `apps/web/src/components/games/`, Tailwind v4, no new dependencies.
  `pnpm --filter @bennie/web typecheck` stays the correctness gate (no
  test framework exists in `apps/web`, same as every prior plan here).
- Reuse existing canon exports directly: `BOOK_REGISTRY_250`/book page
  data for page art, `LOCATION_BY_ID`/`coords` for the Atlas-based game,
  `SightWord` data for the phonics-aligned games, the friend roster in
  `characters.ts` for every game that features a friend.
- `awardKidStar` (already used by the Phonics quiz, `utils/kidRewards.ts`)
  is the one reward mechanism every game calls on completion, so stars
  accumulate in the same place the rest of the site already shows them.
- New top-level nav entry: add `"games"` to `AppTab` (`Navbar.tsx`) and to
  `App.tsx`'s tab routing, following the exact pattern the 7 existing tabs
  already use.

## Approaches Considered

**A. One big `Games.tsx` switch statement**, all 11 games as inline JSX
blocks in one file. Rejected: this file would be enormous and hard to
review or extend one game at a time (the same problem `StoryReader.tsx`
hit before the 5-style project split it into one-file-per-style).

**B. One file per game under `games/`, with no shared scaffolding.** Each
game is fully independent. Simple, but every game would duplicate its own
header, back-to-hub button, and star-reward display — 11 near-identical
copies of the same chrome.

**C. One file per game under `games/`, each wrapped by a small shared
`GameShell` component** (title, back button, star display) that every
game's file renders inside. Chosen. This keeps each game's own file
focused purely on that game's mechanic, matches this repo's precedent of
splitting by file when a single file would get too big (the `story-styles/`
split), and avoids 11x duplicated chrome without over-engineering a full
plugin framework for just 11 games.

## The 11 Games

Each game is single-player, finishes in a couple of minutes, and calls
`awardKidStar` once on completion.

1. **Tidy Up with [Friend]** — Bennie's room has a handful of scattered
   items (toy, book, ball, blanket). Drag each one to its correct spot
   (toy bin, bookshelf, pillow pile). A friend, picked at random from the
   roster each time, cheers from the side. No countdown timer — an
   optional gentle "how fast can you go" stopwatch is a nice-to-have, not
   required. Wins when every item is put away.

2. **Breathe with Bennie** — a guided calming exercise, not really a
   "win/lose" game: an animated shape (a flower or a soft circle) expands
   for a 4-count inhale and contracts for a 4-count exhale, repeated a
   few times, with a friend sitting beside Bennie. Reuses the same
   breathing language already written into the canon data (the
   `copingStrategy` text already generated for emotion pages in
   `bookPipeline.ts`) rather than inventing new copy. A star awards after
   the full cycle completes, same as every other game.

3. **Match the Word** (the new, second matching game) — flip-card
   matching, but phonics-aligned: each round pairs a sight-word card with
   its picture/meaning card, not two identical cards. Pulls directly from
   `SightWord` data (`word`, `meaning`). The existing memory-matching
   game in Play & Feelings is untouched.

4. **Sound Match** — given a target starting sound (from a sight word's
   `phonics` field), tap the one word, among 3 choices, that starts with
   that sound.

5. **Rhyme Time** — given a word, pick which of 3 choices rhymes with it.
   Needs a small curated rhyme-pairs list (new, small, hand-written data —
   not generated from existing fields, flagged for the plan).

6. **Story Order** — 3-4 page thumbnails from one book, shuffled; drag
   them into the correct reading order. Reuses existing book page data and
   art (`AutonomousBookPage`, the same art already rendered by
   `renderBookPageCard`) — no new art.

7. **Whiskerly Woods Hunt** — pick a World Atlas location; a few hidden
   paw-print icons are placed at fixed positions over that location's
   existing map view (using the location's own `coords`); tap to find
   them all. Built on the Atlas's existing map rendering and location
   data — no new scene art needed, since this plays on the map itself
   rather than a separate illustrated location scene.

8. **Counting with Bennie** — shown a small group of icons (paw prints,
   acorns, stars), tap the number, among 3-4 choices, that matches the
   count. Pure UI logic; icons can be existing lucide icons or simple
   emoji, no new art.

9. **Shape & Color Sort** — drag colored shapes into the bin matching
   their color or shape. Pure UI/early-learning; CSS shapes or lucide
   icons, no new art.

10. **Bennie's Puzzle** — an existing book cover image, cut into a 3x3
    grid, shuffled; tap two tiles to swap them until the picture is
    whole. Reuses existing cover art directly — no new art.

11. **Dress Up Bennie (with a friend)** — pick outfit pieces (a hat, a
    bow, a scarf) for Bennie, and optionally for a friend standing next to
    her, from a small fixed wardrobe. **Open cost, flagged rather than
    assumed away:** a believable version of this likely needs a handful of
    small new illustrated pieces (a few hats, bows, scarves) to actually
    look good on Bennie's existing character art, which cuts against this
    project's "no new art" goal for the other 10 games. The alternative —
    swapping flat color swatches instead of illustrated pieces — needs no
    new art but is a much less satisfying dress-up game. Left to the
    human partner to decide at plan time (see What's Left to the Builder).

## What's Left to the Builder

- Resolve Dress Up Bennie's art-cost question above before that game's
  task is written: illustrated wardrobe pieces (new art needed, likely
  worth doing once given how much it elevates the game) vs. a color-swatch
  version (zero new art, less visually satisfying).
- Decide Rhyme Time's exact word list: a small, hand-picked set of
  rhyming pairs drawn from (but not limited to) the sight words already
  in canon data.
- Decide exactly which few items Tidy Up with [Friend] uses (toy, book,
  ball, blanket is a reasonable starting set) and their "home" spots.
- Decide the exact hidden-object count and placement style for Whiskerly
  Woods Hunt (how many paw prints, how spread out across the map).
- Exact tile sizing/breakpoints for the Games hub grid at mobile widths.
- Whether the Games tab needs its own `StorybookBanner`-equivalent header
  or reuses the existing shared chrome pattern — follow whatever
  `App.tsx`'s other tabs already do for consistency.
