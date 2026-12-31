import {
  useEffect,
  useMemo,
  useState,
  type Dispatch,
  type ReactElement,
  type SetStateAction,
} from "react";
import {
  BENNIE_EMOTIONS_25,
  BOOK_REGISTRY_250,
  LOCATION_BY_ID,
  generateAutonomousBookPackage,
  type AutonomousBookPackage,
  type AutonomousBookPage,
  type BookPlanEntry,
  type SightWord,
  type StoryBook,
  type WorldLocation,
} from "@bennie/canon";
import { ArrowRight, BookOpen } from "lucide-react";
import { speakText, stopSpeaking } from "../utils/speech";
import { awardKidStar } from "../utils/kidRewards";
import { BlueyStoryReader } from "./story-styles/BlueyStoryReader";
import { PbsKidsStoryReader } from "./story-styles/PbsKidsStoryReader";
import { PeteTheCatStoryReader } from "./story-styles/PeteTheCatStoryReader";
import { DrSeussStoryReader } from "./story-styles/DrSeussStoryReader";
import { StorylineStoryReader } from "./story-styles/StorylineStoryReader";
import type { SiteStyle } from "./StyleSwitcherBar";

export const BOOK_001_LOST_TOY: StoryBook = {
  id: "book-001-lost-toy",
  bookNumber: 1,
  title: "Bennie and the Lost Toy",
  subtitle: "Featured Illustrated Storybook · By Josie M. Morris",
  readingLevel: "Early Reader",
  phonicsFocus: "Long /o/ (bow, hope), /ar/ (sparkle), & feelings words",
  emotionalTheme: "Calm hope, asking for help, and being kind to yourself",
  coverColor: "#d86838",
  coverEmoji: "🧸",
  geography: {
    startingLocationId: "LOC-001",
    travelRouteTrails: ["Bluebell Way"],
    travelRoutePoints: [
      { x: 18, y: 42 },
      { x: 24, y: 44 },
    ],
    primaryLocationId: "LOC-001",
    interiorStoryAreas: ["Bennie's Sunny Bedroom", "Sunny Clover Garden"],
    meetingPoint: "Big Tree beside Bennie's Cozy Cottage",
    returnRouteDescription: "Back to Bennie's Cozy Cottage & Garden",
  },
  sightWords: [
    {
      word: "sparkle",
      phonics: "sp-ar-kle",
      meaning: "A bright little shine of light.",
      example: "Bennie's blue bow began to sparkle.",
    },
    {
      word: "bear",
      phonics: "b-ear",
      meaning: "Bennie's favorite cuddly little bear toy.",
      example: "Bennie hugged Sparkle Bear tight.",
    },
    {
      word: "bow",
      phonics: "b-ow",
      meaning: "Bennie's centered sparkly blue bow.",
      example: "Her blue bow glowed with calm hope.",
    },
    {
      word: "calm",
      phonics: "c-alm",
      meaning: "Peaceful and steady inside.",
      example: "Being calm and kind helps feelings grow.",
    },
    {
      word: "kind",
      phonics: "k-ind",
      meaning: "Caring and gentle toward yourself and friends.",
      example: "Sandy and Hazel were kind helpers.",
    },
    {
      word: "garden",
      phonics: "g-ar-den",
      meaning: "A sunny place where flowers and clover grow.",
      example: "They searched the garden together.",
    },
    {
      word: "hope",
      phonics: "h-o-pe",
      meaning: "Believing good things can happen.",
      example: "Asking for help brought her hope back.",
    },
  ],
  pages: [
    {
      pageNumber: 1,
      title: "Bennie and the Lost Toy",
      illustrationEmoji: "🧸",
      illustrationCaption: "Storybook Cover — When what's lost leads to what matters",
      focusWords: ["bow", "calm", "hope"],
      text: "Welcome to Bennie and the Lost Toy by Josie M. Morris. Come along with Bennie and her sparkly blue bow as she discovers that asking for help brings calm hope.",
    },
    {
      pageNumber: 2,
      title: "Hello, Friend! I'm Bennie the Cat",
      illustrationEmoji: "🎀",
      illustrationCaption: "Bennie greets young readers in her sunny watercolor garden",
      focusWords: ["bow", "calm", "kind"],
      text: "Hello, friend! With my bow on tight and my heart intact, come along with me. Every story starts with a tricky problem, and being calm and kind helps feelings grow.",
    },
    {
      pageNumber: 3,
      title: "Sparkle Bear Is Missing!",
      interiorArea: "Bennie's Sunny Bedroom",
      illustrationEmoji: "☀️",
      illustrationCaption: "Bennie wakes up bright, then gasps when Sparkle Bear is gone",
      focusWords: ["sparkle", "bear"],
      text: "Bennie the Cat woke up feeling bright and stretched in the warm sun. Then she gasped — her favorite Sparkle Bear toy was no longer on her cozy bed!",
    },
    {
      pageNumber: 4,
      title: "Searching High and Low",
      interiorArea: "Bennie's Bedroom",
      illustrationEmoji: "🛏️",
      illustrationCaption: "Bennie looks under pillows, sheets, and by the sunny window",
      focusWords: ["sparkle", "bear"],
      text: "Bennie looked on the bed, under pillows and sheets, and peeked by the window. Where could Sparkle Bear be? she wondered with a worried sigh.",
    },
    {
      pageNumber: 5,
      title: "Big Feelings and a Drooping Bow",
      illustrationEmoji: "💙",
      illustrationCaption: "Bennie curls up feeling sad before remembering to ask for help",
      focusWords: ["bow"],
      text: "Oh no, Bennie whispered, feeling sad and blaming herself. She curled into a ball with her blue bow drooping down, until she took a gentle breath and asked her friends for help.",
    },
    {
      pageNumber: 6,
      title: "Sandy Finds Sparkle Bear!",
      interiorArea: "Sunny Clover Garden",
      illustrationEmoji: "🐶",
      illustrationCaption: "Sandy the Dog waves her paw high in the sunny garden!",
      focusWords: ["garden", "sparkle", "bear"],
      text: "They searched the garden and peeked behind the red swing. Then Sandy the Dog barked happily and waved her paw high — I found Sparkle Bear in the soft clover!",
    },
    {
      pageNumber: 7,
      title: "Calm Hope Under the Big Tree",
      illustrationEmoji: "🌳",
      illustrationCaption: "Bennie hugs Sparkle Bear with Hazel the Rabbit and Ollie the Owl",
      focusWords: ["sparkle", "bear", "kind", "hope", "bow"],
      text: "Bennie hugged Sparkle Bear tight beside Hazel the Rabbit and Ollie the Owl. She learned to be kind to herself, because asking for help brought her hope and her bow sparkle right back.",
    },
  ],
  comprehensionQuestions: [
    {
      question: "Which friend spotted Sparkle Bear in the sunny garden?",
      options: ["Sandy the Dog", "A sleepy dragon", "A pirate ship"],
      correctIndex: 0,
      hint: "Remember who waved her paw high in the sunny clover garden!",
    },
    {
      question: "What helped Bennie's blue bow sparkle brightly again?",
      options: [
        "Hiding in her room all day",
        "Being kind to herself and asking friends for help",
        "Forgetting about Sparkle Bear",
      ],
      correctIndex: 1,
      hint: "Think about what Bennie learned under the big tree with her friends!",
    },
  ],
};

