export * from "./types";
export { CORE_LOCATIONS } from "./locations-core";
export { EXPANSION_II_LOCATIONS } from "./locations-expansion";
export {
  CORE_RESIDENTIAL_RULE,
  RESIDENTIAL_ESTATE_LOCATIONS,
} from "./locations-estates";
export { TRANSIT_LOCATIONS } from "./locations-transit";
export {
  BENNIE_ANIMAL_FRIENDS_18,
  BENNIE_PROTECTED_IDENTITY,
  BENNIE_SIBLINGS,
  CHARACTERS,
  WORLD_CREATURES,
} from "./characters";
export { TRAILS } from "./trails";
export { STORIES } from "./stories";
export { PHONICS_CHALLENGES, SING_WITH_BENNIE_SONGS } from "./phonics";
export {
  AI_APPROVAL_TIERS,
  BENNIE_BUILDER_AI_AGENTS,
  BOOK_REGISTRY_250,
  BOOK_VOLUMES,
  ECOSYSTEM_META,
  INITIAL_OWNER_APPROVAL_QUEUE,
  KDP_PRINT_COMPATIBILITY_SPECS,
  STANDARD_BOOK_FORMAT_24P,
} from "./publishing";
export {
  AOE_META,
  COMMERCE_AI_AGENTS,
  CUSTOMER_JOURNEY_STEPS,
  ILLUSTRATIVE_CEO_DAILY_SNAPSHOT,
  KDP_SELECT_CAUTION,
  PERSONALIZED_BOOK_WORKFLOW,
  POD_PROVIDERS,
  STORE_PRODUCT_EDITIONS,
  calculateOrderEconomics,
} from "./commerce";
export {
  AI_OPERATING_RULES_10,
  AOS_AI_WORKFORCE_30,
  AOS_DEPARTMENTS_10,
  AOS_META,
  AOS_PROGRAM_ROADMAP_12,
  BIBLE_DIVISIONS,
  BOOK_PRODUCTION_PIPELINE_14,
} from "./operations";
export {
  BENNIE_EMOTIONS_25,
  EMOTIONAL_LEARNING_BIBLE_META,
} from "./emotions";
export {
  buildWhiskerlyRouteMapSvg,
  formatBookPackageMarkdown,
  generateAutonomousBookPackage,
  validateAutonomousBookPackage,
  type AutonomousBookPackage,
  type AutonomousBookPage,
  type CanonQaCheckResult,
  type CanonQaReport,
  type KdpMetadataPackage,
  type RouteAtlasStop,
} from "./bookPipeline";

import { CORE_LOCATIONS } from "./locations-core";
import { EXPANSION_II_LOCATIONS } from "./locations-expansion";
import { RESIDENTIAL_ESTATE_LOCATIONS } from "./locations-estates";
import { TRANSIT_LOCATIONS } from "./locations-transit";
import type { DistrictId, WorldLocation } from "./types";

export const ALL_LOCATIONS: WorldLocation[] = [
  ...CORE_LOCATIONS,
  ...EXPANSION_II_LOCATIONS,
  ...RESIDENTIAL_ESTATE_LOCATIONS,
  ...TRANSIT_LOCATIONS,
];

export const LOCATION_BY_ID: Record<string, WorldLocation> = Object.fromEntries(
  ALL_LOCATIONS.map((loc) => [loc.id, loc])
);

export const DISTRICTS: Array<{
  id: DistrictId;
  label: string;
  color: string;
  bgTint: string;
  description: string;
}> = [
  {
    id: "village-center",
    label: "Village Center",
    color: "#d97706",
    bgTint: "#fef3c7",
    description: "Friendship Square, Great Oak Library, civic halls, cafés, and village shops.",
  },
  {
    id: "school-cultural",
    label: "School & Cultural District",
    color: "#7c3aed",
    bgTint: "#ede9fe",
    description: "Whiskerly Woods Schoolhouse, Music House, Art Cottage, and Acorn Park.",
  },
  {
    id: "bluebell-hollow",
    label: "Bluebell Hollow",
    color: "#2563eb",
    bgTint: "#dbeafe",
    description: "Health Cottage, Petal's Garden Shop, Button's Sewing Cottage, Bumble's Honey Shop, and Silverbrook Stream.",
  },
  {
    id: "blue-bow-woods",
    label: "Blue Bow Woods",
    color: "#059669",
    bgTint: "#d1fae5",
    description: "Ancient forest home to the Wishing Tree, Crystal Caves, Enchanted Grove, Sunbeam Meadow, and Moonlight Lake.",
  },
  {
    id: "starview-mountains",
    label: "Starview Mountains",
    color: "#4f46e5",
    bgTint: "#e0e7ff",
    description: "Whisper Falls, Starview Lookout, mountain ridges, and Camping Meadow.",
  },
  {
    id: "coastal-shore",
    label: "Coastal Shore",
    color: "#ea580c",
    bgTint: "#ffedd5",
    description: "Sunset Beach, Seashell Trail, and Lighthouse Point.",
  },
  {
    id: "residential-estates",
    label: "Residential Estates",
    color: "#15803d",
    bgTint: "#dcfce7",
    description: "Spacious, individually designed character estates separated by woodland, meadows, and streams.",
  },
];
