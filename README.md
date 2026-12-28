# Bennie the Cat Ecosystem — Whiskerly Woods

**Learning to read is fun!**

A unified monorepo powering the **Bennie the Cat** universe across Books, World Atlas, Website, Learning-to-Read App, Phonics Games, **Sing With Bennie**, and Printables.

## Workspace Structure

- `packages/canon/` (`@bennie/canon`) — Typed single-source-of-truth canon registry:
  - **52 Fixed Locations** (`LOC-001`–`LOC-013` Core, `LOC-014`–`LOC-040` Expansion II, `LOC-041`–`LOC-050` Residential Estates, `LOC-051`–`LOC-052` Transit Hubs)
  - **Bennie's Protected Character Identity & Magical Blue Bow System** (she/her, black tuxedo cat, gold pendant necklace, 7 emotion bow effects)
  - **37 Canonical Characters** (all 28 named characters from BENNIE-ARCH-002 + 9 village guides)
  - **250-Book Publishing Registry (10 Volumes)** with Books 001–010 approved titles, 24-page book format, 7 Bennie Builder AI agents, and GREEN/YELLOW/RED approval rules
  - **9 Fixed Trails** on a consistent `1200×800` World Atlas coordinate system
  - **4 Read-Along Storybooks** with full **Story Geography Records**
  - **Phonics Word-Builder Challenges** & **Sing With Bennie** melodies (`LOC-016` Music House)
  - Automated Vitest continuity tests (`packages/canon/src/canon.test.ts`), including enforcement of the **Core Residential Rule** (*no row houses, no tightly packed neighborhoods, no identical properties*)
- `apps/web/` (`@bennie/web`) — Interactive React + TypeScript + Vite + Tailwind CSS application:
  - **Whiskerly Woods World Atlas** with Story Geography Highlight Mode (🎀 Start, 🐾 Route, ★ Primary, ①–⑤ Interior Areas, ♥ Meeting Point)
  - **Read-Along Storybooks** with Web Speech read-aloud, clickable sight words, and Story Trail Quizzes
  - **Phonics Games** (Word Builder + Sight-Word Sound Wall)
  - **Sing With Bennie** at Music House (Web Audio melodies + rhythm pads)
  - **World Bible Explorer**, **Bennie Master Studio** (250-Book Registry, Owner Title-Approval Center, 24-Page Format, 7 AI Agents, GREEN/YELLOW/RED Queue), & **Printables Studio**
- `docs/world-bible/` — Human-readable Markdown canon documentation.

## Quick Start

```bash
pnpm install
pnpm test        # Run canon integrity & continuity tests
pnpm build       # Typecheck & build @bennie/canon and @bennie/web
pnpm dev         # Start the web app at http://localhost:5173
```
