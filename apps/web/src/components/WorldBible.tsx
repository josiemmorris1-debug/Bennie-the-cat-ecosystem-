import { useMemo, useState } from "react";
import {
  ALL_LOCATIONS,
  BENNIE_PROTECTED_IDENTITY,
  CHARACTERS,
  CORE_RESIDENTIAL_RULE,
  LOCATION_BY_ID,
  TRAILS,
  type LocationBlock,
} from "@bennie/canon";
import { BookMarked, Compass, Home, Search, ShieldCheck, Sparkles, Users } from "lucide-react";

type BibleSection = "bennie-identity" | "locations" | "characters" | "residential-rule" | "trails";

export function WorldBible() {
  const [section, setSection] = useState<BibleSection>("locations");
  const [selectedEmotion, setSelectedEmotion] = useState(
    BENNIE_PROTECTED_IDENTITY.magicalBlueBowSystem[0]
  );
  const [blockFilter, setBlockFilter] = useState<LocationBlock | "all">("all");
  const [query, setQuery] = useState("");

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
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CHARACTERS.map((c) => {
            const loc = c.homeLocationId
              ? LOCATION_BY_ID[c.homeLocationId]
              : c.workLocationId
                ? LOCATION_BY_ID[c.workLocationId]
                : null;
            return (
              <div
                key={c.id}
                className="rounded-3xl border border-[#e8dcc8] bg-[#fffdf8] p-5 shadow-2xs"
              >
                <div className="flex items-center justify-between">
                  <span
                    className="rounded-full px-3 py-0.5 text-xs font-bold text-white"
                    style={{ backgroundColor: c.color }}
                  >
                    {c.species} · {c.group.replace("-", " ")}
                  </span>
                  <span className="text-xs font-bold text-[#7c6b58]">
                    {c.signatureItem}
                  </span>
                </div>
                <h2 className="mt-2 font-display text-xl font-bold text-[#2b241d]">
                  {c.name}
                </h2>
                <div className="text-xs font-bold text-blue-700">{c.role}</div>
                <p className="mt-2 text-sm text-[#4f4337]">{c.personality}</p>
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
