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
words, book pages, world locations, the family/friend roster) so every
game feels native to Bennie's world rather than generic.

Bennie's family (Mama Bella, Papa Benjamin, Grandma Mae, Grandpa Theo, her
siblings) and friends (the "18 Official Animal Friends" in
`packages/canon/src/characters.ts` — Sandy, Hazel, Maple, Bluebell, Pip,
Dottie, Fern, Willow, Ollie, Coral, Luna, and more, each with a name,
species, color, and signature item) appear across the games as
companions, not as real multiplayer: no other person is ever actually
playing. They sit beside Bennie, cheer her on, or stand with her in a real
place — the warmth of "playing with her family and friends" without
needing any networking, accounts, or backend. This is why Whiskerly Woods
Hunt (below) needs real, named places rather than an abstract map: this
family needs somewhere to actually be.

## Goals

- 11 distinct, playable mini-games, each short enough for a young child to
  finish in a couple of minutes.
- A new top-level **Games** tab (alongside Home/Books/Play/World/Shop/
  Club/About in `Navbar.tsx`), with a hub screen showing all 11 as tiles,
  mirroring the picture more than the words (icons/colors per game, big
  touch targets).
- Every game reuses existing canon data (sight words, book pages, world
  locations, the character roster, existing book cover/page art)
  wherever that data fits, so no new illustrated art is required for 10
  of the 11 games. The 11th, Whiskerly Woods Hunt, is the deliberate
  exception (see Resolved: Whiskerly Woods Hunt Is a Real Place) — it
  needs real places, so it gets a small amount of new scene art.
- Bennie's family and friends show up by name and personality across the
  games, using the data already in `characters.ts` — not invented names.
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
- Every `awardKidStar` call site in the codebase today also passes a
  `stickerId` tied to a `KID_STICKERS` entry (name, icon, description) —
  none call it bare. Following that precedent (my call, settled below
  under What's Left to the Builder's sibling section, "Sticker Names"),
  each of the 11 games unlocks its own named sticker the same way.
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

1. **Tidy Up with [Family/Friend]** — Bennie's room has a handful of
   scattered items (toy, book, ball, blanket). Drag each one to its
   correct spot (toy bin, bookshelf, pillow pile). A family member or
   friend, picked at random from the roster each time, cheers from the
   side. No countdown timer — an optional gentle "how fast can you go"
   stopwatch is a nice-to-have, not required. Wins when every item is put
   away.

2. **Breathe with Bennie** — a guided calming exercise, not really a
   "win/lose" game: an animated shape (a flower or a soft circle) expands
   for a 4-count inhale and contracts for a 4-count exhale, repeated a
   few times, with a sibling and a friend sitting beside Bennie (matching
   the existing breathing passage in `bookPipeline.ts`, which already
   pairs a sibling and a friend with Bennie for this exact moment).
   Reuses the same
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
   `renderBookPageCard`) — no new art. **My call:** only pull thumbnails
   from pages 3-8 (the "Main Story" pages from `generateAutonomousBookPackage`),
   which are confirmed duplicate-art-free within one book; several other
   fixed page slots (e.g. page 13 and page 23) reuse the same `artAsset`
   file regardless of book, which would let the shuffle place two
   visually identical tiles a pre-reader can't tell apart by the text.

7. **Whiskerly Woods Hunt** — pick a World Atlas location; find a few
   hidden paw prints near it. **Open question, see below** — there is no
   existing per-location zoomed scene to hide them in; only the one
   shared whole-map SVG (`WorldAtlas.tsx`) exists today.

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

11. **Dress Up Bennie (with family or a friend)** — pick outfit pieces (a
    hat, a bow, a scarf) for Bennie, and optionally for a family member or
    friend standing next to her, from a small fixed wardrobe. **Open cost, flagged rather than
    assumed away:** a believable version of this likely needs a handful of
    small new illustrated pieces (a few hats, bows, scarves) to actually
    look good on Bennie's existing character art, which cuts against this
    project's "no new art" goal for the other 10 games. The alternative —
    swapping flat color swatches instead of illustrated pieces — needs no
    new art but is a much less satisfying dress-up game. Left to the
    human partner to decide at plan time (see What's Left to the Builder).

## Resolved: Whiskerly Woods Hunt Is a Real Place

Decided: option (b) — a new per-location scene, not paw prints scattered
on the shared whole-world map. The whole point is that it has to feel
like a real place Bennie, her family, and her friends actually are, not
a dot on a map, so this is real new UI work, scoped as its own task
rather than squeezed into the "no new art" framing that fits the other
10 games:

- A new zoomed/cropped scene view, one per World Atlas location (reusing
  each location's existing `summary`, `emotionalPurpose`, and
  `primaryCharacters` data from `WorldLocation` to ground the scene in
  what that place already is in the lore — a simple illustrated/CSS
  background scoped to that location's existing color/mood, not a full
  new painted illustration per location).
- The location's own cast populates the scene: Bennie, plus whichever
  family members and friends that location's `primaryCharacters` field
  already names (or, where a location names none, a friend picked at
  random from the roster) — standing or sitting in the scene, the same
  "a character is here with Bennie" treatment as the other 10 games, but
  grounding it in a specific place instead of a generic sidebar.
- A few hidden paw prints (or another small object) are placed at fixed
  positions over that per-location scene — the hunt mechanic itself is
  unchanged, only the thing being hunted in now actually looks like
  somewhere.
- This is the one game of the 11 that needs a small amount of new visual
  work (the per-location scene backgrounds). Left to the builder: how
  many distinct scene backgrounds to make at first (every Atlas location,
  or a first batch of 4-6 fan-favorite ones with the rest following
  later) — plan-time decision.

## Sticker Names (my call)

Following the existing precedent that every `awardKidStar` call site
passes a `stickerId`, each game gets a named `KID_STICKERS` entry, in the
same `{ id, name, icon, description, howToEarn }` shape already used:

1. Tidy Up with [Friend] → **Tidy Paws** 🧹
2. Breathe with Bennie → reuses the **existing** `calm-breather` sticker
   (🫧 Calm Meadow Breather) — it's the same achievement already defined,
   so this game should not create a second, competing sticker for it.
3. Match the Word → **Word Matcher** 🔤
4. Sound Match → **Sound Spotter** 👂
5. Rhyme Time → **Rhyme Finder** 🎵
6. Story Order → **Story Sorter** 📑
7. Whiskerly Woods Hunt → **Woods Explorer** 🐾
8. Counting with Bennie → **Counting Star** 🔢
9. Shape & Color Sort → **Shape Sorter** 🔷
10. Bennie's Puzzle → **Puzzle Piecer** 🧩
11. Dress Up Bennie → **Style Star** 👗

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
