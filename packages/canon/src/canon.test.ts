import { describe, expect, it } from "vitest";
import {
  AI_APPROVAL_TIERS,
  AI_OPERATING_RULES_10,
  ALL_LOCATIONS,
  AOE_META,
  AOS_AI_WORKFORCE_30,
  AOS_DEPARTMENTS_10,
  AOS_META,
  AOS_PROGRAM_ROADMAP_12,
  BENNIE_ANIMAL_FRIENDS_18,
  BENNIE_BUILDER_AI_AGENTS,
  BENNIE_EMOTIONS_25,
  BENNIE_PROTECTED_IDENTITY,
  BENNIE_SIBLINGS,
  BIBLE_DIVISIONS,
  BOOK_PRODUCTION_PIPELINE_14,
  BOOK_REGISTRY_250,
  BOOK_VOLUMES,
  CHARACTERS,
  COMMERCE_AI_AGENTS,
  CORE_LOCATIONS,
  CORE_RESIDENTIAL_RULE,
  CUSTOMER_JOURNEY_STEPS,
  EMOTIONAL_LEARNING_BIBLE_META,
  EXPANSION_II_LOCATIONS,
  INITIAL_OWNER_APPROVAL_QUEUE,
  KDP_PRINT_COMPATIBILITY_SPECS,
  LOCATION_BY_ID,
  PERSONALIZED_BOOK_WORKFLOW,
  PHONICS_CHALLENGES,
  POD_PROVIDERS,
  RESIDENTIAL_ESTATE_LOCATIONS,
  SING_WITH_BENNIE_SONGS,
  STANDARD_BOOK_FORMAT_24P,
  STORIES,
  STORE_PRODUCT_EDITIONS,
  TRAILS,
  TRANSIT_LOCATIONS,
  WORLD_CREATURES,
  calculateOrderEconomics,
  formatBookPackageMarkdown,
  generateAutonomousBookPackage,
  validateAutonomousBookPackage,
} from "./index";