export const BOOK_002_SURPRISE_PARTY: StoryBook = {
  id: "book-002-surprise-party",
  bookNumber: 2,
  title: "Bennie and the Surprise Party",
  subtitle: "Featured Illustrated Storybook · By Josie M. Morris",
  readingLevel: "Early Reader",
  phonicsFocus: "Long /a/ (rainbow, paint), /ar/ (party, star), & kindness words",
  emotionalTheme: "Joy, gratitude, teamwork, and celebrating friends",
  coverColor: "#3f9cd8",
  coverEmoji: "🎉",
  geography: {
    startingLocationId: "LOC-001",
    travelRouteTrails: ["Bluebell Way", "Sunbeam Path"],
    travelRoutePoints: [
      { x: 18, y: 42 },
      { x: 32, y: 36 },
      { x: 48, y: 46 },
    ],
    primaryLocationId: "LOC-016",
    interiorStoryAreas: ["Daisy Meadow", "Lantern Campfire Clearing"],
    meetingPoint: "Music House & Lantern Clearing",
    returnRouteDescription: "Back to Bennie's Cozy Cottage under firefly light",
  },
  sightWords: [
    {
      word: "party",
      phonics: "p-ar-ty",
      meaning: "A joyful gathering to celebrate a friend.",
      example: "Everyone planned a surprise party!",
    },
    {
      word: "rainbow",
      phonics: "r-ain-b-ow",
      meaning: "A colorful arch of light across the sky.",
      example: "Bennie painted a bright rainbow banner.",
    },
    {
      word: "friend",
      phonics: "fr-ie-nd",
      meaning: "Someone who cares for you and shares kind moments.",
      example: "Every woodland friend helped decorate.",
    },
    {
      word: "lantern",
      phonics: "l-an-tern",
      meaning: "A glowing lamp that lights the evening.",
      example: "Warm lanterns shone above the campfire.",
    },
    {
      word: "star",
      phonics: "st-ar",
      meaning: "A bright twinkle in the sky or on top of a cupcake!",
      example: "Star cupcakes sparkled on the wooden table.",
    },
    {
      word: "grateful",
      phonics: "gr-ate-ful",
      meaning: "Feeling thankful for kindness and love.",
      example: "Bennie's blue bow glowed with a grateful sparkle.",
    },
  ],
  pages: [
    {
      pageNumber: 1,
      title: "Bennie and the Surprise Party",
      illustrationEmoji: "🎉",
      illustrationCaption: "Bennie and her woodland friends gather for a joyful celebration",
      focusWords: ["party", "friend"],
      text: "Welcome to Bennie and the Surprise Party! Today in Whiskerly Woods, Bennie, her 4 siblings, and her animal friends are planning a warm celebration full of kindness.",
    },
    {
      pageNumber: 2,
      title: "A Walk Under the Meadow Rainbow",
      interiorArea: "Daisy Meadow",
      illustrationEmoji: "🌈",
      illustrationCaption: "Bennie strolls through daisies and bluebells beneath a watercolor rainbow",
      focusWords: ["rainbow", "friend"],
      text: "Bennie skipped across the daisy meadow beneath a bright watercolor rainbow. Her blue bow sparkled fast with excitement as she invited every friend along the trail.",
    },
    {
      pageNumber: 3,
      title: "Painting the Rainbow Banner",
      illustrationEmoji: "🎨",
      illustrationCaption: "Bennie paints cheerful watercolor stripes for the welcome sign",
      focusWords: ["rainbow", "party"],
      text: "Dip, swish, and swirl! Bennie painted a cheerful rainbow mural so every guest would feel welcome the moment they arrived at the party.",
    },
    {
      pageNumber: 4,
      title: "Handmade Cards With Crayons",
      illustrationEmoji: "🖍️",
      illustrationCaption: "Bennie and Sparkle Bear draw kind notes with bright crayons",
      focusWords: ["friend", "party"],
      text: "Next, Bennie and Sparkle Bear sat with bright crayons to write kind notes for Brucie, Bear, Phineas, Casper, and Sandy the Dog. Handmade gifts carry extra love!",
    },
    {
      pageNumber: 5,
      title: "Lanterns, Star Cupcakes & Campfire Songs",
      interiorArea: "Lantern Campfire Clearing",
      illustrationEmoji: "🧁",
      illustrationCaption: "Bennie shares star cupcakes by the lantern-lit campfire with friends",
      focusWords: ["lantern", "star", "party"],
      text: "When evening arrived, warm golden lanterns glowed above the clearing. Everyone cheered for star cupcakes, silly puppet laughs, and campfire songs together!",
    },
    {
      pageNumber: 6,
      title: "Grateful Hearts and a Glowing Blue Bow",
      illustrationEmoji: "💙",
      illustrationCaption: "Bennie hugs Sparkle Bear with a warm, grateful smile",
      focusWords: ["grateful", "friend"],
      text: "Bennie hugged Sparkle Bear close as fireflies danced overhead. Her sparkly blue bow shone with a gentle blue glow — she felt so grateful for every kind friend in Whiskerly Woods.",
    },
  ],
  comprehensionQuestions: [
    {
      question: "What did Bennie paint to welcome everyone to the surprise party?",
      options: ["A bright rainbow mural", "A snow fort", "A submarine"],
      correctIndex: 0,
      hint: "Dip, swish, and swirl — Bennie painted something colorful!",
    },
    {
      question: "How did Bennie feel at the end of the lantern campfire celebration?",
      options: ["Grumpy and bored", "Grateful and loved", "Sleepy before breakfast"],
      correctIndex: 1,
      hint: "Her sparkly blue bow shone with a gentle blue glow!",
    },
  ],
};

