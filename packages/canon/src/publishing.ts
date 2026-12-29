import type {
  AiAgent,
  ApprovalTierRule,
  BookPageAllocation,
  BookPlanEntry,
  BookVolume,
  OwnerApprovalTask,
  PrintSpecCheck,
} from "./types";

export const ECOSYSTEM_META = {
  architectureId: "BENNIE-ARCH-002",
  platformName: "The Unified 250-Book Ecosystem Platform",
  parentCompany: "FORGE INC.",
  mediaCompany: "Bennie the Cat Media Co.",
  youtubeBrand: "Bennie the Cat Bowtie Tails",
  plannedBooks: 250,
  plannedVolumes: 10,
  plannedTotalStories: 1000,
  plannedInteriorPages: 6000,
  mapPrototypeLocationsTarget: 68,
  mapPrototypeCharactersTarget: 50,
};

export const BOOK_VOLUMES: BookVolume[] = [
  { volumeNumber: 1, bookRange: "001–025", startBook: 1, endBook: 25, theme: "Foundations of Feelings", verified: true },
  { volumeNumber: 2, bookRange: "026–050", startBook: 26, endBook: 50, theme: "Friendship and Growing Together", verified: true },
  { volumeNumber: 3, bookRange: "051–075", startBook: 51, endBook: 75, theme: "Bennie's World of Discovery", verified: true },
  { volumeNumber: 4, bookRange: "076–100", startBook: 76, endBook: 100, theme: "Big Adventures and Big Dreams", verified: true },
  { volumeNumber: 5, bookRange: "101–125", startBook: 101, endBook: 125, theme: "To be consolidated", verified: false },
  { volumeNumber: 6, bookRange: "126–150", startBook: 126, endBook: 150, theme: "To be consolidated", verified: false },
  { volumeNumber: 7, bookRange: "151–175", startBook: 151, endBook: 175, theme: "To be consolidated", verified: false },
  { volumeNumber: 8, bookRange: "176–200", startBook: 176, endBook: 200, theme: "To be consolidated", verified: false },
  { volumeNumber: 9, bookRange: "201–225", startBook: 201, endBook: 225, theme: "World Adventures", verified: false },
  { volumeNumber: 10, bookRange: "226–250", startBook: 226, endBook: 250, theme: "World Adventures", verified: false },
];

export const STANDARD_BOOK_FORMAT_24P: BookPageAllocation[] = [
  {
    pages: "1–2",
    section: "Title and publishing pages",
    pageCount: 2,
    description: "Title spread, dedication, copyright, and This Book Belongs To nameplate.",
  },
  {
    pages: "3–8",
    section: "Main story",
    pageCount: 6,
    description: "Full-color watercolor main story with text over artwork and emotional learning (6p allocation proposed).",
  },
  {
    pages: "9",
    section: "Paws Page 1",
    pageCount: 1,
    description: "Interactive feelings reflection, affirmation, and gentle reading activity.",
  },
  {
    pages: "10–12",
    section: "Short story 1",
    pageCount: 3,
    description: "Three-page companion story set in Whiskerly Woods.",
  },
  {
    pages: "13–15",
    section: "Short story 2",
    pageCount: 3,
    description: "Three-page companion story highlighting friendship and kindness.",
  },
  {
    pages: "16",
    section: "Paws Page 2",
    pageCount: 1,
    description: "Interactive phonics, sight-word, or Blue Bow emotion check-in page.",
  },
  {
    pages: "17–19",
    section: "Short story 3",
    pageCount: 3,
    description: "Three-page companion story reinforcing confidence and curiosity.",
  },
  {
    pages: "20–24",
    section: "Whiskerly Woods atlas",
    pageCount: 5,
    description: "Five connected atlas pages highlighting this book's Story Geography Record without moving the world.",
  },
];

const FIRST_TEN_APPROVED_BOOKS: BookPlanEntry[] = [
  {
    bookNumber: 1,
    volumeNumber: 1,
    title: "Bennie and the Lost Toy",
    status: "approved",
    theme: "Foundations of Feelings",
    primaryLocationId: "LOC-001",
    revisionNote:
      "Controlled revision required: replace older draft toy mouse with a ball or little bear, and include Bennie's gold pendant necklace.",
  },
  {
    bookNumber: 2,
    volumeNumber: 1,
    title: "Bennie's Big Adventure",
    status: "approved",
    theme: "Foundations of Feelings",
    primaryLocationId: "LOC-003",
  },
  {
    bookNumber: 3,
    volumeNumber: 1,
    title: "Bennie's Surprise Party",
    status: "approved",
    theme: "Foundations of Feelings",
    primaryLocationId: "LOC-006",
  },
  {
    bookNumber: 4,
    volumeNumber: 1,
    title: "Bennie's Sad Day",
    status: "approved",
    theme: "Foundations of Feelings",
    primaryLocationId: "LOC-005",
  },
  {
    bookNumber: 5,
    volumeNumber: 1,
    title: "Bennie's Brave Day",
    status: "approved",
    theme: "Foundations of Feelings",
    primaryLocationId: "LOC-031",
  },
  {
    bookNumber: 6,
    volumeNumber: 1,
    title: "Bennie's Weird Day!",
    status: "approved",
    theme: "Foundations of Feelings",
    primaryLocationId: "LOC-004",
  },
  {
    bookNumber: 7,
    volumeNumber: 1,
    title: "Bennie Feels Left Out",
    status: "approved",
    theme: "Foundations of Feelings",
    primaryLocationId: "LOC-011",
  },
  {
    bookNumber: 8,
    volumeNumber: 1,
    title: "Bennie's Rainbow Day",
    status: "approved",
    theme: "Foundations of Feelings",
    primaryLocationId: "LOC-033",
  },
  {
    bookNumber: 9,
    volumeNumber: 1,
    title: "Bennie and the Lost Voice",
    status: "approved",
    theme: "Foundations of Feelings",
    primaryLocationId: "LOC-016",
  },
  {
    bookNumber: 10,
    volumeNumber: 1,
    title: "Bennie's Jealous Day",
    status: "approved",
    theme: "Foundations of Feelings",
    primaryLocationId: "LOC-002",
  },
];

