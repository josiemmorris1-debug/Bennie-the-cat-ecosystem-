export type LocationBlock =
  | "core"          // LOC-001 through LOC-013
  | "expansion-ii"  // LOC-014 through LOC-040 (from PR #1)
  | "estates"       // LOC-041 through LOC-050 (Residential Estates)
  | "transit";      // LOC-051 through LOC-052 (Transit Hubs from BENNIE-ARCH-002)

export type LocationCategory =
  | "civic"
  | "shop"
  | "education-arts"
  | "nature-magic"
  | "coastal"
  | "residential";

export type DistrictId =
  | "village-center"
  | "school-cultural"
  | "bluebell-hollow"
  | "blue-bow-woods"
  | "starview-mountains"
  | "coastal-shore"
  | "residential-estates";

export interface ResidentialEstateDetails {
  officialPropertyName: string;
  architecture: string;
  acreageScale: string;
  privateGarden: string;
  woodlandSection: string;
  privatePath: string;
  mainTrailConnection: string;
  outdoorMeetingLocation: string;
  activityArea: string;
  nearbyLandmarks: string[];
  continuityRestrictions: string[];
}

export interface WorldLocation {
  id: string; // e.g., "LOC-001"
  name: string;
  block: LocationBlock;
  category: LocationCategory;
  districtId: DistrictId;
  districtLabel: string;
  type: string;
  primaryCharacters?: string[];
  mapSymbol: string;
  icon: string; // emoji/glyph for map pin
  summary: string;
  permanentAreas: string[];
  meetingAreas?: string[];
  storyUses?: string[];
  bennieConnection?: string;
  connectedTrail?: string;
  emotionalPurpose: string;
  notes?: string;
  /** Fixed Whiskerly Woods World Atlas coordinates (viewBox 0 0 1200 800) */
  coords: { x: number; y: number };
  estate?: ResidentialEstateDetails;
}

export interface Character {
  id: string;
  name: string;
  role: string;
  species: string;
  group: "family" | "village-guide" | "friend";
  relationship?:
    | "heroine"
    | "parent"
    | "grandparent"
    | "sibling"
    | "animal-friend"
    | "community-friend"
    | "village-guide";
  homeLocationId?: string;
  workLocationId?: string;
  appearance?: string;
  portraitAsset?: string;
  personality: string;
  emotionalRole?: string;
  readingTrait: string;
  signatureItem: string;
  color: string;
}

export interface WorldCreature {
  id: string;
  name: string;
  description: string;
  sceneRole: string;
  icon: string;
}

export interface Trail {
  id: string;
  name: string;
  description: string;
  /** Ordered SVG polyline points on the fixed 1200x800 World Atlas */
  points: Array<{ x: number; y: number }>;
  connectedLocationIds: string[];
}

export interface SightWord {
  word: string;
  phonics: string;
  meaning: string;
  example: string;
}

export interface StoryPage {
  pageNumber: number;
  title: string;
  text: string;
  interiorArea?: string;
  illustrationEmoji: string;
  illustrationCaption: string;
  focusWords: string[];
}

export interface StoryGeographyRecord {
  startingLocationId: string;
  travelRouteTrails: string[];
  travelRoutePoints: Array<{ x: number; y: number }>;
  primaryLocationId: string;
  interiorStoryAreas: string[];
  meetingPoint: string;
  returnRouteDescription: string;
}

export interface StoryBook {
  id: string;
  bookNumber: number;
  title: string;
  subtitle: string;
  readingLevel: "Pre-Reader" | "Early Reader" | "Growing Reader";
  phonicsFocus: string;
  emotionalTheme: string;
  coverColor: string;
  coverEmoji: string;
  geography: StoryGeographyRecord;
  sightWords: SightWord[];
  pages: StoryPage[];
  comprehensionQuestions: Array<{
    question: string;
    options: string[];
    correctIndex: number;
    hint: string;
  }>;
}

export interface SingAlongSong {
  id: string;
  title: string;
  locationId: string;
  phonicsTheme: string;
  tempoBpm: number;
  description: string;
  /** Simple scale frequencies (Hz) for Web Audio API melody preview */
  melodyNotes: Array<{ freq: number; duration: number; lyricChunk: string }>;
  fullLyrics: string[];
  activityTip: string;
}

export interface PhonicsChallenge {
  id: string;
  targetWord: string;
  hint: string;
  locationId: string;
  phonicsPattern: string;
  tiles: string[]; // ordered sound chunks e.g. ["b", "oo", "k"]
  distractors: string[];
}

export interface BlueBowEmotion {
  emotion: "Peaceful" | "Happy" | "Excited" | "Loved" | "Sad" | "Uncertain" | "Brave";
  bowEffect: string;
  accentColor: string;
  storyCue: string;
}