const FEATURED_BOOK_NUMBERS = [1, 2, 3, 4, 5, 6];

const BOOK_COVER_PLATES = [
  "/art/bennie-meadow-rainbow.jpg",
  "/art/bennie-garden-friends.jpg",
  "/art/bennie-surprise-party.jpg",
  "/art/bennie-rainbow-mural.jpg",
  "/art/bennie-campfire-party.jpg",
  "/art/bennie-sparkle-bear-hug.jpg",
  "/art/bennie-rainbow-crayons.jpg",
  "/art/bennie-clouds-banner.jpg",
];

const STORY_ID_TO_BOOK_NUMBER: Record<string, number> = {
  "book-001-lost-toy": 1,
  "book-002-surprise-party": 3,
};

const BOOK_NUMBER_TO_ATLAS_STORY_ID: Record<number, string> = {
  1: BOOK_001_LOST_TOY.id,
  3: BOOK_002_SURPRISE_PARTY.id,
};

export function getBookCoverArt(bookNumber: number): string {
  if (bookNumber === 1) return "/art/bennie-lost-toy-cover.jpg";
  if (bookNumber === 3) return "/art/bennie-surprise-party.jpg";
  return BOOK_COVER_PLATES[(bookNumber - 1) % BOOK_COVER_PLATES.length];
}

