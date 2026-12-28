import type { Trail } from "./types";

/**
 * Fixed trails on the Whiskerly Woods World Atlas (1200x800).
 * Roads and trails remain geographically consistent across every book.
 */
export const TRAILS: Trail[] = [
  {
    id: "trail-bennies-bow",
    name: "Bennie's Bow Trail",
    description:
      "The signature winding lane leading from Bennie's Cottage west toward Village Center and north into Blue Bow Woods.",
    points: [
      { x: 965, y: 295 },
      { x: 895, y: 345 },
      { x: 855, y: 405 },
      { x: 760, y: 395 },
      { x: 695, y: 425 },
      { x: 645, y: 365 },
    ],
    connectedLocationIds: ["LOC-041", "LOC-045", "LOC-001", "LOC-015", "LOC-002"],
  },
  {
    id: "trail-acorn",
    name: "Acorn Trail",
    description:
      "The main village thoroughfare connecting Great Oak Library, Friendship Square, Schoolhouse, Music House, and southern estates.",
    points: [
      { x: 515, y: 325 },
      { x: 565, y: 300 },
      { x: 645, y: 365 },
      { x: 585, y: 420 },
      { x: 640, y: 545 },
      { x: 825, y: 585 },
      { x: 920, y: 505 },
    ],
    connectedLocationIds: ["LOC-004", "LOC-016", "LOC-002", "LOC-006", "LOC-012", "LOC-046", "LOC-043"],
  },
  {
    id: "trail-bluebell",
    name: "Bluebell Hollow Lane",
    description:
      "Crosses Bluebell Bridge from Friendship Square into Bluebell Hollow's cottages and shops.",
    points: [
      { x: 585, y: 420 },
      { x: 455, y: 410 },
      { x: 405, y: 430 },
      { x: 295, y: 410 },
      { x: 235, y: 465 },
      { x: 345, y: 485 },
      { x: 290, y: 535 },
    ],
    connectedLocationIds: ["LOC-006", "LOC-030", "LOC-009", "LOC-018", "LOC-019", "LOC-027", "LOC-028"],
  },
  {
    id: "trail-enchanted-grove",
    name: "Enchanted Grove Trail",
    description:
      "Leads north from Great Oak Library and Music House into Blue Bow Woods, the Wishing Tree, Crystal Caves, and Enchanted Grove.",
    points: [
      { x: 565, y: 300 },
      { x: 565, y: 185 },
      { x: 495, y: 145 },
      { x: 410, y: 165 },
      { x: 565, y: 185 },
      { x: 645, y: 125 },
    ],
    connectedLocationIds: ["LOC-016", "LOC-003", "LOC-031", "LOC-032", "LOC-037"],
  },
  {
    id: "trail-sunbeam-meadow",
    name: "Sunbeam Meadow Trail",
    description:
      "Connects Enchanted Grove, Sunbeam Meadow, Moonlight Lake, Oliver's Fernwood Cabin, and Bear's Clover Meadow Estate.",
    points: [
      { x: 645, y: 125 },
      { x: 745, y: 135 },
      { x: 785, y: 205 },
      { x: 920, y: 175 },
      { x: 965, y: 295 },
      { x: 1055, y: 390 },
    ],
    connectedLocationIds: ["LOC-037", "LOC-036", "LOC-005", "LOC-050", "LOC-041", "LOC-042"],
  },
  {
    id: "trail-whisper-falls",
    name: "Whisper Falls Trail",
    description:
      "Climbs northwest from Bluebell Hollow alongside Silverbrook Stream to Whisper Falls.",
    points: [
      { x: 405, y: 430 },
      { x: 350, y: 360 },
      { x: 325, y: 245 },
    ],
    connectedLocationIds: ["LOC-009", "LOC-010", "LOC-033"],
  },
  {
    id: "trail-starview",
    name: "Starview Trail",
    description:
      "A gentle mountain trail climbing from Whisper Falls to Starview Mountains and Starview Lookout.",
    points: [
      { x: 325, y: 245 },
      { x: 255, y: 115 },
      { x: 185, y: 155 },
      { x: 165, y: 285 },
    ],
    connectedLocationIds: ["LOC-033", "LOC-035", "LOC-034", "LOC-040"],
  },
  {
    id: "trail-seashell",
    name: "Seashell Trail",
    description:
      "Winds southwest from Village Center and southern estates to Sunset Beach.",
    points: [
      { x: 640, y: 545 },
      { x: 565, y: 660 },
      { x: 400, y: 675 },
      { x: 255, y: 675 },
    ],
    connectedLocationIds: ["LOC-012", "LOC-049", "LOC-038"],
  },
  {
    id: "trail-lighthouse",
    name: "Lighthouse Trail",
    description:
      "Follows the coastal cliff meadow from Sunset Beach out to Lighthouse Point.",
    points: [
      { x: 255, y: 675 },
      { x: 185, y: 670 },
      { x: 120, y: 645 },
    ],
    connectedLocationIds: ["LOC-038", "LOC-039"],
  },
];
