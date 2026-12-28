import type { WorldLocation } from "./types";

/**
 * LOC-051 through LOC-052 — Transit & Regional Gateway Locations (BENNIE-ARCH-002)
 * Established in the Complete Ecosystem Review for world adventures and community travel.
 */
export const TRANSIT_LOCATIONS: WorldLocation[] = [
  {
    id: "LOC-051",
    name: "Bluebell Skies Airport",
    block: "transit",
    category: "civic",
    districtId: "coastal-shore",
    districtLabel: "Coastal Shore · Gateway",
    type: "Storybook Regional Airport",
    mapSymbol: "Blue Plane + Cloud",
    icon: "✈️",
    summary:
      "A gentle, whimsical woodland-and-coastal airstrip where Bennie and her family launch Volume 9–10 World Adventures.",
    permanentAreas: [
      "Bluebell Terminal Lounge",
      "Baggage & Passport Desk",
      "Observation Window Deck",
      "Sunlit Runway Meadow",
      "Pilot's Weather Tower",
    ],
    meetingAreas: ["Bluebell Terminal Lounge", "Observation Window Deck"],
    storyUses: [
      "World Adventures departures and arrivals",
      "Managing excitement and travel jitters",
      "Learning about maps, passports, and distant places",
    ],
    emotionalPurpose: "Big dreams, brave curiosity, safe preparation and welcoming homecomings.",
    coords: { x: 875, y: 690 },
  },
  {
    id: "LOC-052",
    name: "Paws & Paths Bus Depot",
    block: "transit",
    category: "civic",
    districtId: "village-center",
    districtLabel: "Village Center · Transit Hub",
    type: "Community Bus Depot",
    mapSymbol: "Bus + Pawprint",
    icon: "🚌",
    summary:
      "A cheerful timber-roofed community bus depot near Whiskerly Rails Station connecting school field trips, village outings, and coastal picnics.",
    permanentAreas: [
      "Route Map Board",
      "Covered Boarding Bench",
      "Ticket & Schedule Kiosk",
      "Driver's Tea Counter",
      "Flowerpot Turnaround",
    ],
    meetingAreas: ["Route Map Board", "Covered Boarding Bench"],
    storyUses: [
      "Schoolhouse field trips",
      "Waiting patiently and taking turns boarding",
      "Reading signs, schedules, and destination names",
    ],
    emotionalPurpose: "Patience, community travel, teamwork and safe independence.",
    coords: { x: 705, y: 550 },
  },
];
