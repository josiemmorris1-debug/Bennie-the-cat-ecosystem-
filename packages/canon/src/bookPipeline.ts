import {
  BENNIE_ANIMAL_FRIENDS_18,
  BENNIE_SIBLINGS,
  WORLD_CREATURES,
} from "./characters";
import { BENNIE_EMOTIONS_25 } from "./emotions";
import { FEATURED_GEMINI_STORY_PAGES } from "./featuredStories";
import { VOLUME1_GEMINI_STORY_PAGES } from "./volume1Stories";
import { CORE_LOCATIONS } from "./locations-core";
import { EXPANSION_II_LOCATIONS } from "./locations-expansion";
import { RESIDENTIAL_ESTATE_LOCATIONS } from "./locations-estates";
import { TRANSIT_LOCATIONS } from "./locations-transit";
import { BOOK_REGISTRY_250, BOOK_VOLUMES } from "./publishing";
import type { EmotionalLearningEntry, WorldLocation } from "./types";

const PIPELINE_LOCATIONS: WorldLocation[] = [
  ...CORE_LOCATIONS,
  ...EXPANSION_II_LOCATIONS,
  ...RESIDENTIAL_ESTATE_LOCATIONS,
  ...TRANSIT_LOCATIONS,
];

const PIPELINE_LOCATION_BY_ID: Record<string, WorldLocation> = Object.fromEntries(
  PIPELINE_LOCATIONS.map((loc) => [loc.id, loc])
);

const ART_PLATES: string[] = [
  "/art/bennie-lost-toy-cover.jpg",
  "/art/bennie-meadow-rainbow.jpg",
  "/art/bennie-hello-friend.jpg",
  "/art/bennie-bedroom-search.jpg",
  "/art/bennie-big-feelings.jpg",
  "/art/bennie-garden-friends.jpg",
  "/art/bennie-woodland-tree-friends.jpg",
  "/art/bennie-sparkle-bear-hug.jpg",
  "/art/bennie-surprise-party.jpg",
  "/art/bennie-rainbow-mural.jpg",
  "/art/bennie-rainbow-crayons.jpg",
  "/art/bennie-campfire-party.jpg",
  "/art/bennie-morning-joy.jpg",
  "/art/bennie-clouds-banner.jpg",
];

export interface AutonomousBookPage {
  pageNumber: number;
  section:
    | "Title & Publishing"
    | "Main Story"
    | "Paws Page 1"
    | "Short Story 1"
    | "Short Story 2"
    | "Paws Page 2"
    | "Short Story 3"
    | "Whiskerly Woods Atlas";
  heading: string;
  bodyText: string;
  illustrationPrompt: string;
  artAsset: string;
  locationId: string;
  mapSvg?: string;
}

export interface RouteAtlasStop {
  id: string;
  name: string;
  x: number;
  y: number;
}

export interface KdpMetadataPackage {
  bookCode: string;
  bookNumber: number;
  volumeNumber: number;
  title: string;
  subtitle: string;
  seriesName: string;
  author: string;
  publisher: string;
  ageRange: string;
  gradeRange: string;
  trimSize: string;
  interiorType: string;
  pageCount: number;
  paperbackPriceUsd: number;
  ebookPriceUsd: number;
  backCoverBlurb: string;
  keywords: string[];
  categories: string[];
}

export interface CanonQaCheckResult {
  id: string;
  label: string;
  passed: boolean;
  detail: string;
}

export interface CanonQaReport {
  passedCount: number;
  totalCount: number;
  readyForOwnerApproval: boolean;
  checks: CanonQaCheckResult[];
}

export interface AutonomousBookPackage {
  bookNumber: number;
  bookCode: string;
  title: string;
  theme: string;
  volumeNumber: number;
  volumeTheme: string;
  generatedAtIso: string;
  emotion: EmotionalLearningEntry;
  cast: {
    hero: string;
    siblings: string[];
    friends: string[];
    worldCreature: string;
  };
  locations: {
    startId: string;
    primaryId: string;
    celebrationId: string;
  };
  routeStops: RouteAtlasStop[];
  sightWords: string[];
  pages: AutonomousBookPage[];
  kdpMetadata: KdpMetadataPackage;
  qaReport: CanonQaReport;
}