function buildBookRegistry250(): BookPlanEntry[] {
  const entries: BookPlanEntry[] = [...FIRST_TEN_APPROVED_BOOKS];
  for (let num = 11; num <= 250; num++) {
    const volumeNumber = Math.ceil(num / 25);
    const volume = BOOK_VOLUMES[volumeNumber - 1];
    const padded = String(num).padStart(3, "0");
    entries.push({
      bookNumber: num,
      volumeNumber,
      title:
        num <= 100
          ? `Book ${padded} — ${volume.theme} (Proposal)`
          : `Book ${padded} — Volume ${volumeNumber} (${volume.theme})`,
      status: "proposed",
      theme: volume.theme,
    });
  }
  return entries;
}

export const BOOK_REGISTRY_250: BookPlanEntry[] = buildBookRegistry250();

export const BENNIE_BUILDER_AI_AGENTS: AiAgent[] = [
  {
    id: "story-spark",
    name: "Story Spark",
    responsibility: "Story development and creative writing",
    defaultTier: "YELLOW",
    focusArea: "Main stories, 3-page short stories, and character dialogue",
    status: "active-foundation",
  },
  {
    id: "bennie-keeper",
    name: "Bennie Keeper",
    responsibility: "Character and world continuity",
    defaultTier: "GREEN",
    focusArea: "Protected identity lock, Blue Bow emotion rules, and fixed atlas geography",
    status: "active-foundation",
  },
  {
    id: "heartlight",
    name: "Heartlight",
    responsibility: "Emotional learning and educational content",
    defaultTier: "YELLOW",
    focusArea: "Paws Pages, phonics lessons, affirmations, and parent/teacher guides",
    status: "active-foundation",
  },
  {
    id: "bluebow",
    name: "BlueBow",
    responsibility: "Illustration and visual consistency",
    defaultTier: "YELLOW",
    focusArea: "Soft watercolor style, tuxedo cat markings, gold pendant, and sparkly blue bow",
    status: "planned-live-ai",
  },
  {
    id: "builder",
    name: "Builder",
    responsibility: "Software development and automation",
    defaultTier: "GREEN",
    focusArea: "Monorepo tests, atlas data sync, Master Studio, and web/mobile APIs",
    status: "active-foundation",
  },
  {
    id: "page",
    name: "Page",
    responsibility: "Book formatting and production",
    defaultTier: "YELLOW",
    focusArea: "24-page interior layout, 5-page atlas insert, print bleed, and KDP prep",
    status: "planned-live-ai",
  },
  {
    id: "sunny",
    name: "Sunny",
    responsibility: "Promotional content and audience engagement",
    defaultTier: "YELLOW",
    focusArea: "Bennie the Cat Bowtie Tails YouTube scripts, freebies, and family newsletters",
    status: "planned-live-ai",
  },
];

export const AI_APPROVAL_TIERS: ApprovalTierRule[] = [
  {
    tier: "GREEN",
    label: "Automatic Internal Work",
    authority: "Autonomous AI execution within approved permissions",
    description:
      "Research organization, internal quality checks, and reversible tasks that never alter published canon.",
    examples: [
      "Automated canon & trail coordinate integrity tests",
      "Organizing research notes and formatting drafts",
      "Generating internal continuity checklists",
    ],
  },
  {
    tier: "YELLOW",
    label: "Owner Review Required",
    authority: "Requires Josie's review before moving forward",
    description:
      "Stories, illustration proposals, character updates, and significant content revisions.",
    examples: [
      "Book 001–250 title approvals and manuscript revisions",
      "Illustration proposals and watercolor style sheets",
      "New character profiles and Paws Page activities",
    ],
  },
  {
    tier: "RED",
    label: "Protected Owner Authority",
    authority: "Strictly reserved for Josie — never auto-executed",
    description:
      "Publishing, spending, financial transactions, legal agreements, intellectual property transfers, and permanent canon changes.",
    examples: [
      "Amazon KDP or distributor publishing release",
      "Permanent changes to Bennie's Protected Character Identity",
      "Licensing contracts, payments, and IP transfers",
    ],
  },
];