describe("Bennie the Cat — Whiskerly Woods Canon Integrity", () => {
  it("contains continuous location IDs LOC-001 through LOC-052 with no duplicates", () => {
    expect(CORE_LOCATIONS).toHaveLength(13);
    expect(EXPANSION_II_LOCATIONS).toHaveLength(27);
    expect(RESIDENTIAL_ESTATE_LOCATIONS).toHaveLength(10);
    expect(TRANSIT_LOCATIONS).toHaveLength(2);
    expect(ALL_LOCATIONS).toHaveLength(52);

    const ids = ALL_LOCATIONS.map((l) => l.id);
    expect(new Set(ids).size).toBe(52);

    for (let i = 1; i <= 52; i++) {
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

  it("protects Bennie's character identity and Magical Blue Bow System (BENNIE-ARCH-002)", () => {
    expect(BENNIE_PROTECTED_IDENTITY.pronouns).toBe("she/her");
    expect(BENNIE_PROTECTED_IDENTITY.species.toLowerCase()).toContain("black tuxedo cat");
    expect(BENNIE_PROTECTED_IDENTITY.protectedTraits).toContain("Gold pendant necklace");
    expect(BENNIE_PROTECTED_IDENTITY.protectedTraits).toContain("One centered, sparkly blue bow");
    expect(BENNIE_PROTECTED_IDENTITY.magicalBlueBowSystem).toHaveLength(7);

    // Ensure all 28 named characters from the Ecosystem Review + 9 village guides are registered
    expect(CHARACTERS.length).toBe(37);
    const names = new Set(CHARACTERS.map((c) => c.name));
    for (const requiredName of [
      "Bennie", "Brucie", "Bear", "Phineas", "Casper", "Sandy",
      "Mama Bella", "Papa Benjamin", "Grandma Mae", "Grandpa Theo",
      "Maple", "Sunny", "Hazel", "Bluebell", "Pip", "Dottie",
      "Fern", "Willow", "Ollie", "Coral", "Luna", "Peanut",
      "Clover", "Rusty", "Ember", "Tilly", "River", "Rico",
    ]) {
      expect(names.has(requiredName)).toBe(true);
    }
  });

  it("validates the 250-book 10-volume publishing registry, 24-page format, and AI approval system", () => {
    expect(BOOK_VOLUMES).toHaveLength(10);
    expect(BOOK_REGISTRY_250).toHaveLength(250);

    const totalPages = STANDARD_BOOK_FORMAT_24P.reduce((sum, s) => sum + s.pageCount, 0);
    expect(totalPages).toBe(24);

    // Books 001-010 are approved
    for (let i = 0; i < 10; i++) {
      expect(BOOK_REGISTRY_250[i].bookNumber).toBe(i + 1);
      expect(BOOK_REGISTRY_250[i].status).toBe("approved");
    }
    expect(BOOK_REGISTRY_250[0].title).toBe("Bennie and the Lost Toy");
    expect(BOOK_REGISTRY_250[0].revisionNote).toContain("ball or little bear");

    // 7 Bennie Builder AI agents and 3 GREEN/YELLOW/RED approval tiers
    expect(BENNIE_BUILDER_AI_AGENTS).toHaveLength(7);
    expect(AI_APPROVAL_TIERS.map((t) => t.tier)).toEqual(["GREEN", "YELLOW", "RED"]);

    const agentIds = new Set(BENNIE_BUILDER_AI_AGENTS.map((a) => a.id));
    for (const task of INITIAL_OWNER_APPROVAL_QUEUE) {
      expect(agentIds.has(task.agentId)).toBe(true);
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

  it("validates BENNIE-AOE-001 Autonomous Order Engine workflows and profit calculator", () => {
    expect(AOE_META.componentId).toBe("BENNIE-AOE-001");
    expect(CUSTOMER_JOURNEY_STEPS).toHaveLength(9);
    expect(COMMERCE_AI_AGENTS).toHaveLength(9);
    expect(STORE_PRODUCT_EDITIONS).toHaveLength(9);
    expect(PERSONALIZED_BOOK_WORKFLOW).toHaveLength(10);

    const econ = calculateOrderEconomics(14.99, 4.1, 3.15, 1.0);
    expect(econ.directExpenses).toBe(8.25);
    expect(econ.contribution).toBe(6.74);
    expect(econ.marginPercent).toBe(45.0);

    // Dual POD providers and KDP print dimension compatibility checks
    expect(POD_PROVIDERS.map((p) => p.name)).toEqual([
      "Amazon KDP",
      "Lulu Direct",
      "IngramSpark",
      "Bookvault",
    ]);
    expect(KDP_PRINT_COMPATIBILITY_SPECS).toHaveLength(5);
    expect(
      KDP_PRINT_COMPATIBILITY_SPECS.find((s) => s.spec.includes("landscape"))?.kdpStatus
    ).toBe("incompatible");
  });

  it("validates BENNIE-AOS-001 (12 Bible divisions, 30 AI roles, 14-step book pipeline, 10 rules, 12 programs)", () => {
    expect(AOS_META.standardId).toBe("BENNIE-AOS-001");
    expect(BIBLE_DIVISIONS).toHaveLength(12);
    expect(AOS_AI_WORKFORCE_30).toHaveLength(30);
    expect(new Set(AOS_AI_WORKFORCE_30.map((a) => a.number)).size).toBe(30);
    expect(BOOK_PRODUCTION_PIPELINE_14).toHaveLength(14);
    expect(AOS_DEPARTMENTS_10).toHaveLength(10);
    expect(AI_OPERATING_RULES_10).toHaveLength(10);
    expect(AOS_PROGRAM_ROADMAP_12).toHaveLength(12);
    expect(AOS_PROGRAM_ROADMAP_12[0].code).toBe("BENNIE-001");
    expect(AOS_PROGRAM_ROADMAP_12[0].priority).toBe("Priority 1");
  });

  it("validates the Bennie Emotional Learning Bible (25 identified emotions + proposed 50-experience target)", () => {
    expect(BENNIE_EMOTIONS_25).toHaveLength(25);
    expect(new Set(BENNIE_EMOTIONS_25.map((e) => e.emotion)).size).toBe(25);
    expect(BENNIE_EMOTIONS_25[0].emotion).toBe("Happiness");
    expect(BENNIE_EMOTIONS_25[24].emotion).toBe("Impatience");
    expect(EMOTIONAL_LEARNING_BIBLE_META.identifiedEmotionCount).toBe(25);
    expect(EMOTIONAL_LEARNING_BIBLE_META.proposedTargetCount).toBe(50);
    expect(EMOTIONAL_LEARNING_BIBLE_META.targetStatus).toBe("proposed-recommendation");
    expect(INITIAL_OWNER_APPROVAL_QUEUE.some((q) => q.id === "APR-008")).toBe(true);
  });

  it("validates the official 4 siblings, 18 animal friends, and 4 bonus World Creatures", () => {
    expect(BENNIE_SIBLINGS).toHaveLength(4);
    expect(BENNIE_SIBLINGS.map((s) => s.name)).toEqual(["Brucie", "Bear", "Phineas", "Casper"]);
    for (const sibling of BENNIE_SIBLINGS) {
      expect(sibling.group).toBe("family");
      expect(sibling.species).toBe("Cat");
      expect(sibling.appearance).toBeTruthy();
      expect(sibling.emotionalRole).toBeTruthy();
    }
    expect(BENNIE_SIBLINGS.find((s) => s.id === "phineas")?.appearance).toContain("round glasses");

    expect(BENNIE_ANIMAL_FRIENDS_18).toHaveLength(18);
    expect(BENNIE_ANIMAL_FRIENDS_18.map((f) => f.name)).toEqual([
      "Sandy", "Hazel", "Maple", "Bluebell", "Pip", "Dottie",
      "Fern", "Willow", "Ollie", "Coral", "Luna", "Peanut",
      "Clover", "Rusty", "Sunny", "Ember", "Tilly", "River",
    ]);
    expect(BENNIE_ANIMAL_FRIENDS_18.find((f) => f.id === "sandy")?.species).toBe("Girl Dog");
    expect(BENNIE_ANIMAL_FRIENDS_18.find((f) => f.id === "hazel")?.species).toBe("Rabbit");
    expect(BENNIE_ANIMAL_FRIENDS_18.find((f) => f.id === "maple")?.species).toBe("Deer");
    expect(BENNIE_ANIMAL_FRIENDS_18.find((f) => f.id === "rusty")?.appearance).toContain("no-red");

    expect(WORLD_CREATURES).toHaveLength(4);
  });

  it("generates and QA-validates 24-page canon-locked KDP book packages across all 250 books", () => {
    for (const num of [1, 3, 25, 100, 250]) {
      const pkg = generateAutonomousBookPackage(num);
      expect(pkg.bookNumber).toBe(num);
      expect(pkg.pages).toHaveLength(24);
      expect(pkg.pages.filter((p) => p.section === "Main Story")).toHaveLength(6);
      expect(pkg.pages.filter((p) => p.section === "Short Story 1")).toHaveLength(3);
      expect(pkg.pages.filter((p) => p.section === "Short Story 2")).toHaveLength(3);
      expect(pkg.pages.filter((p) => p.section === "Short Story 3")).toHaveLength(3);
      expect(pkg.pages.filter((p) => p.section === "Whiskerly Woods Atlas")).toHaveLength(5);
      for (const atlasPage of pkg.pages.filter((p) => p.section === "Whiskerly Woods Atlas")) {
        expect(atlasPage.mapSvg).toContain("<svg");
        expect(atlasPage.mapSvg).toContain(atlasPage.locationId);
      }
      expect(pkg.routeStops.length).toBeGreaterThanOrEqual(3);
      expect(pkg.kdpMetadata.pageCount).toBe(24);
      expect(pkg.kdpMetadata.trimSize).toContain("No Bleed");
      expect(pkg.kdpMetadata.keywords).toHaveLength(7);
      expect(pkg.kdpMetadata.categories).toHaveLength(3);
      expect(pkg.qaReport.readyForOwnerApproval).toBe(true);
      expect(pkg.qaReport.passedCount).toBe(pkg.qaReport.totalCount);

      const md = formatBookPackageMarkdown(pkg);
      expect(md).toContain(pkg.bookCode);
      expect(md).toContain("### Page 24");
    }

    const book1 = generateAutonomousBookPackage(1);
    const book1MainText = book1.pages
      .filter((p) => p.section === "Main Story")
      .map((p) => p.bodyText.toLowerCase())
      .join(" ");
    expect(book1MainText).toContain("lost toy");
    expect(book1MainText).toContain("little bear");

    // APR-001: gold pendant necklace must appear across all 6 main-story spreads.
    const book1MainPages = book1.pages.filter((p) => p.section === "Main Story");
    expect(book1MainPages).toHaveLength(6);
    for (const page of book1MainPages) {
      expect(`${page.bodyText} ${page.illustrationPrompt}`.toLowerCase()).toContain("gold pendant");
    }
    expect(book1.qaReport.checks.find((c) => c.id === "protected-gold-pendant")?.passed).toBe(true);

    // APR-007: locked KDP trim is 8.25 x 11.25 in Portrait, not the old 8.5 x 8.5 square.
    expect(book1.kdpMetadata.trimSize).toContain("8.25 × 11.25 in Portrait");

    const brokenPages = book1.pages.map((p, i) =>
      i === 5 ? { ...p, bodyText: "Bennie saw a bright red barn." } : p
    );
    const qa = validateAutonomousBookPackage({ ...book1, pages: brokenPages });
    expect(qa.readyForOwnerApproval).toBe(false);
    expect(qa.checks.find((c) => c.id === "no-red-rule")?.passed).toBe(false);
  });
});
