export type LocationBlock =
  | "core"          // LOC-001 through LOC-013
  | "expansion-ii"  // LOC-014 through LOC-040 (from PR #1)
  | "estates";      // LOC-041 onward (Residential Estates)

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
  homeLocationId?: string;
  workLocationId?: string;
  personality: string;
  readingTrait: string;
  signatureItem: string;
  color: string;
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