export const INITIAL_OWNER_APPROVAL_QUEUE: OwnerApprovalTask[] = [
  {
    id: "APR-001",
    title: "Book 001 Controlled Revision: Ball/Little Bear & Gold Pendant",
    agentId: "story-spark",
    tier: "YELLOW",
    category: "Book Production",
    summary:
      "Replace the older draft toy mouse in 'Bennie and the Lost Toy' with a ball or little bear and confirm Bennie's gold pendant necklace appears across all 6 main-story spreads.",
    status: "pending",
    bookNumber: 1,
  },
  {
    id: "APR-002",
    title: "Approve Books 011–100 Title Batch (Volumes 1–4)",
    agentId: "heartlight",
    tier: "YELLOW",
    category: "Book Production",
    summary:
      "Review proposed titles for Books 011–100 across the four verified volume themes before moving to Story Spark drafting.",
    status: "pending",
  },
  {
    id: "APR-003",
    title: "Consolidate Full 50-Character Bible & 68-Location Registry",
    agentId: "bennie-keeper",
    tier: "YELLOW",
    category: "Character Canon",
    summary:
      "Reconcile earlier character records and remaining 16 locations from the saved 68-location registry into @bennie/canon.",
    status: "pending",
  },
  {
    id: "APR-004",
    title: "Confirm 24-Page Format Rule Across All 250 Books",
    agentId: "page",
    tier: "RED",
    category: "Publishing & IP",
    summary:
      "Adopt or adjust the proposed 6-page main story allocation inside the 24-page book layout as the permanent series standard.",
    status: "pending",
  },
  {
    id: "APR-005",
    title: "Lock Production Atlas Coordinates & Label Placement",
    agentId: "bluebow",
    tier: "RED",
    category: "Atlas & Geography",
    summary:
      "Grant final production approval for the 5-page Whiskerly Woods atlas artwork and permanent coordinates before print publication.",
    status: "pending",
  },
  {
    id: "APR-006",
    title: "Daily Canon Continuity & Trail Geometry Audit",
    agentId: "builder",
    tier: "GREEN",
    category: "Atlas & Geography",
    summary:
      "Automated Vitest verification confirming zero duplicate location IDs, valid trail segments, and Bennie's Protected Identity lock.",
    status: "approved",
  },
  {
    id: "APR-007",
    title: "Resolve KDP Paperback Trim Size (8.25×11.25 Portrait vs. 11.25×8.25 Landscape)",
    agentId: "page",
    tier: "RED",
    category: "Publishing & IP",
    summary:
      "Amazon KDP caps custom paperback width at 8.5 inches and requires Premium Color for 24-page books. Confirm portrait 8.25×11.25 for KDP or separate landscape editions via Lulu Direct before formatting all 250 books.",
    status: "approved",
    options: [
      "8.25×11.25 Portrait (Unified KDP + Lulu Direct)",
      "Dual Trim: 8.25×11.25 Portrait (KDP) + 11.25×8.25 Landscape (Lulu Direct)",
    ],
    selectedOption: "8.25×11.25 Portrait (Unified KDP + Lulu Direct)",
  },
  {
    id: "APR-008",
    title: "Approve Bennie Emotional Learning Bible Scope (25 Identified vs. 50-Experience Target)",
    agentId: "bennie-keeper",
    tier: "YELLOW",
    category: "Character Canon",
    summary:
      "25 emotional experiences are identified across existing story plans. Decide whether to lock the 25-emotion set or approve the recommended expansion to 50 emotional & learning experiences (with Blue Bow expressions, affirmations, coping strategies, and Paws Pages) across all 250 books.",
    status: "pending",
    options: [
      "Approve 50-Experience Master Emotional Learning Bible (Recommended)",
      "Keep 25 Identified Emotions for Phase 1",
    ],
    selectedOption: "Approve 50-Experience Master Emotional Learning Bible (Recommended)",
  },
];

export const KDP_PRINT_COMPATIBILITY_SPECS: PrintSpecCheck[] = [
  {
    spec: "24 interior pages",
    kdpStatus: "requires-premium-color",
    detail: "Supported on KDP with Premium Color (Standard Color requires at least 72 pages).",
  },
  {
    spec: "Premium color printing",
    kdpStatus: "compatible",
    detail: "Fully supported on KDP for 24-page children's picture books.",
  },
  {
    spec: "Full-page watercolor illustrations",
    kdpStatus: "compatible",
    detail: "Supported with full-bleed PDF export and bleed margin checks.",
  },
  {
    spec: "8.25 × 11.25-inch portrait",
    kdpStatus: "compatible",
    detail: "Within KDP's 8.5-inch maximum custom paperback width.",
  },
  {
    spec: "11.25 × 8.25-inch landscape",
    kdpStatus: "incompatible",
    detail: "Exceeds KDP's 8.5-inch maximum paperback width; use portrait for KDP or Lulu Direct for landscape.",
  },
];