export interface ProtectedCharacterIdentity {
  characterId: string;
  name: string;
  pronouns: string;
  species: string;
  protectedTraits: string[];
  personality: string;
  illustrationStyle: string;
  magicalBlueBowSystem: BlueBowEmotion[];
}

export type BookApprovalStatus =
  | "approved"
  | "proposed"
  | "in-production"
  | "needs-revision";

export interface BookVolume {
  volumeNumber: number;
  bookRange: string;
  startBook: number;
  endBook: number;
  theme: string;
  verified: boolean;
}

export interface BookPlanEntry {
  bookNumber: number;
  volumeNumber: number;
  title: string;
  status: BookApprovalStatus;
  theme: string;
  primaryLocationId?: string;
  revisionNote?: string;
}

export interface BookPageAllocation {
  pages: string;
  section: string;
  pageCount: number;
  description: string;
}

export type ApprovalTier = "GREEN" | "YELLOW" | "RED";

export interface ApprovalTierRule {
  tier: ApprovalTier;
  label: string;
  authority: string;
  description: string;
  examples: string[];
}

export interface AiAgent {
  id: string;
  name: string;
  responsibility: string;
  defaultTier: ApprovalTier;
  focusArea: string;
  status: "active-foundation" | "planned-live-ai";
}

export interface OwnerApprovalTask {
  id: string;
  title: string;
  agentId: string;
  tier: ApprovalTier;
  category: "Book Production" | "Character Canon" | "Atlas & Geography" | "Publishing & IP";
  summary: string;
  status: "pending" | "approved" | "revision-requested";
  bookNumber?: number;
  options?: string[];
  selectedOption?: string;
}

export type ProductFormat =
  | "printed-storybook"
  | "ebook"
  | "audiobook"
  | "coloring-pdf"
  | "educational-worksheet"
  | "membership"
  | "personalized-book"
  | "merchandise"
  | "book-volume";

export interface StoreProductEdition {
  id: string;
  format: ProductFormat;
  label: string;
  fulfillmentType: "print-on-demand" | "digital-instant" | "personalized-pod";
  automatedAction: string;
  samplePriceUsd: number;
  samplePrintingCostUsd: number;
  sampleShippingCostUsd: number;
  sampleFeeCostUsd: number;
}

export interface CommerceAiAgent {
  id: string;
  name: string;
  assignedTask: string;
  stage: "request" | "verification" | "checkout" | "fulfillment" | "finance" | "supervision";
}

export interface OrderEconomics {
  sellingPrice: number;
  printingCost: number;
  shippingCost: number;
  processingFees: number;
  directExpenses: number;
  contribution: number;
  marginPercent: number;
}

export interface PodProvider {
  id: string;
  name: string;
  bestUse: string;
  recommendation: "Launch Provider" | "Phase 2 Direct Store" | "Future Expansion" | "Future Option";
  printOnDemand: boolean;
  independentCheckout: boolean;
  personalizedApi: boolean;
  brandedFulfillment: string;
  notes: string;
}

export interface PrintSpecCheck {
  spec: string;
  kdpStatus: "compatible" | "requires-premium-color" | "incompatible";
  detail: string;
}

export interface BibleDivision {
  id: string;
  name: string;
  governs: string;
  status: "active-canon" | "planned-expansion";
}

export type AosDepartment =
  | "Management"
  | "Publishing"
  | "Illustration"
  | "Education"
  | "Website & App"
  | "Sales"
  | "Customer Service"
  | "Marketing"
  | "Fulfillment"
  | "Finance"
  | "Security & Compliance";

export interface AosAgentRole {
  number: number;
  id: string;
  name: string;
  department: AosDepartment;
  responsibility: string;
  readsBibleDivisions: string[];
}

export interface BookProductionStep {
  step: number;
  title: string;
  ownerAgent: string;
  detail: string;
  qaGate?: boolean;
}

export interface AosDepartmentSummary {
  department: string;
  responsibilities: string;
}

export interface AosProgramItem {
  code: string;
  system: string;
  priority: "Priority 1" | "Core Foundation" | "Planned Live Automation";
  foundationStatus: "in-repo-foundation" | "planned";
}

export interface EmotionalLearningEntry {
  number: number;
  id: string;
  emotion: string;
  category: "Joy & Connection" | "Big Feelings" | "Growth & Courage" | "Calm & Reflection";
  blueBowExpression: string;
  accentColor: string;
  affirmation: string;
  copingStrategy: string;
  pawsPageActivity: string;
  status: "identified-in-plans" | "proposed-expansion";
}