function getPageImageSrc(page: AutonomousBookPage): string {
  if (page.mapSvg) {
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(page.mapSvg)}`;
  }
  return page.artAsset;
}

/**
 * Strip internal backend catalog IDs (LOC-001, Book 001, BOOK-001) for public readers
 * so families see clean storybook titles and landmark names.
 */
export function getPublicBookTitle(bookNumber: number, rawTitle: string): string {
  if (!/^Book\s+\d+/i.test(rawTitle)) {
    return rawTitle;
  }
  const emotion =
    BENNIE_EMOTIONS_25[(bookNumber - 1) % BENNIE_EMOTIONS_25.length]?.emotion ?? "Kindness";
  const entry = BOOK_REGISTRY_250[bookNumber - 1];
  if (!entry || entry.volumeNumber === 1) {
    return `Bennie's ${emotion} Story`;
  }
  return `Bennie's ${emotion} Story · Volume ${entry.volumeNumber}`;
}

export function cleanPublicText(raw: string): string {
  return raw
    .replace(/\s*\(LOC-\d{3}(?:\s*to\s*LOC-\d{3})?\)/gi, "")
    .replace(/\b(LOC-\d{3})\b/gi, (_, code: string) => {
      const loc = LOCATION_BY_ID[code.toUpperCase()];
      return loc ? loc.name : "Whiskerly Woods";
    })
    .replace(/\bBook\s+0*\d+\s+in\s+the\s+Bennie\s+the\s+Cat\s+Series\s*·\s*/gi, "Bennie the Cat Storybook Series · ")
    .replace(/\bNext\s+adventure:\s*Book\s+0*\d+\s+at\s+/gi, "More adventures await at ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

export function getSectionTone(section: AutonomousBookPage["section"]): {
  badge: string;
  dot: string;
  label: string;
} {
  switch (section) {
    case "Title & Publishing":
      return {
        badge: "bg-[#fff1cc] text-[#9b5b00]",
        dot: "bg-[#f5b400]",
        label: "Cover & Opening",
      };
    case "Main Story":
      return {
        badge: "bg-[#ffefe6] text-[#c84d18]",
        dot: "bg-[#f26a2e]",
        label: "Main Story",
      };
    case "Paws Page 1":
    case "Paws Page 2":
      return {
        badge: "bg-[#f3ebff] text-[#6d3fc0]",
        dot: "bg-[#8b5cf6]",
        label: "Bennie's Paws Page",
      };
    case "Short Story 1":
    case "Short Story 2":
    case "Short Story 3":
      return {
        badge: "bg-[#e7f4ff] text-[#1e78c8]",
        dot: "bg-[#2f96eb]",
        label: section.replace("Short Story", "Mini Tale"),
      };
    case "Whiskerly Woods Atlas":
      return {
        badge: "bg-[#e9f8ee] text-[#287d43]",
        dot: "bg-[#2ea44f]",
        label: "Whiskerly Woods Trail Map",
      };
  }
}

function buildSightWordsForPackage(pkg: AutonomousBookPackage): SightWord[] {
  const knownByLower = new Map<string, { phonics: string; meaning: string; example?: string }>([
    ...BOOK_001_LOST_TOY.sightWords.map(
      (sw) => [sw.word.toLowerCase(), { phonics: sw.phonics, meaning: sw.meaning, example: sw.example }] as const
    ),
    ...BOOK_002_SURPRISE_PARTY.sightWords.map(
      (sw) => [sw.word.toLowerCase(), { phonics: sw.phonics, meaning: sw.meaning, example: sw.example }] as const
    ),
    ["bennie", { phonics: "b-en-nie", meaning: "Our kind tuxedo cat hero with her sparkly blue bow." }],
    ["toy", { phonics: "t-oy", meaning: "A favorite plaything like Bennie's cuddly little bear." }],
    ["bow", { phonics: "b-ow", meaning: "Bennie's centered sparkly blue bow that shows her feelings." }],
    ["calm", { phonics: "c-alm", meaning: "Peaceful, gentle, and steady inside." }],
    ["kind", { phonics: "k-ind", meaning: "Caring and helpful toward yourself and friends." }],
    ["friend", { phonics: "fr-ie-nd", meaning: "Someone who shares warm moments and helps along the trail." }],
    ["sparkle", { phonics: "sp-ar-kle", meaning: "A bright little shine of joy or hope." }],
    ["woods", { phonics: "w-oo-ds", meaning: "Whiskerly Woods, Bennie's cozy storybook home." }],
    ["trail", { phonics: "tr-ai-l", meaning: "A winding woodland path leading to a new landmark." }],
    ["breath", { phonics: "br-ea-th", meaning: "A slow, gentle breath that helps big feelings settle." }],
    ["heart", { phonics: "h-ear-t", meaning: "The warm place inside where kindness and courage grow." }],
  ]);

  const publicTitle = getPublicBookTitle(pkg.bookNumber, pkg.title);
  const publicBookText = [
    publicTitle,
    ...pkg.pages
      .filter((p) => p.pageNumber > 1)
      .map((p) => `${cleanPublicText(p.heading)} ${cleanPublicText(p.bodyText)}`),
  ]
    .join(" ")
    .toLowerCase();

  const seen = new Set<string>();
  const result: SightWord[] = [];
  for (const w of pkg.sightWords) {
    const lower = w.toLowerCase();
    if (seen.has(lower)) continue;
    if (!new RegExp(`\\b${lower.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(publicBookText)) {
      continue;
    }
    seen.add(lower);
    const known = knownByLower.get(lower);
    result.push({
      word: w,
      phonics: known?.phonics ?? "",
      meaning: known?.meaning ?? `A key reading word from "${publicTitle}".`,
      example: known?.example ?? `Find "${w}" inside "${publicTitle}" and read it aloud!`,
    });
  }
  return result;
}

function buildQuizForPackage(pkg: AutonomousBookPackage) {
  const primaryLoc = LOCATION_BY_ID[pkg.locations.primaryId];
  if (pkg.bookNumber === 1) {
    return [
      {
        question: "Where did Bennie spot her lost toy at last?",
        options: [
          "Peeking out from a cozy leaf pile beside the sunlit clover",
          "Inside a snowy castle on Mars",
          "Floating on a pirate ship",
        ],
        correctIndex: 0,
        hint: "Look back at Page 7 (Found at Last!) to see where Bennie found her little bear!",
      },
      {
        question: "What helped Bennie feel calm before retracing her steps?",
        options: [
          "Hiding under the bed all day",
          "Practicing a gentle 4-4-4 calm breath with her friends",
          "Giving up on finding her toy",
        ],
        correctIndex: 1,
        hint: "Check Page 5 — Bennie and her friends practiced a slow 4-4-4 breath on the sunny porch!",
      },
    ];
  }

  if (pkg.bookNumber === 4) {
    return [
      {
        question: 'What big feeling did Bennie practice in "Bennie\'s Sad Day"?',
        options: [
          "Sadness — letting tears out and using calm breaths and a hug",
          "Being grumpy forever",
          "Hiding her feelings from everyone",
        ],
        correctIndex: 0,
        hint: "Look back at Pages 8–11 — Bennie took three slow flower breaths and named her sadness with Mama Bella!",
      },
      {
        question:
          "Which Whiskerly Woods landmark did Bennie cross to practice her 5 Woodland Senses?",
        options: ["A snowy volcano on Mars", "Bluebell Bridge", "An underwater pirate castle"],
        correctIndex: 1,
        hint: "Check Page 13 — Bennie paused on Bluebell Bridge to notice bluebells, a songbird, and cool water!",
      },
    ];
  }

  return [
    {
      question: `What big feeling did Bennie practice in "${getPublicBookTitle(pkg.bookNumber, pkg.title)}"?`,
      options: [pkg.emotion.emotion, "Being grumpy forever", "Hiding from everyone"],
      correctIndex: 0,
      hint: "Check Bennie's Paws Page on Page 9 — her blue bow gave a clue!",
    },
    {
      question: `Which Whiskerly Woods landmark did Bennie visit in this adventure?`,
      options: [
        "A snowy volcano on Mars",
        primaryLoc?.name ?? "Bennie's Cozy Cottage",
        "An underwater pirate castle",
      ],
      correctIndex: 1,
      hint: "Look at the Whiskerly Woods Trail Map on Pages 20–24!",
    },
  ];
}

/**
 * Compute book spreads for 24-page open-book mode:
 * - Spread 0: [1] (Front Cover solo)
 * - Spread 1: [2, 3]
 * - Spread 2: [4, 5]
 * ...
 * - Spread 11: [22, 23]
 * - Spread 12: [24] (Final Atlas Page + Story Quiz card)
 */
const BOOK_SPREADS: number[][] = [
  [1],
  [2, 3],
  [4, 5],
  [6, 7],
  [8, 9],
  [10, 11],
  [12, 13],
  [14, 15],
  [16, 17],
  [18, 19],
  [20, 21],
  [22, 23],
  [24],
];

function pageNumberToSpreadIdx(pageNum: number): number {
  if (pageNum <= 1) return 0;
  if (pageNum >= 24) return BOOK_SPREADS.length - 1;
  return Math.floor(pageNum / 2);
}

function resolveBookNumber(storyId?: string | null): number | null {
  if (!storyId) return null;
  if (STORY_ID_TO_BOOK_NUMBER[storyId]) {
    return STORY_ID_TO_BOOK_NUMBER[storyId];
  }
  const match = storyId.match(/^book-(\d+)$/i);
  if (match) {
    const num = Number(match[1]);
    if (num >= 1 && num <= BOOK_REGISTRY_250.length) {
      return num;
    }
  }
  return null;
}

interface StoryReaderProps {
  initialStoryId?: string | null;
  requestKey?: number;
  onShowOnAtlas: (storyId?: string) => void;
  siteStyle?: SiteStyle;
}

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
  renderBookPageCard: (page: AutonomousBookPage, side: "solo" | "left" | "right") => ReactElement;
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

export function StoryReader({
  initialStoryId = null,
  requestKey = 0,
  onShowOnAtlas,
  siteStyle = "petethecat",
}: StoryReaderProps) {
  const initialResolvedBook = resolveBookNumber(initialStoryId);

  const [selectedBookNum, setSelectedBookNum] = useState<number>(initialResolvedBook ?? 1);
  const [isBookOpen, setIsBookOpen] = useState<boolean>(Boolean(initialResolvedBook));
  const [shelfFilter, setShelfFilter] = useState<"featured" | number>("featured");
  const [shelfSearch, setShelfSearch] = useState("");
  const [viewMode, setViewMode] = useState<"spread" | "single">("spread");
  const [currentPageNum, setCurrentPageNum] = useState<number>(1); // 1..24
  const [showQuiz, setShowQuiz] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [activeWord, setActiveWord] = useState<SightWord | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [childOwnerName, setChildOwnerName] = useState<string>("");

  const pkg = useMemo(
    () => generateAutonomousBookPackage(selectedBookNum),
    [selectedBookNum]
  );
  const sightWords = useMemo(() => buildSightWordsForPackage(pkg), [pkg]);
  const quizQuestions = useMemo(() => buildQuizForPackage(pkg), [pkg]);
  const primaryLoc = LOCATION_BY_ID[pkg.locations.primaryId];

  useEffect(() => {
    const resolved = resolveBookNumber(initialStoryId);
    if (resolved) {
      setSelectedBookNum(resolved);
      setIsBookOpen(true);
      setCurrentPageNum(1);
      setShowQuiz(false);
      setQuizAnswers({});
      setActiveWord(null);
    } else if (requestKey > 0) {
      handleStop();
      setIsBookOpen(false);
    }
  }, [initialStoryId, requestKey]);

  const currentSpreadIdx = pageNumberToSpreadIdx(currentPageNum);
  const visiblePageNumbers =
    viewMode === "spread" ? BOOK_SPREADS[currentSpreadIdx] : [currentPageNum];
  const visiblePages = visiblePageNumbers
    .map((num) => pkg.pages.find((p) => p.pageNumber === num))
    .filter((p): p is AutonomousBookPage => Boolean(p));

  const hasVisibleStoryPage = visiblePageNumbers.some((n) => n >= 3);

  useEffect(() => {
    if (isBookOpen && selectedBookNum === 1 && hasVisibleStoryPage) {
      awardKidStar("lost-toy-reader", 1);
    }
  }, [isBookOpen, selectedBookNum, hasVisibleStoryPage, currentPageNum]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const handleStop = () => {
    stopSpeaking();
    setIsSpeaking(false);
  };

  const goPrev = () => {
    handleStop();
    if (showQuiz) {
      setShowQuiz(false);
      setCurrentPageNum(24);
      return;
    }
    if (viewMode === "spread") {
      const prevSpread = Math.max(0, currentSpreadIdx - 1);
      setCurrentPageNum(BOOK_SPREADS[prevSpread][0]);
    } else {
      setCurrentPageNum((p) => Math.max(1, p - 1));
    }
  };

  const goNext = () => {
    handleStop();
    if (showQuiz) return;
    if (viewMode === "spread") {
      if (currentSpreadIdx >= BOOK_SPREADS.length - 1) {
        setShowQuiz(true);
      } else {
        setCurrentPageNum(BOOK_SPREADS[currentSpreadIdx + 1][0]);
      }
    } else if (currentPageNum >= 24) {
      setShowQuiz(true);
    } else {
      setCurrentPageNum((p) => Math.min(24, p + 1));
    }
  };

  // Keyboard page turning (Left / Right arrows)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (!isBookOpen) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const handleSelectBook = (bookNumber: number) => {
    handleStop();
    setSelectedBookNum(bookNumber);
    setIsBookOpen(true);
    setCurrentPageNum(1);
    setShowQuiz(false);
    setQuizAnswers({});
    setActiveWord(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToShelf = () => {
    handleStop();
    setIsBookOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReadVisiblePages = () => {
    if (visiblePages.length === 0) return;
    const publicTitle = getPublicBookTitle(pkg.bookNumber, pkg.title);
    const spoken = visiblePages
      .map((p) =>
        p.pageNumber === 1
          ? `${publicTitle}. Written by Josie M. Morris. ${pkg.volumeTheme}.`
          : `${cleanPublicText(p.heading)}. ${cleanPublicText(p.bodyText)}`
      )
      .join(" ");
    setIsSpeaking(true);
    speakText(spoken, {
      rate: 0.88,
      onEnd: () => setIsSpeaking(false),
    });
  };

  const handleWordClick = (sw: SightWord) => {
    setActiveWord(sw);
    speakText(`${sw.word}. ${sw.meaning}`, { rate: 0.9 });
  };

  const renderInteractiveText = (text: string) => {
    const wordMap = new Map(sightWords.map((w) => [w.word.toLowerCase(), w]));
    const tokens = text.split(/(\b[A-Za-z]+\b)/g);

    return tokens.map((token, idx) => {
      const match = wordMap.get(token.toLowerCase());
      if (!match) return <span key={idx}>{token}</span>;
      return (
        <button
          key={idx}
          type="button"
          onClick={() => handleWordClick(match)}
          className="mx-0.5 inline-block rounded-md bg-amber-100/95 px-1.5 py-0.5 font-extrabold text-amber-950 underline decoration-amber-500 decoration-2 underline-offset-2 transition hover:bg-amber-200"
          title={
            match.phonics
              ? `Tap to hear "${match.word}" (${match.phonics})`
              : `Tap to hear "${match.word}"`
          }
        >
          {token}
        </button>
      );
    });
  };

  const shelfBooks = useMemo(() => {
    const q = shelfSearch.trim().toLowerCase();
    if (q) {
      return BOOK_REGISTRY_250.filter((b) => {
        const publicTitle = getPublicBookTitle(b.bookNumber, b.title).toLowerCase();
        return (
          publicTitle.includes(q) ||
          b.title.toLowerCase().includes(q) ||
          b.theme.toLowerCase().includes(q)
        );
      });
    }
    if (shelfFilter === "featured") {
      return BOOK_REGISTRY_250.filter((b) =>
        FEATURED_BOOK_NUMBERS.includes(b.bookNumber)
      );
    }
    return BOOK_REGISTRY_250.filter((b) => b.volumeNumber === shelfFilter);
  }, [shelfFilter, shelfSearch]);

  const atlasStoryId = BOOK_NUMBER_TO_ATLAS_STORY_ID[selectedBookNum];

  const renderBookPageCard = (page: AutonomousBookPage, side: "solo" | "left" | "right") => {
    const tone = getSectionTone(page.section);
    const cleanedHeading = cleanPublicText(page.heading);
    const cleanedBody = cleanPublicText(page.bodyText);
    const imgSrc = getPageImageSrc(page);
    const isCover = page.pageNumber === 1;
    const isBookplate = page.pageNumber === 2;
    const isAtlas = page.section === "Whiskerly Woods Atlas";

    return (
      <article
        key={page.pageNumber}
        className={`relative flex min-h-[400px] flex-col justify-between overflow-hidden bg-[#fff9ec] sm:min-h-0 sm:aspect-[8.625/8.75] ${
          side === "left"
            ? "rounded-t-2xl border-b border-[#e9d7b8] md:rounded-l-2xl md:rounded-tr-none md:border-r md:border-b-0"
            : side === "right"
              ? "rounded-b-2xl md:rounded-r-2xl md:rounded-bl-none"
              : "mx-auto w-full max-w-[540px] rounded-2xl border border-[#e6cfa8] shadow-lg"
        }`}
      >
        {/* Full-bleed watercolor artwork or Whiskerly Woods Route Atlas SVG */}
        <img
          src={imgSrc}
          alt={cleanedHeading}
          className={`absolute inset-0 h-full w-full ${
            isAtlas ? "object-contain bg-[#fff9ec] p-2 pb-36" : "object-cover"
          }`}
        />

        {/* Book spine shadow for authentic open-book feel */}
        {side === "left" && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-8 bg-gradient-to-l from-[#2b1d10]/20 to-transparent md:block"
          />
        )}
        {side === "right" && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-8 bg-gradient-to-r from-[#2b1d10]/20 to-transparent md:block"
          />
        )}
        {side === "solo" && isCover && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-[#2b1d10]/30 to-transparent"
          />
        )}

        {/* Top bar: Section Ribbon + Page X of 24 */}
        <div className="relative z-10 flex items-center justify-between gap-2 p-3 sm:p-4">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold shadow-xs backdrop-blur-xs ${tone.badge}`}
          >
            <span className={`h-2 w-2 rounded-full ${tone.dot}`} />
            {isCover ? "24-Page Illustrated Storybook" : tone.label}
          </span>
          <span className="rounded-full bg-[#2d1e12]/80 px-2.5 py-1 text-[11px] font-extrabold text-white backdrop-blur-xs">
            Page {page.pageNumber} / 24
          </span>
        </div>

        {/* Text-Over-Art Feathered Warm Cream Overlay */}
        <div
          tabIndex={0}
          role="region"
          aria-label={`Page ${page.pageNumber} story text`}
          className="relative z-10 mt-auto bg-gradient-to-t from-[#fffaf0]/97 via-[#fffaf0]/92 to-[#fffaf0]/0 px-4 pt-10 pb-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f80e0] sm:max-h-[75%] sm:overflow-y-auto sm:px-6 sm:pb-5"
        >
          {isCover ? (
            <div className="rounded-2xl border border-[#f2dcad] bg-[#fffdf7]/92 p-4 text-center shadow-sm backdrop-blur-xs">
              <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#d9531e]">
                Bennie the Cat · Whiskerly Woods
              </div>
              <h2 className="mt-1 font-display text-2xl leading-tight font-bold text-[#2d1e12] sm:text-3xl">
                {getPublicBookTitle(pkg.bookNumber, pkg.title)}
              </h2>
              <p className="mt-1 text-xs font-bold text-[#6b543c]">
                Written by Josie M. Morris · {pkg.volumeTheme}
              </p>
              <button
                type="button"
                onClick={goNext}
                className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#f26a2e] px-5 py-2 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#dc561b]"
              >
                <BookOpen className="h-3.5 w-3.5" />
                Open Book (Page 2)
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <div className="rounded-2xl border border-[#f2e2c2] bg-[#fffdf8]/93 p-3.5 shadow-xs backdrop-blur-xs sm:p-4">
              <h3 className="font-display text-base leading-snug font-bold text-[#2d1e12] sm:text-lg">
                {cleanedHeading}
              </h3>

              {isBookplate ? (
                <div className="mt-2 space-y-2">
                  <label className="block text-xs font-extrabold text-[#7a5b3b]">
                    This Book Belongs To:
                    <input
                      type="text"
                      value={childOwnerName}
                      onChange={(e) => setChildOwnerName(e.target.value)}
                      placeholder="Type your child's name here..."
                      className="mt-1 w-full rounded-xl border border-[#e6cfa8] bg-white px-3 py-1.5 font-display text-sm font-bold text-[#2d1e12] placeholder:font-sans placeholder:font-normal placeholder:text-[#a68c70] focus:border-[#2f96eb] focus:outline-none"
                    />
                  </label>
                  <p className="text-xs leading-relaxed text-[#5c4330]">
                    Dedicated to every child learning kindness, courage, and big-feeling calm in
                    Whiskerly Woods. © Bennie the Cat Media Co. / Josie M. Morris.
                  </p>
                </div>
              ) : (
                <p className="mt-1.5 text-sm leading-relaxed font-semibold text-[#2d1e12] sm:text-[15px]">
                  {renderInteractiveText(cleanedBody)}
                </p>
              )}
            </div>
          )}
        </div>
      </article>
    );
  };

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

  if (siteStyle === "pbskids") {
    return <PbsKidsStoryReader {...viewProps} />;
  }

  if (siteStyle === "petethecat") {
    return <PeteTheCatStoryReader {...viewProps} />;
  }

  if (siteStyle === "drseuss") {
    return <DrSeussStoryReader {...viewProps} />;
  }

  return <StorylineStoryReader {...viewProps} />;
}
