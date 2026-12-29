import {
  BENNIE_ANIMAL_FRIENDS_18,
  BENNIE_SIBLINGS,
  WORLD_CREATURES,
} from "./characters";
import { BENNIE_EMOTIONS_25 } from "./emotions";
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
    | "Front Matter"
    | "Bookplate"
    | "Main Story"
    | "SEL & Paws Page"
    | "Phonics & Sight Words"
    | "Back Matter";
  heading: string;
  bodyText: string;
  illustrationPrompt: string;
  artAsset: string;
  locationId: string;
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
  sightWords: string[];
  pages: AutonomousBookPage[];
  kdpMetadata: KdpMetadataPackage;
  qaReport: CanonQaReport;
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
  const titleTokens = title
    .replace(/[^a-zA-Z\s]/g, "")
    .split(/\s+/)
    .map((w) => w.toLowerCase())
    .filter((w) => w.length >= 3 && !["the", "and", "for", "with", "bennie"].includes(w));
  const combined = Array.from(new Set([...titleTokens.slice(0, 3), ...baseWords]));
  return combined.slice(0, 8);
}

export function validateAutonomousBookPackage(
  pkg: Omit<AutonomousBookPackage, "qaReport">
): CanonQaReport {
  const fullText = pkg.pages.map((p) => `${p.heading} ${p.bodyText}`).join(" ");
  const has24Pages = pkg.pages.length === 24;
  const hasBlueBow = /blue bow/i.test(fullText);
  const noRedViolation = !/\b(bright red|crimson|scarlet|blood red)\b/i.test(fullText);
  const allLocationsValid = pkg.pages.every((p) => Boolean(PIPELINE_LOCATION_BY_ID[p.locationId]));
  const validSiblingNames = new Set(BENNIE_SIBLINGS.map((s) => s.name));
  const validFriendNames = new Set(BENNIE_ANIMAL_FRIENDS_18.map((f) => f.name));
  const castValid =
    pkg.cast.siblings.every((s) => validSiblingNames.has(s)) &&
    pkg.cast.friends.every((f) => validFriendNames.has(f));
  const kdpReady =
    pkg.kdpMetadata.keywords.length === 7 &&
    pkg.kdpMetadata.categories.length === 3 &&
    pkg.kdpMetadata.backCoverBlurb.length >= 80;

  const checks: CanonQaCheckResult[] = [
    {
      id: "exact-24-pages",
      label: "24-Page KDP Minimum Layout",
      passed: has24Pages,
      detail: `Generated ${pkg.pages.length}/24 interior pages for Amazon KDP Premium Color.`,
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
      label: "Amazon KDP Metadata Package",
      passed: kdpReady,
      detail: `${pkg.kdpMetadata.keywords.length} KDP keywords, ${pkg.kdpMetadata.categories.length} BISAC categories, and back-cover blurb ready.`,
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

  const sibling1 = BENNIE_SIBLINGS[(entry.bookNumber - 1) % BENNIE_SIBLINGS.length];
  const sibling2 = BENNIE_SIBLINGS[entry.bookNumber % BENNIE_SIBLINGS.length];
  const friend1 =
    BENNIE_ANIMAL_FRIENDS_18[(entry.bookNumber - 1) % BENNIE_ANIMAL_FRIENDS_18.length];
  const friend2 =
    BENNIE_ANIMAL_FRIENDS_18[(entry.bookNumber + 4) % BENNIE_ANIMAL_FRIENDS_18.length];
  const worldCreature = WORLD_CREATURES[(entry.bookNumber - 1) % WORLD_CREATURES.length];

  const startLoc = PIPELINE_LOCATION_BY_ID["LOC-001"] ?? PIPELINE_LOCATIONS[0];
  const nonStartLocations = PIPELINE_LOCATIONS.filter((l) => l.id !== "LOC-001");
  const primaryLoc = nonStartLocations[(entry.bookNumber * 3) % nonStartLocations.length];
  const celebrationLoc = nonStartLocations[(entry.bookNumber * 7 + 5) % nonStartLocations.length];

  const sightWords = buildSightWords(entry.title, emotion);
  const art = (idx: number) => ART_PLATES[(entry.bookNumber + idx) % ART_PLATES.length];

  const storyBeats: Array<{ heading: string; text: string; loc: WorldLocation; prompt: string }> = [
    {
      heading: "A Sunlit Morning in Whiskerly Woods",
      loc: startLoc,
      text: `Morning sunlight poured across ${startLoc.name} as Bennie straightened her sparkly blue bow and gold pendant. Today's adventure — ${entry.title} — was about to begin!`,
      prompt: `Warm golden watercolor illustration of Bennie the black tuxedo cat at ${startLoc.name}, sparkly sky-blue bow centered on her head, gentle morning light.`,
    },
    {
      heading: "A Moment With Her Siblings",
      loc: startLoc,
      text: `${sibling1.name} and ${sibling2.name} greeted Bennie by the garden gate. "Whatever happens today," said ${sibling1.name}, "we are right here beside you."`,
      prompt: `Watercolor cottage garden scene with Bennie alongside ${sibling1.name} and ${sibling2.name} in warm honey-gold sunlight.`,
    },
    {
      heading: "Setting Out Along the Trail",
      loc: primaryLoc,
      text: `With paws stepping softly on the woodland path, Bennie headed toward ${primaryLoc.name}. Tiny ${worldCreature.name.toLowerCase()} danced softly along the ferns.`,
      prompt: `Golden watercolor woodland path leading to ${primaryLoc.name} with Bennie walking cheerfully and ${worldCreature.name} glowing in the background.`,
    },
    {
      heading: "A Surprise Along the Way",
      loc: primaryLoc,
      text: `When Bennie arrived at ${primaryLoc.name}, something unexpected happened connected to ${entry.theme.toLowerCase()}. Bennie paused and felt a wave of ${emotion.emotion.toLowerCase()} rise inside her chest.`,
      prompt: `Expressive storybook watercolor of Bennie at ${primaryLoc.name} experiencing ${emotion.emotion}, her blue bow showing: ${emotion.blueBowExpression}.`,
    },
    {
      heading: "Noticing the Magical Blue Bow",
      loc: primaryLoc,
      text: `Bennie touched her sparkly blue bow — it showed a ${emotion.blueBowExpression.toLowerCase()}. "My bow is helping me notice my ${emotion.emotion.toLowerCase()}," she whispered softly.`,
      prompt: `Close-up golden watercolor of Bennie gently touching her sparkly blue bow with soft sky-blue magic sparkles around her.`,
    },
    {
      heading: `Meeting ${friend1.name}`,
      loc: primaryLoc,
      text: `Just then, ${friend1.name} hurried over with a warm smile. "Hi Bennie! Would you like a friend to sit with you while we figure this out together?"`,
      prompt: `Warm watercolor scene of Bennie and ${friend1.name} sitting together on mossy grass in Whiskerly Woods.`,
    },
    {
      heading: "Taking a Calm 4-4-4 Breath",
      loc: primaryLoc,
      text: `Together they practiced Bennie's calm breath: breathe in slowly for 4, hold softly for 4, and breathe out gently for 4. ${emotion.copingStrategy}`,
      prompt: `Peaceful watercolor illustration of Bennie and ${friend1.name} breathing calmly beneath dappled golden tree leaves.`,
    },
    {
      heading: `${friend2.name} Joins the Team`,
      loc: primaryLoc,
      text: `${friend2.name} arrived along the trail with a clever idea. "When friends listen and work together," ${friend2.name} cheered, "even tricky moments feel lighter!"`,
      prompt: `Joyful watercolor spread of Bennie, ${friend1.name}, and ${friend2.name} planning together in ${primaryLoc.name}.`,
    },
    {
      heading: "Trying a Kind New Step",
      loc: primaryLoc,
      text: `Bennie took one brave, gentle step forward. She repeated her Blue Bow affirmation out loud: "${emotion.affirmation}"`,
      prompt: `Uplifting watercolor illustration of Bennie smiling bravely with a soft glowing blue bow as her friends cheer her on.`,
    },
    {
      heading: "Working Side by Side",
      loc: celebrationLoc,
      text: `Along the path to ${celebrationLoc.name}, Bennie, ${sibling1.name}, ${friend1.name}, and ${friend2.name} shared laughs, kind words, and helping paws.`,
      prompt: `Panoramic golden watercolor of Bennie and woodland friends walking together toward ${celebrationLoc.name}.`,
    },
    {
      heading: "A Sparkle of Discovery",
      loc: celebrationLoc,
      text: `Right at ${celebrationLoc.name}, everything came together in the sweetest way. Bennie realized how much she had grown through ${entry.theme.toLowerCase()}.`,
      prompt: `Magical watercolor scene at ${celebrationLoc.name} filled with sunlit blooms, warm amber lanterns, and ${worldCreature.name}.`,
    },
    {
      heading: "Celebrating Kindness Together",
      loc: celebrationLoc,
      text: `${sibling2.name} brought cozy treats while everyone cheered. Bennie's sparkly blue bow shone bright and steady with warm sky-blue light!`,
      prompt: `Festive watercolor celebration at ${celebrationLoc.name} with Bennie, siblings, and woodland friends sharing smiles.`,
    },
    {
      heading: "Saying Thank You",
      loc: celebrationLoc,
      text: `"Thank you for helping me today," Bennie purred, giving ${friend1.name} and ${friend2.name} a big, grateful hug beneath the golden trees.`,
      prompt: `Tender watercolor hug between Bennie and her animal friends under warm afternoon woodland light.`,
    },
    {
      heading: "Walking Home Under Golden Skies",
      loc: startLoc,
      text: `As the afternoon turned honey-gold, Bennie walked back to ${startLoc.name} with ${sibling1.name} and ${sibling2.name}, watching ${worldCreature.name.toLowerCase()} twinkle overhead.`,
      prompt: `Golden-hour watercolor path back to ${startLoc.name} with glowing ${worldCreature.name} and warm cottage windows.`,
    },
    {
      heading: "Cozy Reflections at Home",
      loc: startLoc,
      text: `Back inside her cozy cottage, Bennie tucked Sparkle Bear close. She knew that every feeling — including ${emotion.emotion.toLowerCase()} — had a safe place in her heart.`,
      prompt: `Cozy golden watercolor bedroom scene with Bennie hugging Sparkle Bear while her blue bow sparkles softly.`,
    },
    {
      heading: "Bennie's Heart Lesson",
      loc: startLoc,
      text: `"${emotion.affirmation}" Bennie smiled at the stars outside her window, ready for tomorrow's adventure in Whiskerly Woods.`,
      prompt: `Serene storybook watercolor ending page of Bennie looking out her cottage window at twinkling stars over Whiskerly Woods.`,
    },
  ];

  const pages: AutonomousBookPage[] = [
    {
      pageNumber: 1,
      section: "Front Matter",
      heading: entry.title,
      bodyText: `Book ${String(entry.bookNumber).padStart(3, "0")} in the Bennie the Cat Series · Volume ${entry.volumeNumber}: ${volume.theme} · Written by Josie M. Morris`,
      illustrationPrompt: `Full-bleed golden watercolor title page for "${entry.title}" starring Bennie the tuxedo cat with her centered sparkly blue bow and gold pendant.`,
      artAsset: art(0),
      locationId: startLoc.id,
    },
    {
      pageNumber: 2,
      section: "Front Matter",
      heading: "Copyright & Dedication",
      bodyText: `© Bennie the Cat Media Co. / Josie M. Morris. All rights reserved. Dedicated to every child learning that big feelings, kindness, and curiosity belong in Whiskerly Woods.`,
      illustrationPrompt: `Delicate watercolor border of bluebells, daisies, and tiny golden stars framing the copyright and dedication text.`,
      artAsset: art(1),
      locationId: startLoc.id,
    },
    {
      pageNumber: 3,
      section: "Bookplate",
      heading: "This Book Belongs To",
      bodyText: `This Bennie the Cat storybook belongs to: __________________________. May your heart stay kind and your imagination sparkle bright!`,
      illustrationPrompt: `Watercolor rainbow path nameplate where Bennie waves beside a blank parchment ribbon for a child's name.`,
      artAsset: "/art/bennie-rainbow-mural.jpg",
      locationId: startLoc.id,
    },
    ...storyBeats.map((beat, idx): AutonomousBookPage => ({
      pageNumber: 4 + idx,
      section: "Main Story",
      heading: beat.heading,
      bodyText: beat.text,
      illustrationPrompt: beat.prompt,
      artAsset: art(idx + 2),
      locationId: beat.loc.id,
    })),
    {
      pageNumber: 20,
      section: "SEL & Paws Page",
      heading: `Bennie's Paws Page: ${emotion.emotion}`,
      bodyText: `Blue Bow Clue: ${emotion.blueBowExpression}. Activity: ${emotion.pawsPageActivity} Try Bennie's coping tip: ${emotion.copingStrategy}`,
      illustrationPrompt: `Interactive watercolor activity sheet with Bennie's blue bow badge and space for children to draw or trace.`,
      artAsset: "/art/bennie-big-feelings.jpg",
      locationId: primaryLoc.id,
    },
    {
      pageNumber: 21,
      section: "SEL & Paws Page",
      heading: "Draw Your Whiskerly Woods Moment",
      bodyText: `Draw yourself visiting ${primaryLoc.name} with Bennie, ${friend1.name}, and ${friend2.name}! What color sparkles around your favorite feeling today?`,
      illustrationPrompt: `Open cream watercolor sketchbook frame with Bennie holding colorful crayons in the bottom corner.`,
      artAsset: "/art/bennie-rainbow-crayons.jpg",
      locationId: primaryLoc.id,
    },
    {
      pageNumber: 22,
      section: "Phonics & Sight Words",
      heading: "Read-Aloud Sight Words & Phonics",
      bodyText: `Practice reading these story words aloud together: ${sightWords.join(" · ")}. Point to each word as you spot it inside ${entry.title}!`,
      illustrationPrompt: `Playful watercolor word-stepping-stones path across a sunny meadow with Bennie hopping from stone to stone.`,
      artAsset: "/art/bennie-meadow-rainbow.jpg",
      locationId: startLoc.id,
    },
    {
      pageNumber: 23,
      section: "Back Matter",
      heading: "Grown-Up & Teacher Discussion Guide",
      bodyText: `1. What helped Bennie notice her ${emotion.emotion.toLowerCase()}? 2. How did ${friend1.name} and ${friend2.name} show kindness? 3. Practice Bennie's affirmation together: "${emotion.affirmation}"`,
      illustrationPrompt: `Warm parchment note card framed with woodland leaves and fireflies for parents and teachers.`,
      artAsset: "/art/bennie-garden-friends.jpg",
      locationId: startLoc.id,
    },
    {
      pageNumber: 24,
      section: "Back Matter",
      heading: "Explore Whiskerly Woods Online",
      bodyText: `Follow Bennie's fixed World Atlas (${startLoc.id} → ${primaryLoc.id} → ${celebrationLoc.id}), play interactive Phonics & Feelings games, and collect free printables at Bennie the Cat Media Co. Next up: Book ${String(Math.min(entry.bookNumber + 1, 250)).padStart(3, "0")}!`,
      illustrationPrompt: `Mini golden watercolor Whiskerly Woods map showing ${startLoc.name}, ${primaryLoc.name}, and ${celebrationLoc.name} with Bennie waving goodbye.`,
      artAsset: "/art/bennie-campfire-party.jpg",
      locationId: celebrationLoc.id,
    },
  ];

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
    trimSize: "8.5 x 8.5 in (Premium Color, Bleed)",
    interiorType: "Premium Color Interior with White Paper",
    pageCount: 24,
    paperbackPriceUsd: 12.99,
    ebookPriceUsd: 3.99,
    backCoverBlurb: `Join Bennie the Cat in ${entry.title}! When a day at ${primaryLoc.name} brings big feelings of ${emotion.emotion.toLowerCase()}, Bennie's sparkly blue bow helps her pause, breathe, and team up with ${sibling1.name}, ${friend1.name}, and ${friend2.name}. Filled with warm golden watercolor illustrations, early-reader sight words, and a Paws Page activity for ages 4–8.`,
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
      friends: [friend1.name, friend2.name],
      worldCreature: worldCreature.name,
    },
    locations: {
      startId: startLoc.id,
      primaryId: primaryLoc.id,
      celebrationId: celebrationLoc.id,
    },
    sightWords,
    pages,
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
