import { useEffect, useMemo, useState } from "react";
import {
  ALL_LOCATIONS,
  BENNIE_ANIMAL_FRIENDS_18,
  BENNIE_EMOTIONS_25,
  BENNIE_PROTECTED_IDENTITY,
  BENNIE_SIBLINGS,
  CHARACTERS,
  CORE_RESIDENTIAL_RULE,
  EMOTIONAL_LEARNING_BIBLE_META,
  LOCATION_BY_ID,
  TRAILS,
  WORLD_CREATURES,
  type EmotionalLearningEntry,
  type LocationBlock,
  type OwnerApprovalTask,
} from "@bennie/canon";
import { BookMarked, Compass, Home, Search, ShieldCheck, Sparkles, Users } from "lucide-react";

type BibleSection = "bennie-identity" | "locations" | "characters" | "residential-rule" | "trails";

const CHARACTER_PORTRAIT_IDS = new Set([
  "bennie",
  "mama-bella",
  "papa-benjamin",
  "grandma-mae",
  "grandpa-theo",
  "brucie",
  "bear",
  "phineas",
  "casper",
  "sandy",
  "hazel",
  "maple",
  "bluebell",
  "pip",
  "dottie",
  "fern",
  "willow",
  "ollie",
  "coral",
  "luna",
  "peanut",
  "clover",
  "rusty",
  "sunny",
  "ember",
  "tilly",
  "river",
]);