function escapeXml(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function buildWhiskerlyRouteMapSvg(
  routeStops: RouteAtlasStop[],
  focusLocationId: string,
  bannerTitle: string
): string {
  const dots = PIPELINE_LOCATIONS.map(
    (loc) =>
      `<circle cx="${loc.coords.x}" cy="${loc.coords.y}" r="5" fill="#c7a97a" opacity="0.55" />`
  ).join("");

  const closedRoute =
    routeStops.length > 0 ? [...routeStops, routeStops[0]] : routeStops;
  const pathPoints = closedRoute.map((s) => `${s.x},${s.y}`).join(" ");

  const pins = routeStops
    .map((stop, idx) => {
      const isFocus = stop.id === focusLocationId;
      const labelY = stop.y > 700 ? stop.y - 24 : stop.y + 30;
      const labelX = Math.max(120, Math.min(1080, stop.x));
      return `
        <g>
          ${
            isFocus
              ? `<circle cx="${stop.x}" cy="${stop.y}" r="30" fill="#60b6e5" opacity="0.28" />`
              : ""
          }
          <circle cx="${stop.x}" cy="${stop.y}" r="${isFocus ? 18 : 13}" fill="${
            isFocus ? "#2b7fb8" : "#e0723e"
          }" stroke="#fffaf0" stroke-width="4" />
          <text x="${stop.x}" y="${stop.y + 5}" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#ffffff">${idx + 1}</text>
          <rect x="${labelX - 115}" y="${labelY - 16}" width="230" height="26" rx="13" fill="#fffdf7" stroke="#d9bc8c" stroke-width="2" />
          <text x="${labelX}" y="${labelY + 1}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#3d2817">${escapeXml(stop.id)} · ${escapeXml(stop.name.slice(0, 22))}</text>
        </g>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800">
    <defs>
      <linearGradient id="parchment" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fff8e3" />
        <stop offset="55%" stop-color="#f8eccb" />
        <stop offset="100%" stop-color="#e8f3e4" />
      </linearGradient>
    </defs>
    <rect width="1200" height="800" rx="28" fill="url(#parchment)" />
    <path d="M 40 620 Q 280 510 520 590 T 1160 470" fill="none" stroke="#9cd0eb" stroke-width="26" stroke-linecap="round" opacity="0.55" />
    <ellipse cx="260" cy="240" rx="180" ry="95" fill="#d9e8c8" opacity="0.45" />
    <ellipse cx="920" cy="230" rx="210" ry="110" fill="#d9e8c8" opacity="0.42" />
    <ellipse cx="640" cy="650" rx="240" ry="95" fill="#e5ecd0" opacity="0.42" />
    <rect x="20" y="20" width="1160" height="760" rx="22" fill="none" stroke="#d5b682" stroke-width="4" stroke-dasharray="10 6" />
    ${dots}
    <polyline points="${pathPoints}" fill="none" stroke="#d4882a" stroke-width="7" stroke-dasharray="14 10" stroke-linecap="round" stroke-linejoin="round" />
    ${pins}
    <g transform="translate(1115, 95)">
      <circle cx="0" cy="0" r="36" fill="#fffdf7" stroke="#d5b682" stroke-width="3" />
      <polygon points="0,-24 7,-4 0,-9 -7,-4" fill="#2b7fb8" />
      <polygon points="0,24 7,4 0,9 -7,4" fill="#d4882a" />
      <text x="0" y="-26" text-anchor="middle" font-family="Georgia, serif" font-size="11" font-weight="bold" fill="#3d2817">N</text>
    </g>
    <rect x="44" y="40" width="620" height="44" rx="22" fill="#fffdf7" stroke="#d5b682" stroke-width="2.5" />
    <text x="68" y="68" font-family="Georgia, serif" font-size="20" font-weight="bold" fill="#3d2817">${escapeXml(bannerTitle)}</text>
  </svg>`;
}

const TITLE_STOPWORDS = new Set([
  "bennie",
  "bennies",
  "the",
  "and",
  "of",
  "to",
  "a",
  "an",
  "in",
  "on",
  "at",
  "for",
  "with",
  "her",
  "his",
  "my",
  "day",
  "cat",
]);

function extractTitleFocus(title: string): string {
  const cleaned = title
    .replace(/^Bennie\s+and\s+/i, "")
    .replace(/^Bennie's\s+/i, "")
    .replace(/^Bennie\s+/i, "")
    .trim();
  return cleaned.length > 0 ? cleaned.toLowerCase() : title.toLowerCase();
}

const PROPOSAL_TITLE_PATTERN = /^Book\s+\d+\s*[—-]\s*(.+?)\s*\(Proposal\)$/i;
const PROPOSAL_HEADER_STOPWORDS = new Set(["foundations", "big"]);

function extractTitleKeyTerms(title: string): string[] {
  const proposalMatch = title.match(PROPOSAL_TITLE_PATTERN);
  const cleanedTitle = proposalMatch ? proposalMatch[1] : title;
  return cleanedTitle
    .replace(/[^a-zA-Z\s]/g, " ")
    .toLowerCase()
    .split(/\s+/)
    .filter(
      (w) =>
        w.length >= 3 &&
        !TITLE_STOPWORDS.has(w) &&
        (!proposalMatch || !PROPOSAL_HEADER_STOPWORDS.has(w))
    );
}

function pickEmotionForBook(bookNumber: number, title: string, theme: string): EmotionalLearningEntry {
  const haystack = `${title} ${theme}`.toLowerCase();
  const matched = BENNIE_EMOTIONS_25.find(
    (entry) =>
      haystack.includes(entry.emotion.toLowerCase()) ||
      haystack.includes(entry.id.toLowerCase())
  );
  if (matched) return matched;
  return BENNIE_EMOTIONS_25[(bookNumber - 1) % BENNIE_EMOTIONS_25.length];
}

function buildSightWords(title: string, emotion: EmotionalLearningEntry): string[] {
  const baseWords = [
    "Bennie",
    "bow",
    "kind",
    "calm",
    "friend",
    "woods",
    emotion.emotion.toLowerCase(),
    "sparkle",
  ];
  const titleTokens = extractTitleKeyTerms(title);
  const combined = Array.from(new Set([...titleTokens.slice(0, 3), ...baseWords]));
  return combined.slice(0, 8);
}

export function validateAutonomousBookPackage(
  pkg: Omit<AutonomousBookPackage, "qaReport">
): CanonQaReport {
  const fullText = pkg.pages.map((p) => `${p.heading} ${p.bodyText}`).join(" ");
  const mainStoryText = pkg.pages
    .filter((p) => p.section === "Main Story")
    .map((p) => `${p.heading} ${p.bodyText}`)
    .join(" ")
    .toLowerCase();

  const countSection = (section: AutonomousBookPage["section"]) =>
    pkg.pages.filter((p) => p.section === section).length;

  const hasExact24Format =
    pkg.pages.length === 24 &&
    countSection("Title & Publishing") === 2 &&
    countSection("Main Story") === 6 &&
    countSection("Paws Page 1") === 1 &&
    countSection("Short Story 1") === 3 &&
    countSection("Short Story 2") === 3 &&
    countSection("Paws Page 2") === 1 &&
    countSection("Short Story 3") === 3 &&
    countSection("Whiskerly Woods Atlas") === 5;

  const hasBlueBow = /blue bow/i.test(fullText);
  const noRedViolation = !/\b(bright red|crimson|scarlet|blood red)\b/i.test(fullText);
  const allLocationsValid = pkg.pages.every((p) => Boolean(PIPELINE_LOCATION_BY_ID[p.locationId]));
  const validSiblingNames = new Set(BENNIE_SIBLINGS.map((s) => s.name));
  const validFriendNames = new Set(BENNIE_ANIMAL_FRIENDS_18.map((f) => f.name));
  const castValid =
    pkg.cast.siblings.every((s) => validSiblingNames.has(s)) &&
    pkg.cast.friends.every((f) => validFriendNames.has(f));

  const titleTerms = extractTitleKeyTerms(pkg.title);
  const plotAligned =
    titleTerms.length === 0 || titleTerms.every((term) => mainStoryText.includes(term));

  const atlasPages = pkg.pages.filter((p) => p.section === "Whiskerly Woods Atlas");
  const hasCustomEndingArt =
    atlasPages.length === 5 &&
    atlasPages.every((p) => p.artAsset.startsWith("/art/books/"));
  const hasAtlasMaps =
    atlasPages.length === 5 &&
    atlasPages.every(
      (p) => Boolean(p.mapSvg && p.mapSvg.includes("<svg")) || p.artAsset.startsWith("/art/books/")
    );

  const validKdpTrim =
    !/custom/i.test(pkg.kdpMetadata.trimSize) &&
    (/no bleed/i.test(pkg.kdpMetadata.trimSize) ||
      /8\.625\s*[×x]\s*(8\.75|11\.25)/i.test(pkg.kdpMetadata.trimSize));

  const kdpReady =
    pkg.kdpMetadata.keywords.length === 7 &&
    pkg.kdpMetadata.categories.length === 3 &&
    pkg.kdpMetadata.backCoverBlurb.length >= 80 &&
    validKdpTrim;

  const checks: CanonQaCheckResult[] = [
    {
      id: "exact-24-pages",
      label: "24-Page Standard Format (Main + 3 Short Stories + 2 Paws + 5p Atlas)",
      passed: hasExact24Format,
      detail: `Verified ${pkg.pages.length}/24 pages: 2 Title, 6 Main Story, 2 Paws Pages, 3×3 Short Stories, and 5-page Route Atlas.`,
    },
    {
      id: "atlas-map-plates",
      label: "5-Page Illustrated Route Atlas Maps",
      passed: hasAtlasMaps,
      detail: hasAtlasMaps
        ? hasCustomEndingArt
          ? "All 5 ending pages (Pages 20–24) include bespoke full-bleed watercolor storybook illustrations."
          : "All 5 Route Atlas pages include generated Whiskerly Woods trail maps plotted on fixed LOC-001–LOC-052 coordinates."
        : "One or more Route Atlas pages are missing an illustrated map or bespoke full-bleed illustration.",
    },
    {
      id: "central-plot-alignment",
      label: "Central Title Plot Alignment",
      passed: plotAligned,
      detail: plotAligned
        ? `Main Story directly centers on "${pkg.title}" (${titleTerms.join(", ") || pkg.theme}).`
        : `Main Story is missing central plot terms from "${pkg.title}".`,
    },
    {
      id: "magical-blue-bow",
      label: "Magical Blue Bow Emotional Arc",
      passed: hasBlueBow,
      detail: `Features Bennie's Magical Blue Bow expression (${pkg.emotion.blueBowExpression}).`,
    },
    {
      id: "no-red-rule",
      label: "Books Bible No-Red Palette Rule",
      passed: noRedViolation,
      detail: noRedViolation
        ? "Zero harsh red descriptors found; golden watercolor palette preserved."
        : "Harsh red color term detected — revise before publishing.",
    },
    {
      id: "fixed-world-geography",
      label: "Fixed Whiskerly Woods Geography (LOC-001–LOC-052)",
      passed: allLocationsValid,
      detail: `All 24 pages reference verified locations (${pkg.locations.startId} → ${pkg.locations.primaryId} → ${pkg.locations.celebrationId}).`,
    },
    {
      id: "official-character-canon",
      label: "Official 4 Siblings & 18 Friends Canon",
      passed: castValid,
      detail: `Verified cast: ${pkg.cast.siblings.join(", ")} + ${pkg.cast.friends.join(", ")}.`,
    },
    {
      id: "kdp-metadata-ready",
      label: "Amazon KDP Metadata & Print Trim Spec",
      passed: kdpReady,
      detail: validKdpTrim
        ? `${pkg.kdpMetadata.keywords.length} KDP keywords, ${pkg.kdpMetadata.categories.length} BISAC categories, and verified KDP trim spec (${pkg.kdpMetadata.trimSize}).`
        : `Selected print size (${pkg.kdpMetadata.trimSize}) is not a standard Amazon KDP trim — use 8.625×8.75 in or 8.625×11.25 in for KDP upload.`,
    },
  ];

  const passedCount = checks.filter((c) => c.passed).length;
  return {
    passedCount,
    totalCount: checks.length,
    readyForOwnerApproval: passedCount === checks.length,
    checks,
  };
}

export function generateAutonomousBookPackage(bookNumber: number): AutonomousBookPackage {
  const entry = BOOK_REGISTRY_250.find((b) => b.bookNumber === bookNumber);
  if (!entry) {
    throw new Error(`Book ${bookNumber} not found in BOOK_REGISTRY_250 (1–250).`);
  }

  const volume =
    BOOK_VOLUMES.find((v) => v.volumeNumber === entry.volumeNumber) ?? BOOK_VOLUMES[0];
  const bookCode = `BOOK-${String(entry.bookNumber).padStart(3, "0")}`;
  const emotion = pickEmotionForBook(entry.bookNumber, entry.title, entry.theme);
  const titleFocus = extractTitleFocus(entry.title);
  const isLostToy = entry.bookNumber === 1 || /\blost\s+toy\b/i.test(entry.title);

  const sibling1 = BENNIE_SIBLINGS[(entry.bookNumber - 1) % BENNIE_SIBLINGS.length];
  const sibling2 = BENNIE_SIBLINGS[entry.bookNumber % BENNIE_SIBLINGS.length];
  const friend1 =
    BENNIE_ANIMAL_FRIENDS_18[(entry.bookNumber - 1) % BENNIE_ANIMAL_FRIENDS_18.length];
  const friend2 =
    BENNIE_ANIMAL_FRIENDS_18[(entry.bookNumber + 4) % BENNIE_ANIMAL_FRIENDS_18.length];
  const friend3 =
    BENNIE_ANIMAL_FRIENDS_18[(entry.bookNumber + 9) % BENNIE_ANIMAL_FRIENDS_18.length];
  const worldCreature = WORLD_CREATURES[(entry.bookNumber - 1) % WORLD_CREATURES.length];

  const startLoc = PIPELINE_LOCATION_BY_ID["LOC-001"] ?? PIPELINE_LOCATIONS[0];
  const nonStartLocations = PIPELINE_LOCATIONS.filter((l) => l.id !== "LOC-001");
  const primaryLoc = nonStartLocations[(entry.bookNumber * 3) % nonStartLocations.length];
  const celebrationLoc = nonStartLocations[(entry.bookNumber * 7 + 5) % nonStartLocations.length];
  const companionLoc1 = nonStartLocations[(entry.bookNumber * 5 + 2) % nonStartLocations.length];
  const companionLoc2 = nonStartLocations[(entry.bookNumber * 11 + 3) % nonStartLocations.length];

  const routeStops: RouteAtlasStop[] = [
    startLoc,
    primaryLoc,
    companionLoc1,
    companionLoc2,
    celebrationLoc,
  ]
    .filter((loc, idx, arr) => arr.findIndex((x) => x.id === loc.id) === idx)
    .map((loc) => ({ id: loc.id, name: loc.name, x: loc.coords.x, y: loc.coords.y }));

  const sightWords = buildSightWords(entry.title, emotion);
  const art = (idx: number) => ART_PLATES[(entry.bookNumber + idx) % ART_PLATES.length];

  const mainStoryPages: AutonomousBookPage[] = isLostToy
    ? [
        {
          pageNumber: 3,
          section: "Main Story",
          heading: "The Missing Favorite Toy",
          bodyText: `Morning sunlight poured into ${startLoc.name}, but Bennie gasped — her favorite toy (her cozy little bear and rolling ball) was missing! She peeked under her patchwork quilt and beside the window seat, searching for the lost toy.`,
          illustrationPrompt: `Warm golden watercolor illustration of Bennie the black tuxedo cat searching her cozy cottage bedroom at ${startLoc.name}, sparkly sky-blue bow centered on her head.`,
          artAsset: "/art/bennie-bedroom-search.jpg",
          locationId: startLoc.id,
        },
        {
          pageNumber: 4,
          section: "Main Story",
          heading: "Big Feelings and a Glowing Blue Bow",
          bodyText: `When Bennie could not find the lost toy, a big wave of ${emotion.emotion.toLowerCase()} rose inside her chest. Her sparkly blue bow showed a ${emotion.blueBowExpression.toLowerCase()}. "${sibling1.name}, my toy is lost!" Bennie whispered softly.`,
          illustrationPrompt: `Expressive golden watercolor of Bennie touching her sparkly blue bow while ${sibling1.name} listens kindly beside the cottage door.`,
          artAsset: "/art/bennie-big-feelings.jpg",
          locationId: startLoc.id,
        },
        {
          pageNumber: 5,
          section: "Main Story",
          heading: "A Calm Breath Before Searching",
          bodyText: `${sibling1.name} and ${friend1.name} knelt beside Bennie on the sunny porch. Together they practiced a gentle 4-4-4 breath: breathe in for 4, hold for 4, breathe out for 4. ${emotion.copingStrategy} "Now let's retrace your steps to find the lost toy!"`,
          illustrationPrompt: `Peaceful watercolor porch scene with Bennie, ${sibling1.name}, and ${friend1.name} taking a calm breath surrounded by dappled golden light.`,
          artAsset: "/art/bennie-hello-friend.jpg",
          locationId: startLoc.id,
        },
        {
          pageNumber: 6,
          section: "Main Story",
          heading: `Clues Along ${primaryLoc.name}`,
          bodyText: `Following soft paw prints toward ${primaryLoc.name}, Bennie spotted ${friend2.name} waving near the ferns while tiny ${worldCreature.name.toLowerCase()} twinkled overhead. "I saw a little bear tumbling near the mossy tree roots!" cheered ${friend2.name}.`,
          illustrationPrompt: `Golden watercolor woodland trail at ${primaryLoc.name} with Bennie, ${friend1.name}, and ${friend2.name} following clues as ${worldCreature.name} glow softly.`,
          artAsset: "/art/bennie-woodland-tree-friends.jpg",
          locationId: primaryLoc.id,
        },
        {
          pageNumber: 7,
          section: "Main Story",
          heading: "Found at Last!",
          bodyText: `Right beside the sunlit clover at ${celebrationLoc.name}, Bennie spotted her lost toy peeking out safely from a cozy leaf pile! She scooped her little bear into a joyful hug as her sparkly blue bow shone bright sky-blue.`,
          illustrationPrompt: `Joyful watercolor spread of Bennie hugging her recovered little bear toy at ${celebrationLoc.name} while ${friend1.name} and ${friend2.name} celebrate.`,
          artAsset: "/art/bennie-sparkle-bear-hug.jpg",
          locationId: celebrationLoc.id,
        },
        {
          pageNumber: 8,
          section: "Main Story",
          heading: "Home Safe With a Grateful Heart",
          bodyText: `Walking home to ${startLoc.name} with her found toy tucked close, Bennie thanked ${sibling1.name}, ${friend1.name}, and ${friend2.name}. She smiled and said her affirmation out loud: "${emotion.affirmation}"`,
          illustrationPrompt: `Golden-hour watercolor walk back to ${startLoc.name} with Bennie holding her recovered toy and smiling warmly with her friends.`,
          artAsset: "/art/bennie-meadow-rainbow.jpg",
          locationId: startLoc.id,
        },
      ]
    : [
        {
          pageNumber: 3,
          section: "Main Story",
          heading: `A Morning Built Around ${entry.title}`,
          bodyText: `Morning sunlight poured across ${startLoc.name} as Bennie straightened her sparkly blue bow and gold pendant. Today was all about ${titleFocus}, and ${sibling1.name} walked beside her down the garden path.`,
          illustrationPrompt: `Warm golden watercolor illustration of Bennie at ${startLoc.name} starting an adventure centered on ${titleFocus}, with ${sibling1.name} smiling nearby.`,
          artAsset: art(2),
          locationId: startLoc.id,
        },
        {
          pageNumber: 4,
          section: "Main Story",
          heading: `A Tricky Moment With ${titleFocus}`,
          bodyText: `At ${primaryLoc.name}, ${titleFocus} turned out trickier than Bennie expected! A wave of ${emotion.emotion.toLowerCase()} bubbled up as Bennie tried to navigate ${entry.theme.toLowerCase()}.`,
          illustrationPrompt: `Expressive storybook watercolor of Bennie at ${primaryLoc.name} experiencing ${emotion.emotion} during ${titleFocus}, her blue bow showing: ${emotion.blueBowExpression}.`,
          artAsset: "/art/bennie-big-feelings.jpg",
          locationId: primaryLoc.id,
        },
        {
          pageNumber: 5,
          section: "Main Story",
          heading: "Listening to the Magical Blue Bow",
          bodyText: `Bennie touched her sparkly blue bow — it showed a ${emotion.blueBowExpression.toLowerCase()}. ${friend1.name} sat beside her for a calm 4-4-4 breath. ${emotion.copingStrategy}`,
          illustrationPrompt: `Peaceful watercolor of Bennie and ${friend1.name} breathing calmly together at ${primaryLoc.name} as sky-blue sparkles swirl around Bennie's bow.`,
          artAsset: art(3),
          locationId: primaryLoc.id,
        },
        {
          pageNumber: 6,
          section: "Main Story",
          heading: `Teamwork for ${titleFocus}`,
          bodyText: `${friend2.name} hurried along the trail with a bright idea for ${titleFocus}, while ${worldCreature.name.toLowerCase()} danced overhead. Together, Bennie, ${sibling1.name}, ${friend1.name}, and ${friend2.name} tried one kind new step.`,
          illustrationPrompt: `Joyful watercolor spread of Bennie, ${sibling1.name}, ${friend1.name}, and ${friend2.name} working together on ${titleFocus} at ${primaryLoc.name}.`,
          artAsset: art(4),
          locationId: primaryLoc.id,
        },
        {
          pageNumber: 7,
          section: "Main Story",
          heading: `Celebrating ${titleFocus} at ${celebrationLoc.name}`,
          bodyText: `At ${celebrationLoc.name}, ${titleFocus} came together in the sweetest way! ${sibling2.name} cheered as Bennie's sparkly blue bow glowed bright and steady with warm sky-blue light.`,
          illustrationPrompt: `Festive golden watercolor celebration of ${titleFocus} at ${celebrationLoc.name} with Bennie, siblings, and woodland friends.`,
          artAsset: art(5),
          locationId: celebrationLoc.id,
        },
        {
          pageNumber: 8,
          section: "Main Story",
          heading: "Bennie's Heart Lesson",
          bodyText: `Walking home to ${startLoc.name} under honey-gold skies, Bennie hugged her friends for helping with ${titleFocus}. She whispered her affirmation: "${emotion.affirmation}"`,
          illustrationPrompt: `Serene golden-hour watercolor walk back to ${startLoc.name} with Bennie smiling beneath twinkling ${worldCreature.name}.`,
          artAsset: art(6),
          locationId: startLoc.id,
        },
      ];

  const pages: AutonomousBookPage[] = [
    // Pages 1-2: Title and publishing pages (2p)
    {
      pageNumber: 1,
      section: "Title & Publishing",
      heading: entry.title,
      bodyText: `Book ${String(entry.bookNumber).padStart(3, "0")} in the Bennie the Cat Series · Volume ${entry.volumeNumber}: ${volume.theme} · Written by Josie M. Morris · Bennie the Cat Media Co.`,
      illustrationPrompt: `Golden watercolor title page for "${entry.title}" starring Bennie the tuxedo cat with her centered sparkly blue bow and gold pendant.`,
      artAsset: isLostToy ? "/art/bennie-lost-toy-cover.jpg" : art(0),
      locationId: startLoc.id,
    },
    {
      pageNumber: 2,
      section: "Title & Publishing",
      heading: "Copyright, Dedication & Bookplate",
      bodyText: `© Bennie the Cat Media Co. / Josie M. Morris. All rights reserved. This Book Belongs To: __________________________. Dedicated to every child learning kindness, courage, and big-feeling calm in Whiskerly Woods.`,
      illustrationPrompt: `Watercolor rainbow path bookplate and copyright parchment ribbon framed with bluebells and daisies.`,
      artAsset: "/art/bennie-rainbow-mural.jpg",
      locationId: startLoc.id,
    },
    // Pages 3-8: Main story (6p)
    ...mainStoryPages,
    // Page 9: Paws Page 1 (1p)
    {
      pageNumber: 9,
      section: "Paws Page 1",
      heading: `Bennie's Paws Page: ${emotion.emotion}`,
      bodyText: `Blue Bow Clue: ${emotion.blueBowExpression}. Activity: ${emotion.pawsPageActivity} Try Bennie's coping tip: ${emotion.copingStrategy}`,
      illustrationPrompt: `Interactive watercolor activity sheet with Bennie's sparkly blue bow badge and cozy drawing space.`,
      artAsset: "/art/bennie-rainbow-crayons.jpg",
      locationId: primaryLoc.id,
    },
    // Pages 10-12: Short story 1 (3p)
    {
      pageNumber: 10,
      section: "Short Story 1",
      heading: `Mini Tale 1: ${sibling1.name}'s Woodland Discovery`,
      bodyText: `On a breezy afternoon near ${companionLoc1.name}, ${sibling1.name} invited Bennie to spot glowing ${worldCreature.name.toLowerCase()} hiding along the mossy stones.`,
      illustrationPrompt: `Warm watercolor companion story opening at ${companionLoc1.name} with Bennie and ${sibling1.name}.`,
      artAsset: art(7),
      locationId: companionLoc1.id,
    },
    {
      pageNumber: 11,
      section: "Short Story 1",
      heading: "Taking Turns on the Path",
      bodyText: `When both kittens wanted to peek first, Bennie remembered her calm breath and smiled. "Let's count to three and look together!" she purred kindly.`,
      illustrationPrompt: `Gentle watercolor of Bennie and ${sibling1.name} sharing a sunny woodland lookout at ${companionLoc1.name}.`,
      artAsset: art(8),
      locationId: companionLoc1.id,
    },
    {
      pageNumber: 12,
      section: "Short Story 1",
      heading: "A Shared Smile",
      bodyText: `Sharing the view made the ${worldCreature.name.toLowerCase()} sparkle twice as bright! Bennie and ${sibling1.name} skipped home laughing hand in paw.`,
      illustrationPrompt: `Joyful watercolor ending of Short Story 1 with Bennie and ${sibling1.name} waving beneath golden trees.`,
      artAsset: art(9),
      locationId: startLoc.id,
    },
    // Pages 13-15: Short story 2 (3p)
    {
      pageNumber: 13,
      section: "Short Story 2",
      heading: `Mini Tale 2: Helping ${friend1.name}`,
      bodyText: `At ${companionLoc2.name}, ${friend1.name} was carrying a heavy basket of woodland berries for afternoon tea. Bennie trotted right over with her sparkly blue bow bobbing.`,
      illustrationPrompt: `Cozy watercolor scene at ${companionLoc2.name} with Bennie offering a helping paw to ${friend1.name}.`,
      artAsset: "/art/bennie-garden-friends.jpg",
      locationId: companionLoc2.id,
    },
    {
      pageNumber: 14,
      section: "Short Story 2",
      heading: "Many Paws Make Light Work",
      bodyText: `${friend3.name} joined them on the trail, humming a cheerful Whiskerly Woods tune as they carried the basket safely across the sunlit meadow.`,
      illustrationPrompt: `Playful watercolor of Bennie, ${friend1.name}, and ${friend3.name} walking together across a golden meadow.`,
      artAsset: art(10),
      locationId: companionLoc2.id,
    },
    {
      pageNumber: 15,
      section: "Short Story 2",
      heading: "Warm Tea & Thank-Yous",
      bodyText: `Everyone poured honey-berry tea and shared warm thank-yous. Helping a friend always made Bennie's heart feel cozy and bright.`,
      illustrationPrompt: `Festive watercolor tea picnic with Bennie, ${friend1.name}, and ${friend3.name} smiling together.`,
      artAsset: "/art/bennie-surprise-party.jpg",
      locationId: celebrationLoc.id,
    },
    // Page 16: Paws Page 2 (1p)
    {
      pageNumber: 16,
      section: "Paws Page 2",
      heading: "Read-Aloud Sight Words & Phonics",
      bodyText: `Tap and read these story words aloud: ${sightWords.join(" · ")}. Can you find each word inside "${entry.title}" and trace your favorite one?`,
      illustrationPrompt: `Playful watercolor stepping-stones phonics path across a sunny meadow with Bennie hopping happily.`,
      artAsset: "/art/bennie-meadow-rainbow.jpg",
      locationId: startLoc.id,
    },
    // Pages 17-19: Short story 3 (3p)
    {
      pageNumber: 17,
      section: "Short Story 3",
      heading: `Mini Tale 3: ${sibling2.name}'s Cozy Campfire Song`,
      bodyText: `As twilight painted ${celebrationLoc.name} in warm amber and gold, ${sibling2.name} gathered Bennie and ${friend2.name} around the glowing lantern ring.`,
      illustrationPrompt: `Twilight golden watercolor lantern gathering at ${celebrationLoc.name} with Bennie, ${sibling2.name}, and ${friend2.name}.`,
      artAsset: "/art/bennie-campfire-party.jpg",
      locationId: celebrationLoc.id,
    },
    {
      pageNumber: 18,
      section: "Short Story 3",
      heading: "Braving a New Verse",
      bodyText: `Bennie felt a tiny flutter before singing her brand-new verse, so she took one slow breath and sang with a steady, joyful voice!`,
      illustrationPrompt: `Heartwarming watercolor of Bennie singing happily beside golden lanterns while woodland friends clap along.`,
      artAsset: "/art/bennie-morning-joy.jpg",
      locationId: celebrationLoc.id,
    },
    {
      pageNumber: 19,
      section: "Short Story 3",
      heading: "Starlight Cheers in Whiskerly Woods",
      bodyText: `Everyone clapped as ${worldCreature.name.toLowerCase()} twinkled like tiny stars overhead. Trying something new felt wonderful with friends cheering you on!`,
      illustrationPrompt: `Magical watercolor starlight ending with Bennie and her friends smiling warmly under glowing ${worldCreature.name}.`,
      artAsset: art(11),
      locationId: celebrationLoc.id,
    },
    // Pages 20-24: Five-page Whiskerly Woods Route Atlas (5p)
    {
      pageNumber: 20,
      section: "Whiskerly Woods Atlas",
      heading: "Atlas Page 1 — Welcome to Whiskerly Woods",
      bodyText: `Every Bennie the Cat story takes place on the same fixed map of 52 permanent landmarks (LOC-001 to LOC-052). Trace Bennie's route for "${entry.title}" across the next four atlas pages!`,
      illustrationPrompt: `Golden watercolor illustrated overview map of Whiskerly Woods showing winding trails and cozy cottages.`,
      artAsset: "/art/bennie-clouds-banner.jpg",
      locationId: startLoc.id,
      mapSvg: buildWhiskerlyRouteMapSvg(routeStops, startLoc.id, `Whiskerly Woods Atlas · ${entry.title}`),
    },
    {
      pageNumber: 21,
      section: "Whiskerly Woods Atlas",
      heading: `Atlas Page 2 — Starting Stop: ${startLoc.name} (${startLoc.id})`,
      bodyText: `Begin your finger-trace at ${startLoc.name} (${startLoc.id}), where Bennie, ${sibling1.name}, and ${sibling2.name} start each adventure with a kind heart and sparkly blue bow.`,
      illustrationPrompt: `Illustrated watercolor map inset highlighting ${startLoc.name} (${startLoc.id}) with a dotted golden trail marker.`,
      artAsset: "/art/bennie-bedroom-search.jpg",
      locationId: startLoc.id,
      mapSvg: buildWhiskerlyRouteMapSvg(routeStops, startLoc.id, `Stop 1: ${startLoc.id} · ${startLoc.name}`),
    },
    {
      pageNumber: 22,
      section: "Whiskerly Woods Atlas",
      heading: `Atlas Page 3 — Main Trail Stop: ${primaryLoc.name} (${primaryLoc.id})`,
      bodyText: isLostToy
        ? `Follow the sunlit path from ${startLoc.name} to ${primaryLoc.name} (${primaryLoc.id}), where Bennie and ${friend1.name} followed clues with ${friend2.name} to search for the lost toy.`
        : `Follow the sunlit path to ${primaryLoc.name} (${primaryLoc.id}), where Bennie met ${friend1.name} and ${friend2.name} to work through ${emotion.emotion.toLowerCase()} during ${titleFocus}.`,
      illustrationPrompt: `Illustrated watercolor map inset highlighting ${primaryLoc.name} (${primaryLoc.id}) with tiny paw-print trail markers.`,
      artAsset: "/art/bennie-woodland-tree-friends.jpg",
      locationId: primaryLoc.id,
      mapSvg: buildWhiskerlyRouteMapSvg(routeStops, primaryLoc.id, `Stop 2: ${primaryLoc.id} · ${primaryLoc.name}`),
    },
    {
      pageNumber: 23,
      section: "Whiskerly Woods Atlas",
      heading: `Atlas Page 4 — Companion Stops: ${companionLoc1.id} & ${companionLoc2.id}`,
      bodyText: `Spot where Bennie's mini tales happened: ${companionLoc1.name} (${companionLoc1.id}), ${companionLoc2.name} (${companionLoc2.id}), and the celebration clearing at ${celebrationLoc.name} (${celebrationLoc.id}).`,
      illustrationPrompt: `Illustrated watercolor map spread connecting ${companionLoc1.name}, ${companionLoc2.name}, and ${celebrationLoc.name}.`,
      artAsset: "/art/bennie-garden-friends.jpg",
      locationId: companionLoc1.id,
      mapSvg: buildWhiskerlyRouteMapSvg(routeStops, companionLoc1.id, `Companion Stops: ${companionLoc1.id} & ${companionLoc2.id}`),
    },
    {
      pageNumber: 24,
      section: "Whiskerly Woods Atlas",
      heading: "Atlas Page 5 — Grown-Up Guide & Next Book Trail",
      bodyText: `Route Summary: ${[...routeStops.map((s) => s.id), startLoc.id].join(" → ")}. Ask your child: "How did Bennie's blue bow help with ${emotion.emotion.toLowerCase()}?" Next adventure: Book ${String(Math.min(entry.bookNumber + 1, 250)).padStart(3, "0")} at Bennie the Cat Media Co.!`,
      illustrationPrompt: `Cozy watercolor back-of-atlas compass rose and Grown-Up reflection box with Bennie waving goodbye.`,
      artAsset: "/art/bennie-sparkle-bear-hug.jpg",
      locationId: celebrationLoc.id,
      mapSvg: buildWhiskerlyRouteMapSvg(
        routeStops,
        celebrationLoc.id,
        `Full Loop: ${[...routeStops.map((s) => s.id), startLoc.id].join(" → ")}`
      ),
    },
  ];

  const featuredOverrides =
    FEATURED_GEMINI_STORY_PAGES[entry.bookNumber] ??
    VOLUME1_GEMINI_STORY_PAGES[entry.bookNumber];
  const resolvedPages: AutonomousBookPage[] = featuredOverrides
    ? pages.map((page) => {
        const override = featuredOverrides[page.pageNumber];
        return override
          ? {
              ...page,
              heading: override.heading,
              bodyText: override.bodyText,
              illustrationPrompt: override.illustrationPrompt ?? page.illustrationPrompt,
              artAsset: override.artAsset ?? page.artAsset,
              mapSvg: override.clearMapSvg ? undefined : page.mapSvg,
            }
          : page;
      })
    : pages;

  const kdpMetadata: KdpMetadataPackage = {
    bookCode,
    bookNumber: entry.bookNumber,
    volumeNumber: entry.volumeNumber,
    title: entry.title,
    subtitle: `A Whiskerly Woods Storybook About ${entry.theme} (Bennie the Cat Book ${entry.bookNumber})`,
    seriesName: "Bennie the Cat",
    author: "Josie M. Morris",
    publisher: "Bennie the Cat Media Co.",
    ageRange: "4–8 years",
    gradeRange: "Preschool – Grade 3",
    trimSize: "8.5 × 8.5 in (Premium Color, No Bleed — 0.55 in safe margins)",
    interiorType: "Premium Color Interior with White Paper",
    pageCount: 24,
    paperbackPriceUsd: 12.99,
    ebookPriceUsd: 3.99,
    backCoverBlurb: `Join Bennie the Cat in ${entry.title}! When ${titleFocus} at ${primaryLoc.name} brings big feelings of ${emotion.emotion.toLowerCase()}, Bennie's sparkly blue bow helps her pause, breathe, and team up with ${sibling1.name}, ${friend1.name}, and ${friend2.name}. Includes the main story, 3 companion mini tales, 2 interactive Paws Pages, and a 5-page Whiskerly Woods Route Atlas for ages 4–8.`,
    keywords: [
      `children picture book cat ${emotion.emotion.toLowerCase()}`,
      "emotional learning sel books ages 4 8",
      `bennie the cat ${entry.theme.toLowerCase().slice(0, 28)}`.trim(),
      "calm down breathing book for kids",
      "watercolor woodland animals bedtime story",
      "early reader sight words preschool book",
      "kindness friendship storybook gift",
    ],
    categories: [
      "Children's Books > Growing Up & Facts of Life > Emotions & Feelings",
      "Children's Books > Animals > Cats",
      "Children's Books > Growing Up & Facts of Life > Friendship, Social Skills & School Life",
    ],
  };

  const draftWithoutQa: Omit<AutonomousBookPackage, "qaReport"> = {
    bookNumber: entry.bookNumber,
    bookCode,
    title: entry.title,
    theme: entry.theme,
    volumeNumber: entry.volumeNumber,
    volumeTheme: volume.theme,
    generatedAtIso: new Date().toISOString(),
    emotion,
    cast: {
      hero: "Bennie the Cat",
      siblings: [sibling1.name, sibling2.name],
      friends: [friend1.name, friend2.name, friend3.name],
      worldCreature: worldCreature.name,
    },
    locations: {
      startId: startLoc.id,
      primaryId: primaryLoc.id,
      celebrationId: celebrationLoc.id,
    },
    routeStops,
    sightWords,
    pages: resolvedPages,
    kdpMetadata,
  };

  return {
    ...draftWithoutQa,
    qaReport: validateAutonomousBookPackage(draftWithoutQa),
  };
}

export function formatBookPackageMarkdown(pkg: AutonomousBookPackage): string {
  const lines: string[] = [
    `# ${pkg.bookCode}: ${pkg.title}`,
    `**Author:** ${pkg.kdpMetadata.author} | **Series:** ${pkg.kdpMetadata.seriesName} (Volume ${pkg.volumeNumber}: ${pkg.volumeTheme})`,
    `**Emotional Focus:** ${pkg.emotion.emotion} (Blue Bow: ${pkg.emotion.blueBowExpression})`,
    `**Canon QA:** ${pkg.qaReport.passedCount}/${pkg.qaReport.totalCount} checks passed (${pkg.qaReport.readyForOwnerApproval ? "READY FOR OWNER APPROVAL" : "NEEDS REVIEW"})`,
    "",
    "## Amazon KDP Metadata",
    `- **Title:** ${pkg.kdpMetadata.title}`,
    `- **Subtitle:** ${pkg.kdpMetadata.subtitle}`,
    `- **Age / Grade:** ${pkg.kdpMetadata.ageRange} (${pkg.kdpMetadata.gradeRange})`,
    `- **Print Spec:** ${pkg.kdpMetadata.trimSize} · ${pkg.kdpMetadata.pageCount} pages · ${pkg.kdpMetadata.interiorType}`,
    `- **Suggested Pricing:** $${pkg.kdpMetadata.paperbackPriceUsd.toFixed(2)} Paperback / $${pkg.kdpMetadata.ebookPriceUsd.toFixed(2)} Kindle eBook`,
    "",
    "### Back-Cover Description",
    `> ${pkg.kdpMetadata.backCoverBlurb}`,
    "",
    "### 7 KDP Keywords",
    ...pkg.kdpMetadata.keywords.map((kw, i) => `${i + 1}. \`${kw}\``),
    "",
    "### 3 KDP Categories",
    ...pkg.kdpMetadata.categories.map((cat, i) => `${i + 1}. ${cat}`),
    "",
    "## 24-Page Interior Manuscript & Illustration Briefs",
  ];

  for (const page of pkg.pages) {
    lines.push(
      `### Page ${page.pageNumber} — ${page.heading} (${page.section} · ${page.locationId})`,
      page.bodyText,
      `*Illustration Prompt:* ${page.illustrationPrompt}`,
      ""
    );
  }

  return lines.join("\n");
}
