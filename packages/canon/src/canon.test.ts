import { describe, expect, it } from "vitest";
import {
  ALL_LOCATIONS,
  CHARACTERS,
  CORE_LOCATIONS,
  CORE_RESIDENTIAL_RULE,
  EXPANSION_II_LOCATIONS,
  LOCATION_BY_ID,
  PHONICS_CHALLENGES,
  RESIDENTIAL_ESTATE_LOCATIONS,
  SING_WITH_BENNIE_SONGS,
  STORIES,
  TRAILS,
} from "./index";

describe("Bennie the Cat — Whiskerly Woods Canon Integrity", () => {
  it("contains continuous location IDs LOC-001 through LOC-050 with no duplicates", () => {
    expect(CORE_LOCATIONS).toHaveLength(13);
    expect(EXPANSION_II_LOCATIONS).toHaveLength(27);
    expect(RESIDENTIAL_ESTATE_LOCATIONS).toHaveLength(10);
    expect(ALL_LOCATIONS).toHaveLength(50);

    const ids = ALL_LOCATIONS.map((l) => l.id);
    expect(new Set(ids).size).toBe(50);

    for (let i = 1; i <= 50; i++) {
      const expected = `LOC-${String(i).padStart(3, "0")}`;
      expect(LOCATION_BY_ID[expected]).toBeDefined();
    }
  });

  it("places every location within the fixed 1200x800 World Atlas bounds", () => {
    for (const loc of ALL_LOCATIONS) {
      expect(loc.coords.x).toBeGreaterThanOrEqual(40);
      expect(loc.coords.x).toBeLessThanOrEqual(1160);
      expect(loc.coords.y).toBeGreaterThanOrEqual(40);
      expect(loc.coords.y).toBeLessThanOrEqual(760);
    }
  });

  it("enforces the Core Residential Rule on all LOC-041+ estates (spacious, distinct, complete metadata)", () => {
    expect(CORE_RESIDENTIAL_RULE.headline).toContain("No row houses");

    for (const estateLoc of RESIDENTIAL_ESTATE_LOCATIONS) {
      expect(estateLoc.estate).toBeDefined();
      expect(estateLoc.estate!.officialPropertyName.length).toBeGreaterThan(3);
      expect(estateLoc.estate!.architecture.length).toBeGreaterThan(10);
      expect(estateLoc.estate!.continuityRestrictions.length).toBeGreaterThan(0);
    }

    // Verify no two residential estates overlap tightly (minimum 55px spacing on 1200x800 map)
    for (let i = 0; i < RESIDENTIAL_ESTATE_LOCATIONS.length; i++) {
      for (let j = i + 1; j < RESIDENTIAL_ESTATE_LOCATIONS.length; j++) {
        const a = RESIDENTIAL_ESTATE_LOCATIONS[i].coords;
        const b = RESIDENTIAL_ESTATE_LOCATIONS[j].coords;
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        expect(dist).toBeGreaterThanOrEqual(55);
      }
    }
  });

  it("validates every Story Geography Record references real canon locations and follows fixed trail segments", () => {
    expect(STORIES.length).toBeGreaterThanOrEqual(4);

    // Build undirected set of all fixed trail edges
    const edgeKey = (a: { x: number; y: number }, b: { x: number; y: number }) => {
      const p1 = `${a.x},${a.y}`;
      const p2 = `${b.x},${b.y}`;
      return p1 < p2 ? `${p1}|${p2}` : `${p2}|${p1}`;
    };
    const trailEdges = new Set<string>();
    for (const trail of TRAILS) {
      for (let i = 0; i < trail.points.length - 1; i++) {
        trailEdges.add(edgeKey(trail.points[i], trail.points[i + 1]));
      }
    }

    for (const story of STORIES) {
      expect(LOCATION_BY_ID[story.geography.startingLocationId]).toBeDefined();
      expect(LOCATION_BY_ID[story.geography.primaryLocationId]).toBeDefined();
      expect(story.geography.interiorStoryAreas.length).toBeGreaterThanOrEqual(4);
      expect(story.pages.length).toBeGreaterThanOrEqual(4);

      const pts = story.geography.travelRoutePoints;
      expect(pts.length).toBeGreaterThanOrEqual(2);
      for (let i = 0; i < pts.length - 1; i++) {
        expect(trailEdges.has(edgeKey(pts[i], pts[i + 1]))).toBe(true);
      }
    }
  });

  it("validates trails, characters, phonics challenges, and Sing With Bennie songs reference valid locations", () => {
    for (const trail of TRAILS) {
      for (const id of trail.connectedLocationIds) {
        expect(LOCATION_BY_ID[id]).toBeDefined();
      }
    }
    for (const char of CHARACTERS) {
      if (char.homeLocationId) expect(LOCATION_BY_ID[char.homeLocationId]).toBeDefined();
      if (char.workLocationId) expect(LOCATION_BY_ID[char.workLocationId]).toBeDefined();
    }
    for (const ch of PHONICS_CHALLENGES) {
      expect(LOCATION_BY_ID[ch.locationId]).toBeDefined();
      expect(ch.tiles.join("")).toBe(ch.targetWord);
    }
    for (const song of SING_WITH_BENNIE_SONGS) {
      expect(song.locationId).toBe("LOC-016");
      expect(song.melodyNotes.length).toBeGreaterThan(0);
    }
  });
});