export function WorldBible() {
  const [section, setSection] = useState<BibleSection>("characters");
  const [selectedEmotion, setSelectedEmotion] = useState(
    BENNIE_PROTECTED_IDENTITY.magicalBlueBowSystem[0]
  );
  const [selectedBibleEmotion, setSelectedBibleEmotion] = useState<EmotionalLearningEntry>(
    BENNIE_EMOTIONS_25[0]
  );
  const [emotionCategory, setEmotionCategory] = useState<
    EmotionalLearningEntry["category"] | "All"
  >("All");
  const [apr008Task, setApr008Task] = useState<OwnerApprovalTask | null>(() => {
    try {
      const saved = window.localStorage.getItem("bennie-master-studio-queue-v1");
      if (!saved) return null;
      const list = JSON.parse(saved) as OwnerApprovalTask[];
      return list.find((t) => t.id === "APR-008") ?? null;
    } catch {
      return null;
    }
  });
  const [blockFilter, setBlockFilter] = useState<LocationBlock | "all">("all");
  const [characterFilter, setCharacterFilter] = useState<
    "all" | "siblings" | "family" | "friends-18" | "guides"
  >("all");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const syncApr008 = () => {
      try {
        const saved = window.localStorage.getItem("bennie-master-studio-queue-v1");
        if (!saved) {
          setApr008Task(null);
          return;
        }
        const list = JSON.parse(saved) as OwnerApprovalTask[];
        setApr008Task(list.find((t) => t.id === "APR-008") ?? null);
      } catch {
        // ignore storage errors
      }
    };
    window.addEventListener("storage", syncApr008);
    return () => window.removeEventListener("storage", syncApr008);
  }, []);

  const filteredEmotions = useMemo(
    () =>
      emotionCategory === "All"
        ? BENNIE_EMOTIONS_25
        : BENNIE_EMOTIONS_25.filter((e) => e.category === emotionCategory),
    [emotionCategory]
  );

  const activeBibleEmotion = useMemo(
    () =>
      filteredEmotions.find((e) => e.id === selectedBibleEmotion.id) ??
      filteredEmotions[0] ??
      BENNIE_EMOTIONS_25[0],
    [filteredEmotions, selectedBibleEmotion.id]
  );

  const filteredLocations = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_LOCATIONS.filter((loc) => {
      if (blockFilter !== "all" && loc.block !== blockFilter) return false;
      if (!q) return true;
      return (
        loc.id.toLowerCase().includes(q) ||
        loc.name.toLowerCase().includes(q) ||
        loc.districtLabel.toLowerCase().includes(q) ||
        loc.emotionalPurpose.toLowerCase().includes(q) ||
        loc.permanentAreas.some((a) => a.toLowerCase().includes(q))
      );
    });
  }, [blockFilter, query]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-3xl border border-[#e8dcc8] bg-[#fffdf8] p-5 shadow-sm">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-800">
          <BookMarked className="h-3.5 w-3.5" />
          Master Canon Registry · Books · Atlas · App · Games · Printables
        </div>
        <h1 className="mt-2 font-display text-2xl font-bold text-[#2b241d] sm:text-3xl">
          Whiskerly Woods World Bible
        </h1>
        <p className="mt-1 text-sm text-[#6b5d4d]">
          Single source of truth for Bennie&apos;s Protected Identity, all {ALL_LOCATIONS.length}{" "}
          canonical locations (LOC-001–LOC-052), {CHARACTERS.length} characters, trails, and
          Residential Estate continuity rules.
        </p>

        {/* Sub-tabs */}
        <div className="mt-4 flex flex-wrap gap-2">
          {[
            { id: "bennie-identity" as const, label: "Bennie & Blue Bow", icon: Sparkles },
            { id: "locations" as const, label: `Locations (${ALL_LOCATIONS.length})`, icon: Compass },
            { id: "characters" as const, label: `Characters (${CHARACTERS.length})`, icon: Users },
            { id: "residential-rule" as const, label: "Core Residential Rule", icon: ShieldCheck },
            { id: "trails" as const, label: `Trails (${TRAILS.length})`, icon: Home },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = section === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setSection(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold transition ${
                  active
                    ? "bg-[#2b241d] text-white"
                    : "bg-[#f3eadb] text-[#574a3c] hover:bg-[#e8dcc8]"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* BENNIE'S PROTECTED IDENTITY & MAGICAL BLUE BOW */}
      {section === "bennie-identity" && (
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border-2 border-blue-200 bg-gradient-to-br from-[#eff6ff] to-[#fffdf8] p-6 space-y-4">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-3 py-1 text-xs font-extrabold text-white">
              🎀 PROTECTED CHARACTER IDENTITY (CANON LOCK)
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-[#2b241d]">
                {BENNIE_PROTECTED_IDENTITY.name} ({BENNIE_PROTECTED_IDENTITY.pronouns})
              </h2>
              <p className="mt-1 text-sm font-semibold text-blue-800">
                {BENNIE_PROTECTED_IDENTITY.species}
              </p>
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
              {BENNIE_PROTECTED_IDENTITY.protectedTraits.map((trait) => (
                <div
                  key={trait}
                  className="rounded-xl border border-blue-100 bg-white px-3 py-2 text-xs font-bold text-[#2b241d]"
                >
                  ✓ {trait}
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-white/90 border border-blue-100 p-4 text-xs space-y-1.5 text-[#4f4337]">
              <div>
                <strong>Personality:</strong> {BENNIE_PROTECTED_IDENTITY.personality}
              </div>
              <div>
                <strong>Illustration Style:</strong> {BENNIE_PROTECTED_IDENTITY.illustrationStyle}
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-[#e8dcc8] bg-[#fffdf8] p-6 space-y-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#2b241d]">
                The Magical Blue Bow System
              </h2>
              <p className="mt-1 text-xs text-[#6b5d4d]">
                Tap an emotion to see how Bennie&apos;s centered sparkly blue bow expresses her
                feelings across stories.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {BENNIE_PROTECTED_IDENTITY.magicalBlueBowSystem.map((item) => {
                const active = selectedEmotion.emotion === item.emotion;
                return (
                  <button
                    key={item.emotion}
                    onClick={() => setSelectedEmotion(item)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold transition ${
                      active
                        ? "text-white shadow-sm"
                        : "border border-[#e3d4bc] bg-white text-[#574a3c] hover:bg-[#f3eadb]"
                    }`}
                    style={active ? { backgroundColor: item.accentColor } : undefined}
                  >
                    {item.emotion}
                  </button>
                );
              })}
            </div>

            <div
              className="rounded-2xl border-2 p-5 transition"
              style={{
                borderColor: selectedEmotion.accentColor,
                backgroundColor: `${selectedEmotion.accentColor}12`,
              }}
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-xl font-bold text-[#2b241d]">
                  {selectedEmotion.emotion}
                </span>
                <span
                  className="rounded-full px-3 py-1 text-xs font-extrabold text-white"
                  style={{ backgroundColor: selectedEmotion.accentColor }}
                >
                  ✨ {selectedEmotion.bowEffect}
                </span>
              </div>
              <p className="mt-2 text-sm text-[#4f4337]">{selectedEmotion.storyCue}</p>
            </div>
          </div>
          </div>

          {/* BENNIE EMOTIONAL LEARNING BIBLE (25 IDENTIFIED + 50 TARGET PROPOSAL) */}
          <div className="rounded-3xl border border-[#e8dcc8] bg-[#fffdf8] p-6 shadow-2xs space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 text-xs font-extrabold text-indigo-900">
                  Emotional Learning Bible · {EMOTIONAL_LEARNING_BIBLE_META.identifiedEmotionCount}{" "}
                  Identified Emotions
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#2b241d]">
                  Bennie&apos;s 25 Emotional Experiences
                </h2>
                <p className="mt-1 text-xs text-[#6b5d4d] max-w-3xl">
                  {apr008Task?.status === "approved" && apr008Task.selectedOption
                    ? `Owner-approved Emotional Learning Bible scope (APR-008): ${apr008Task.selectedOption}.`
                    : EMOTIONAL_LEARNING_BIBLE_META.governanceNote}
                </p>
              </div>
              {apr008Task?.status === "approved" && apr008Task.selectedOption ? (
                <span className="rounded-full border border-emerald-300 bg-emerald-50 px-3 py-1 text-xs font-extrabold text-emerald-900">
                  Approved (APR-008): {apr008Task.selectedOption}
                </span>
              ) : (
                <span className="rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-extrabold text-amber-900">
                  Proposed Target: {EMOTIONAL_LEARNING_BIBLE_META.proposedTargetCount} Experiences (APR-008)
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                ["All", "Joy & Connection", "Big Feelings", "Growth & Courage", "Calm & Reflection"] as const
              ).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setEmotionCategory(cat)}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                    emotionCategory === cat
                      ? "bg-[#2b241d] text-white"
                      : "border border-[#e3d4bc] bg-white text-[#574a3c] hover:bg-[#f3eadb]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
              <div className="flex flex-wrap gap-2 content-start">
                {filteredEmotions.map((item) => {
                  const active = activeBibleEmotion.id === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setSelectedBibleEmotion(item)}
                      className={`rounded-full px-3 py-1.5 text-xs font-extrabold transition ${
                        active
                          ? "text-white shadow-sm"
                          : "border border-[#e3d4bc] bg-white text-[#4f4337] hover:bg-[#f3eadb]"
                      }`}
                      style={active ? { backgroundColor: item.accentColor } : undefined}
                    >
                      {item.number}. {item.emotion}
                    </button>
                  );
                })}
              </div>

              <div
                className="rounded-2xl border-2 p-5 space-y-3"
                style={{
                  borderColor: activeBibleEmotion.accentColor,
                  backgroundColor: `${activeBibleEmotion.accentColor}10`,
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-xl font-bold text-[#2b241d]">
                    #{activeBibleEmotion.number} {activeBibleEmotion.emotion}
                  </span>
                  <span
                    className="rounded-full px-3 py-1 text-[11px] font-extrabold text-white"
                    style={{ backgroundColor: activeBibleEmotion.accentColor }}
                  >
                    Bow: {activeBibleEmotion.blueBowExpression}
                  </span>
                </div>
                <div className="space-y-2 text-xs text-[#3f352b]">
                  <div className="rounded-xl bg-white/90 p-3">
                    <div className="font-extrabold text-blue-800">Child-Friendly Affirmation</div>
                    <p className="mt-0.5 italic">&ldquo;{activeBibleEmotion.affirmation}&rdquo;</p>
                  </div>
                  <div className="rounded-xl bg-white/90 p-3">
                    <div className="font-extrabold text-emerald-800">Healthy Coping Strategy</div>
                    <p className="mt-0.5">{activeBibleEmotion.copingStrategy}</p>
                  </div>
                  <div className="rounded-xl bg-white/90 p-3">
                    <div className="font-extrabold text-indigo-800">Paws Page Activity</div>
                    <p className="mt-0.5">{activeBibleEmotion.pawsPageActivity}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* LOCATIONS SECTION */}
      {section === "locations" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative min-w-[220px] flex-1 sm:max-w-sm">
              <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-[#8c7b68]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search ID, location, permanent area, or emotion..."
                className="w-full rounded-full border border-[#dfd2bc] bg-white py-2 pr-4 pl-9 text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>

            {[
              { id: "all" as const, label: `All (${ALL_LOCATIONS.length})` },
              { id: "core" as const, label: "Core LOC-001–013 (13)" },
              { id: "expansion-ii" as const, label: "Expansion II LOC-014–040 (27)" },
              { id: "estates" as const, label: "Estates LOC-041–050 (10)" },
              { id: "transit" as const, label: "Transit LOC-051–052 (2)" },
            ].map((b) => (
              <button
                key={b.id}
                onClick={() => setBlockFilter(b.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                  blockFilter === b.id
                    ? "bg-blue-600 text-white"
                    : "bg-[#fffdf8] text-[#574a3c] border border-[#e3d4bc] hover:bg-[#f3eadb]"
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {filteredLocations.map((loc) => (
              <article
                key={loc.id}
                className="rounded-3xl border border-[#e8dcc8] bg-[#fffdf8] p-5 shadow-2xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#f5ecdc] text-xl">
                      {loc.icon}
                    </span>
                    <div>
                      <div className="text-xs font-extrabold text-blue-700">
                        {loc.id} · {loc.districtLabel}
                      </div>
                      <h2 className="font-display text-lg font-bold text-[#2b241d]">
                        {loc.name}
                      </h2>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#f3eadb] px-2.5 py-0.5 text-[11px] font-bold text-[#5c5042]">
                    {loc.type}
                  </span>
                </div>

                <p className="mt-2.5 text-sm text-[#4f4337]">{loc.summary}</p>

                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#6b5d4d]">
                  <span>
                    <strong>Symbol:</strong> {loc.mapSymbol}
                  </span>
                  {loc.primaryCharacters && (
                    <span>
                      <strong>Character(s):</strong> {loc.primaryCharacters.join(", ")}
                    </span>
                  )}
                </div>

                <div className="mt-3 flex flex-wrap gap-1">
                  {loc.permanentAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-full border border-[#ebe0ce] bg-white px-2 py-0.5 text-[11px] font-semibold text-[#5c5042]"
                    >
                      {area}
                    </span>
                  ))}
                </div>

                <div className="mt-3 rounded-xl bg-amber-50/90 px-3 py-2 text-xs text-amber-950">
                  <strong>Emotional Purpose:</strong> {loc.emotionalPurpose}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* CHARACTERS SECTION */}
      {section === "characters" && (
        <div className="space-y-6">
          {/* Illustrated Character Bible Header */}
          <div className="grid items-center gap-4 overflow-hidden rounded-3xl border border-[#e3cba0] bg-gradient-to-r from-[#fff6dc] via-[#fffdf8] to-[#eaf4ec] p-4 sm:grid-cols-12">
            <div className="sm:col-span-5">
              <div className="art-plate overflow-hidden rounded-2xl bg-[#fff9ec]">
                <img
                  src="/art/bennie-woodland-tree-friends.jpg"
                  alt="Bennie hugging Sparkle Bear under the big tree with Hazel the Rabbit and Ollie the Owl"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
            <div className="space-y-2 sm:col-span-7">
              <div className="inline-flex rounded-full bg-[#eaf6fd] px-3 py-0.5 text-xs font-extrabold text-[#236a99]">
                Official Character Bible · Whiskerly Woods &amp; Pawmere
              </div>
              <h2 className="font-display text-2xl font-bold text-[#3d2817]">
                Bennie, Her 4 Siblings &amp; 18 Animal Friends
              </h2>
              <p className="text-sm text-[#5c3d24]">
                Every character&apos;s locked appearance, collars, pendants, species, and emotional
                story role — ready for storybooks, website bios, merchandise, app profiles, and
                story arcs.
              </p>
            </div>
          </div>

          {/* Character Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-[#e8dcc8] bg-[#fffdf8] p-4 shadow-2xs">
            <div className="flex flex-wrap gap-2">
              {[
                { id: "all" as const, label: `All Characters (${CHARACTERS.length})` },
                { id: "siblings" as const, label: `4 Siblings (${BENNIE_SIBLINGS.length})` },
                {
                  id: "family" as const,
                  label: `All Family (${CHARACTERS.filter((c) => c.group === "family").length})`,
                },
                {
                  id: "friends-18" as const,
                  label: `18 Animal Friends (${BENNIE_ANIMAL_FRIENDS_18.length})`,
                },
                {
                  id: "guides" as const,
                  label: `Village Guides (${CHARACTERS.filter((c) => c.group === "village-guide").length})`,
                },
              ].map((pill) => (
                <button
                  key={pill.id}
                  onClick={() => setCharacterFilter(pill.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold transition ${
                    characterFilter === pill.id
                      ? "bg-[#3f9cd8] text-white shadow-xs"
                      : "bg-[#f6ead3] text-[#5c3d24] hover:bg-[#ecd8b4]"
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>
            <div className="text-xs font-bold text-[#7c5f43]">
              Canonical Character Bible · Siblings, 18 Friends &amp; World Creatures
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CHARACTERS.filter((c) => {
              if (characterFilter === "siblings") return c.relationship === "sibling";
              if (characterFilter === "family") return c.group === "family";
              if (characterFilter === "friends-18") return c.relationship === "animal-friend";
              if (characterFilter === "guides") return c.group === "village-guide";
              return true;
            }).map((c) => {
              const loc = c.homeLocationId
                ? LOCATION_BY_ID[c.homeLocationId]
                : c.workLocationId
                  ? LOCATION_BY_ID[c.workLocationId]
                  : null;
              const portraitSrc =
                c.portraitAsset ??
                (CHARACTER_PORTRAIT_IDS.has(c.id) ? `/art/characters/${c.id}.jpg` : null);
              return (
                <div
                  key={c.id}
                  className="overflow-hidden rounded-3xl border border-[#e8dcc8] bg-[#fffdf8] p-5 shadow-2xs"
                >
                  {portraitSrc && (
                    <div className="mb-3 overflow-hidden rounded-2xl border border-[#efe2cb] bg-[#fff7e6]">
                      <img
                        src={portraitSrc}
                        alt={`${c.name} — ${c.role}`}
                        loading="lazy"
                        className="aspect-square w-full object-cover"
                      />
                    </div>
                  )}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="rounded-full px-3 py-0.5 text-xs font-bold text-white"
                      style={{ backgroundColor: c.color }}
                    >
                      {c.species} ·{" "}
                      {c.relationship === "sibling"
                        ? "Sibling"
                        : c.relationship === "animal-friend"
                          ? "Animal Friend"
                          : c.group.replace("-", " ")}
                    </span>
                    <span className="text-xs font-bold text-[#7c6b58]">
                      {c.signatureItem}
                    </span>
                  </div>
                  <h2 className="mt-2 font-display text-xl font-bold text-[#2b241d]">
                    {c.name}
                  </h2>
                  <div className="text-xs font-bold text-blue-700">{c.role}</div>
                  {c.appearance && (
                    <p className="mt-2 rounded-xl bg-[#fff6e3] px-3 py-2 text-xs leading-relaxed text-[#5c3d24]">
                      <strong>Appearance:</strong> {c.appearance}
                    </p>
                  )}
                  <p className="mt-2 text-sm text-[#4f4337]">{c.personality}</p>
                  {c.emotionalRole && (
                    <p className="mt-1.5 text-xs font-semibold text-[#8c4b23]">
                      <strong>Emotional Role:</strong> {c.emotionalRole}
                    </p>
                  )}
                  <div className="mt-3 rounded-xl bg-[#f7f1e5] p-2.5 text-xs text-[#4f4337]">
                    <strong>Reading Trait:</strong> {c.readingTrait}
                  </div>
                  {loc && (
                    <div className="mt-2 text-xs font-bold text-emerald-800">
                      {loc.icon} {loc.id} — {loc.name}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bonus: World Creatures (Background Scenes) */}
          <div className="rounded-3xl border border-[#d6e2d7] bg-gradient-to-r from-[#eff7f1] via-[#fffdf7] to-[#fff6dc] p-5 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                  Bonus · Background Watercolor Scenes
                </div>
                <h3 className="mt-0.5 font-display text-xl font-bold text-[#3d2817]">
                  Whiskerly Woods World Creatures ({WORLD_CREATURES.length})
                </h3>
              </div>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {WORLD_CREATURES.map((creature) => (
                <div
                  key={creature.id}
                  className="rounded-2xl border border-[#e3d4bc] bg-white/95 p-4"
                >
                  <div className="text-2xl">{creature.icon}</div>
                  <div className="mt-1 font-display text-base font-bold text-[#3d2817]">
                    {creature.name}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#5c3d24]">
                    {creature.description}
                  </p>
                  <p className="mt-2 text-[11px] font-semibold text-emerald-800">
                    {creature.sceneRole}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* CORE RESIDENTIAL RULE */}
      {section === "residential-rule" && (
        <div className="rounded-3xl border-2 border-emerald-200 bg-emerald-50/50 p-6 space-y-4">
          <h2 className="font-display text-2xl font-bold text-emerald-950">
            {CORE_RESIDENTIAL_RULE.headline}
          </h2>
          <p className="text-sm leading-relaxed text-emerald-900">
            {CORE_RESIDENTIAL_RULE.description}
          </p>
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wide text-emerald-800">
              13 Required Canon Fields for Every LOC-041+ Residential Estate
            </div>
            <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {CORE_RESIDENTIAL_RULE.requiredFields.map((field, idx) => (
                <div
                  key={field}
                  className="rounded-xl border border-emerald-200 bg-white px-3 py-2 text-xs font-bold text-emerald-950"
                >
                  {idx + 1}. {field}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TRAILS SECTION */}
      {section === "trails" && (
        <div className="grid gap-4 md:grid-cols-2">
          {TRAILS.map((t) => (
            <div
              key={t.id}
              className="rounded-3xl border border-[#e8dcc8] bg-[#fffdf8] p-5 shadow-2xs"
            >
              <h2 className="font-display text-lg font-bold text-[#2b241d]">
                🐾 {t.name}
              </h2>
              <p className="mt-1 text-sm text-[#4f4337]">{t.description}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {t.connectedLocationIds.map((id) => {
                  const loc = LOCATION_BY_ID[id];
                  return (
                    <span
                      key={id}
                      className="rounded-full bg-[#f3eadb] px-2.5 py-1 text-xs font-bold text-[#4f4337]"
                    >
                      {loc?.icon} {id} {loc?.name}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
