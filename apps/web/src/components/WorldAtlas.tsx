import { useMemo, useState } from "react";
import {
  ALL_LOCATIONS,
  CHARACTERS,
  DISTRICTS,
  LOCATION_BY_ID,
  STORIES,
  TRAILS,
  type DistrictId,
  type StoryBook,
  type WorldLocation,
} from "@bennie/canon";
import { BookOpen, Compass, Flower2, Home, Leaf, MapPin, Search, Snowflake, Sun, X } from "lucide-react";
import { BOOK_001_LOST_TOY, BOOK_002_SURPRISE_PARTY } from "./StoryReader";

type AtlasSeason = "spring" | "summer" | "autumn" | "snuggle";

const SEASON_THEMES: Record<
  AtlasSeason,
  {
    label: string;
    subtitle: string;
    backdrop: string;
    frameBg: string;
    headerBg: string;
    woodsFill: string;
    mountainsFill: string;
    hollowFill: string;
    snowflakes?: boolean;
    petals?: boolean;
    leaves?: boolean;
  }
> = {
  spring: {
    label: "Spring Blossom",
    subtitle: "Fresh bluebells, soft rain showers, and blooming gardens",
    backdrop: "#eff8e7",
    frameBg: "bg-[#eff8e7]",
    headerBg: "bg-[#f8f5ec]",
    woodsFill: "#d3efd9",
    mountainsFill: "#e2e8f8",
    hollowFill: "#dcebfd",
    petals: true,
  },
  summer: {
    label: "Sunny Summer",
    subtitle: "Warm golden sunbeams, picnics at Moonlight Lake, and rainbow skies",
    backdrop: "#f5f8de",
    frameBg: "bg-[#f5f8de]",
    headerBg: "bg-[#fffbe8]",
    woodsFill: "#d7f0c7",
    mountainsFill: "#e5ecfa",
    hollowFill: "#d8effd",
  },
  autumn: {
    label: "Golden Autumn",
    subtitle: "Amber leaves, cozy cider trails, and lantern walks through Whiskerly Woods",
    backdrop: "#fbf0da",
    frameBg: "bg-[#fbf0da]",
    headerBg: "bg-[#fff5e4]",
    woodsFill: "#f4dbb2",
    mountainsFill: "#e7dfed",
    hollowFill: "#f2e5cf",
    leaves: true,
  },
  snuggle: {
    label: "Snuggle Season",
    subtitle: "Gentle falling snowflakes, warm cocoa, and glowing Blue Bow lanterns",
    backdrop: "#edf5fb",
    frameBg: "bg-[#edf5fb]",
    headerBg: "bg-[#f2f8fd]",
    woodsFill: "#d7eaf6",
    mountainsFill: "#dce6f7",
    hollowFill: "#e3eefc",
    snowflakes: true,
  },
};

const SNOWFLAKE_COORDS = [
  [90, 90], [210, 140], [340, 80], [490, 130], [630, 75], [780, 120], [930, 85], [1080, 140],
  [140, 290], [290, 350], [460, 270], [610, 330], [750, 290], [900, 360], [1060, 310],
  [120, 520], [280, 590], [440, 510], [620, 560], [800, 500], [960, 580], [1110, 530],
  [200, 710], [410, 690], [680, 720], [890, 700], [1070, 730],
];

const ATLAS_STORIES: StoryBook[] = [BOOK_001_LOST_TOY, BOOK_002_SURPRISE_PARTY, ...STORIES];

const CHARACTER_HOME_LOCATION_IDS = new Set<string>(
  CHARACTERS.map((ch) => ch.homeLocationId).filter((id): id is string => Boolean(id))
);

interface WorldAtlasProps {
  initialStoryId?: string | null;
  onOpenStory?: (storyId: string) => void;
}

const CIRCLED_NUMS = ["①", "②", "③", "④", "⑤", "⑥", "⑦", "⑧"];

export function WorldAtlas({ initialStoryId = null, onOpenStory }: WorldAtlasProps) {
  const [selectedStoryId, setSelectedStoryId] = useState<string>(initialStoryId ?? "");
  const [districtFilter, setDistrictFilter] = useState<DistrictId | "all">("all");
  const [homesOnly, setHomesOnly] = useState<boolean>(false);
  const [season, setSeason] = useState<AtlasSeason>("spring");
  const [search, setSearch] = useState("");
  const [selectedLocation, setSelectedLocation] = useState<WorldLocation | null>(
    LOCATION_BY_ID["LOC-002"]
  );

  const seasonTheme = SEASON_THEMES[season];

  const residentCharacters = useMemo(() => {
    if (!selectedLocation) return [];
    const names = (selectedLocation.primaryCharacters ?? []).map((n) => n.trim().toLowerCase());
    return CHARACTERS.filter((ch) => {
      if (ch.homeLocationId === selectedLocation.id) return true;
      const escaped = ch.name
        .trim()
        .toLowerCase()
        .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const pattern = new RegExp(`\\b${escaped}\\b`, "i");
      return names.some((n) => pattern.test(n));
    });
  }, [selectedLocation]);

  const activeStory: StoryBook | null = useMemo(
    () => ATLAS_STORIES.find((s) => s.id === selectedStoryId) ?? null,
    [selectedStoryId]
  );

  const matchingLocationIds = useMemo(() => {
    const q = search.trim().toLowerCase();
    return new Set(
      ALL_LOCATIONS.filter((loc) => {
        if (homesOnly && !loc.estate && !CHARACTER_HOME_LOCATION_IDS.has(loc.id)) {
          return false;
        }
        if (districtFilter !== "all" && loc.districtId !== districtFilter) {
          return false;
        }
        if (!q) return true;
        return (
          loc.id.toLowerCase().includes(q) ||
          loc.name.toLowerCase().includes(q) ||
          loc.districtLabel.toLowerCase().includes(q) ||
          loc.type.toLowerCase().includes(q) ||
          (loc.primaryCharacters?.some((c) => c.toLowerCase().includes(q)) ?? false)
        );
      }).map((l) => l.id)
    );
  }, [districtFilter, homesOnly, search]);

  const toPolyline = (pts: Array<{ x: number; y: number }>) =>
    pts.map((p) => `${p.x},${p.y}`).join(" ");

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="rounded-3xl border border-[#e8dcc8] bg-[#fffdf8] p-5 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
              <Compass className="h-3.5 w-3.5" />
              Fixed World Atlas · LOC-001 through LOC-052
            </div>
            <h1 className="mt-2 font-display text-2xl font-bold text-[#2b241d] sm:text-3xl">
              Whiskerly Woods World Atlas
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-[#6b5d4d]">
              <strong>Important Map Principle:</strong> The world does not move because the story changes.
              Select a book below to highlight its Story Geography Record while keeping all 50 locations fixed.
            </p>
          </div>

          {/* Story Geography Highlight Selector */}
          <div className="flex flex-col gap-1.5 sm:min-w-[280px]">
            <label className="text-xs font-extrabold uppercase tracking-wide text-blue-700">
              Story Geography Highlight Mode
            </label>
            <select
              value={selectedStoryId}
              onChange={(e) => {
                const nextId = e.target.value;
                setSelectedStoryId(nextId);
                const st = ATLAS_STORIES.find((s) => s.id === nextId);
                if (st) {
                  setSelectedLocation(LOCATION_BY_ID[st.geography.primaryLocationId] ?? null);
                }
              }}
              className="rounded-xl border border-[#d9cab3] bg-white px-3.5 py-2.5 text-sm font-bold text-[#2b241d] shadow-xs focus:border-blue-500 focus:outline-none"
            >
              <option value="">All Locations (Full Atlas View)</option>
              {ATLAS_STORIES.map((story) => (
                <option key={story.id} value={story.id}>
                  {story.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Search & District Filter Pills */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <div className="relative min-w-[210px] flex-1 sm:max-w-xs">
            <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-[#8c7b68]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search LOC-016, Music, Bear..."
              className="w-full rounded-full border border-[#dfd2bc] bg-white py-2 pr-8 pl-9 text-sm text-[#2b241d] placeholder:text-[#9c8b78] focus:border-blue-500 focus:outline-none"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute top-2.5 right-2.5 text-[#8c7b68] hover:text-[#2b241d]"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <button
            onClick={() => setHomesOnly((h) => !h)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-extrabold transition ${
              homesOnly
                ? "bg-[#f26a2e] text-white"
                : "border border-[#f0d8a8] bg-[#fff8e6] text-[#8a4d09] hover:bg-[#ffefc2]"
            }`}
          >
            <Home className="h-3.5 w-3.5" />
            Character Homes
          </button>

          <button
            onClick={() => setDistrictFilter("all")}
            className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
              districtFilter === "all"
                ? "bg-[#2b241d] text-white"
                : "bg-[#f3eadb] text-[#574a3c] hover:bg-[#e8dcc8]"
            }`}
          >
            All Districts ({ALL_LOCATIONS.length})
          </button>
          {DISTRICTS.map((d) => (
            <button
              key={d.id}
              onClick={() => setDistrictFilter(d.id)}
              className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                districtFilter === d.id
                  ? "text-white shadow-xs"
                  : "bg-[#f7f1e5] text-[#574a3c] hover:bg-[#ece1cf]"
              }`}
              style={districtFilter === d.id ? { backgroundColor: d.color } : undefined}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      {/* 4 Seasons Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e8dcc8] bg-white px-4 py-3 shadow-2xs">
        <div className="text-xs font-bold text-[#5c3d24]">
          <span className="font-extrabold text-[#2d1e12]">Whiskerly Woods Season:</span>{" "}
          {seasonTheme.subtitle}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: "spring", label: "Spring", Icon: Flower2, activeCls: "bg-emerald-600 text-white" },
              { id: "summer", label: "Summer", Icon: Sun, activeCls: "bg-amber-500 text-white" },
              { id: "autumn", label: "Autumn", Icon: Leaf, activeCls: "bg-orange-600 text-white" },
              { id: "snuggle", label: "Snuggle Season", Icon: Snowflake, activeCls: "bg-sky-600 text-white" },
            ] as const
          ).map(({ id, label, Icon, activeCls }) => (
            <button
              key={id}
              onClick={() => setSeason(id)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-extrabold transition ${
                season === id
                  ? activeCls
                  : "bg-[#f6efe2] text-[#5c3d24] hover:bg-[#ede0ca]"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Map + Side Inspector */}
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        {/* Interactive SVG Atlas */}
        <div className={`overflow-hidden rounded-3xl border border-[#e3d4bc] ${seasonTheme.frameBg} shadow-sm`}>
          <div className={`flex flex-wrap items-center justify-between gap-2 border-b border-[#d8e3cd] ${seasonTheme.headerBg} px-4 py-2.5 text-xs font-semibold text-[#5c5042]`}>
            <span>Click any pin to inspect permanent areas, map symbol, and emotional purpose.</span>
            {activeStory && (
              <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-0.5 font-bold text-blue-800">
                🎀 Start · 🐾 Route · ★ Primary · ♥ Meeting Point
              </span>
            )}
          </div>

          <div className="relative w-full overflow-x-auto">
            <svg
              viewBox="0 0 1200 800"
              className="h-auto min-w-[780px] w-full select-none"
              role="img"
              aria-label="Whiskerly Woods Fixed World Atlas"
            >
              <defs>
                <radialGradient id="lakeGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#bae6fd" />
                  <stop offset="100%" stopColor="#7dd3fc" />
                </radialGradient>
                <linearGradient id="oceanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#60a5fa" />
                  <stop offset="100%" stopColor="#38bdf8" />
                </linearGradient>
              </defs>

              {/* Parchment meadow backdrop */}
              <rect width="1200" height="800" fill={seasonTheme.backdrop} />

              {/* District geographic zones */}
              {/* Starview Mountains (NW) */}
              <path
                d="M 20,20 L 385,20 L 365,305 L 110,335 L 20,295 Z"
                fill={seasonTheme.mountainsFill}
                opacity="0.72"
              />
              <text x="55" y="58" fill="#4338ca" fontSize="15" fontWeight="800" opacity="0.75">
                STARVIEW MOUNTAINS
              </text>

              {/* Blue Bow Woods (N) */}
              <path
                d="M 390,20 L 895,20 L 875,275 L 380,275 Z"
                fill={seasonTheme.woodsFill}
                opacity="0.75"
              />
              <text x="425" y="58" fill="#047857" fontSize="15" fontWeight="800" opacity="0.75">
                BLUE BOW WOODS &amp; SUNBEAM VALLEY
              </text>

              {/* Moonlight Lake */}
              <ellipse cx="785" cy="205" rx="58" ry="34" fill="url(#lakeGrad)" stroke="#38bdf8" strokeWidth="2.5" />

              {/* Bluebell Hollow (W) */}
              <path
                d="M 155,345 L 425,340 L 425,575 L 165,575 Z"
                fill={seasonTheme.hollowFill}
                opacity="0.6"
              />

              {/* Seasonal gentle overlay (Snuggle Season snow / Autumn leaves / Spring blossoms) */}
              {seasonTheme.snowflakes &&
                SNOWFLAKE_COORDS.map(([sx, sy], idx) => (
                  <g key={`snow-${idx}`} opacity="0.85">
                    <circle cx={sx} cy={sy} r={idx % 3 === 0 ? 5 : 3.5} fill="#ffffff" />
                    <circle cx={sx} cy={sy} r={idx % 3 === 0 ? 8 : 5.5} fill="#bae6fd" opacity="0.35" />
                  </g>
                ))}
              {seasonTheme.leaves &&
                SNOWFLAKE_COORDS.slice(0, 16).map(([lx, ly], idx) => (
                  <ellipse
                    key={`leaf-${idx}`}
                    cx={lx}
                    cy={ly}
                    rx="5"
                    ry="3"
                    transform={`rotate(${(idx * 37) % 180} ${lx} ${ly})`}
                    fill={idx % 2 === 0 ? "#f59e0b" : "#ea580c"}
                    opacity="0.5"
                  />
                ))}
              {seasonTheme.petals &&
                SNOWFLAKE_COORDS.slice(0, 14).map(([px, py], idx) => (
                  <circle
                    key={`petal-${idx}`}
                    cx={px}
                    cy={py}
                    r="3.5"
                    fill={idx % 2 === 0 ? "#f9a8d4" : "#93c5fd"}
                    opacity="0.55"
                  />
                ))}
              <text x="180" y="370" fill="#1d4ed8" fontSize="14" fontWeight="800" opacity="0.7">
                BLUEBELL HOLLOW
              </text>

              {/* Silverbrook Stream */}
              <path
                d="M 325,245 Q 355,310 350,360 T 405,430 T 360,565 T 265,675"
                fill="none"
                stroke="#60a5fa"
                strokeWidth="7"
                strokeLinecap="round"
                opacity="0.65"
              />

              {/* Village Center & School/Cultural District */}
              <rect
                x="435"
                y="280"
                width="320"
                height="285"
                rx="46"
                fill="#fef3c7"
                opacity="0.65"
                stroke="#f59e0b"
                strokeWidth="1.5"
                strokeDasharray="6 6"
              />
              <text x="455" y="555" fill="#b45309" fontSize="13" fontWeight="800" opacity="0.78">
                VILLAGE CENTER &amp; SCHOOL/CULTURAL DISTRICT
              </text>

              {/* Residential Estates (East & South-Central — spaciously separated!) */}
              <path
                d="M 790,120 L 1165,120 L 1165,730 L 520,730 L 520,605 L 775,580 Z"
                fill="#dcfce7"
                opacity="0.45"
                stroke="#16a34a"
                strokeWidth="1.5"
                strokeDasharray="8 6"
              />
              <text
                x="1160"
                y="112"
                textAnchor="end"
                fill="#15803d"
                fontSize="13.5"
                fontWeight="800"
                opacity="0.8"
              >
                RESIDENTIAL ESTATES (SPACIOUS WOODLAND)
              </text>

              {/* Coastal Shore & Ocean (SW) */}
              <path
                d="M 0,600 Q 170,615 280,655 T 470,740 L 470,800 L 0,800 Z"
                fill="#fde68a"
                opacity="0.8"
              />
              <path
                d="M 0,680 Q 160,695 270,735 T 430,800 L 0,800 Z"
                fill="url(#oceanGrad)"
                opacity="0.85"
              />
              <text x="35" y="775" fill="#ffffff" fontSize="15" fontWeight="800" opacity="0.9">
                COASTAL SHORE · SUNSET BAY
              </text>

              {/* Fixed Trails */}
              {TRAILS.map((trail) => (
                <polyline
                  key={trail.id}
                  points={toPolyline(trail.points)}
                  fill="none"
                  stroke="#a88b68"
                  strokeWidth={activeStory ? 2.5 : 3.5}
                  strokeDasharray="7 6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity={activeStory ? 0.3 : 0.72}
                />
              ))}

              {/* Active Story Highlighted Travel Route */}
              {activeStory && (
                <>
                  <polyline
                    points={toPolyline(activeStory.geography.travelRoutePoints)}
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.25"
                  />
                  <polyline
                    points={toPolyline(activeStory.geography.travelRoutePoints)}
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="4"
                    strokeDasharray="10 8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="animate-route-dash"
                  />
                </>
              )}

              {/* Location Pins (LOC-001 to LOC-050) */}
              {ALL_LOCATIONS.map((loc) => {
                const isSelected = selectedLocation?.id === loc.id;
                const matchesFilter = matchingLocationIds.has(loc.id);
                const hasActiveFilter =
                  districtFilter !== "all" || homesOnly || search.trim().length > 0;
                const isStoryStart = activeStory?.geography.startingLocationId === loc.id;
                const isStoryPrimary = activeStory?.geography.primaryLocationId === loc.id;
                const isStoryFeatured = isStoryStart || isStoryPrimary;

                const dimmed = activeStory
                  ? !(isStoryFeatured || (hasActiveFilter && matchesFilter))
                  : !matchesFilter;

                const pinRadius = isStoryPrimary ? 21 : isStoryStart || isSelected ? 18 : 13;

                return (
                  <g
                    key={loc.id}
                    transform={`translate(${loc.coords.x}, ${loc.coords.y})`}
                    onClick={() => setSelectedLocation(loc)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedLocation(loc);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`${loc.id} ${loc.name}, ${loc.districtLabel}`}
                    className="cursor-pointer transition-opacity focus-visible:outline-2 focus-visible:outline-blue-600"
                    opacity={dimmed ? 0.25 : 1}
                  >
                    {(isSelected || isStoryFeatured) && (
                      <circle
                        r={pinRadius + 6}
                        fill={isStoryPrimary ? "#f59e0b" : "#2563eb"}
                        opacity="0.24"
                      />
                    )}
                    <circle
                      r={pinRadius}
                      fill={
                        isStoryPrimary
                          ? "#f59e0b"
                          : isStoryStart
                            ? "#2563eb"
                            : isSelected
                              ? "#2b241d"
                              : "#ffffff"
                      }
                      stroke={
                        isStoryPrimary
                          ? "#b45309"
                          : isStoryStart
                            ? "#1d4ed8"
                            : "#8c7559"
                      }
                      strokeWidth={isSelected || isStoryFeatured ? 3 : 1.75}
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize={isStoryFeatured ? 16 : 12}
                      pointerEvents="none"
                    >
                      {isStoryPrimary ? "★" : isStoryStart ? "🎀" : loc.icon}
                    </text>

                    {/* Label for featured, selected, filter-matched, or core landmark pins (never steals clicks) */}
                    {(isSelected ||
                      isStoryFeatured ||
                      (hasActiveFilter && matchesFilter) ||
                      (!activeStory && loc.block === "core")) && (
                      <g transform={`translate(0, ${pinRadius + 13})`} pointerEvents="none">
                        <rect
                          x={-Math.max(48, loc.name.length * 3.4)}
                          y="-9"
                          width={Math.max(96, loc.name.length * 6.8)}
                          height="18"
                          rx="9"
                          fill={isStoryFeatured ? "#1e3a8a" : "#2b241d"}
                          opacity="0.9"
                        />
                        <text
                          textAnchor="middle"
                          dominantBaseline="central"
                          fill="#ffffff"
                          fontSize="10.5"
                          fontWeight="700"
                        >
                          {loc.name}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}

              {/* Compass Rose */}
              <g transform="translate(1135, 70)">
                <circle r="28" fill="#fffdf8" stroke="#cbb89d" strokeWidth="2" />
                <text y="-12" textAnchor="middle" fontSize="11" fontWeight="800" fill="#2b241d">N</text>
                <text y="19" textAnchor="middle" fontSize="9" fontWeight="700" fill="#7c6b58">S</text>
                <text x="-16" y="4" textAnchor="middle" fontSize="9" fontWeight="700" fill="#7c6b58">W</text>
                <text x="16" y="4" textAnchor="middle" fontSize="9" fontWeight="700" fill="#7c6b58">E</text>
                <circle r="3" fill="#2563eb" />
              </g>
            </svg>
          </div>
        </div>

        {/* Side Inspector: Story Geography Record OR Selected Location Card */}
        <div className="space-y-4">
          {activeStory && (
            <div className="rounded-3xl border-2 border-blue-200 bg-blue-50/70 p-5 shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-blue-600 px-2.5 py-0.5 text-xs font-bold text-white">
                  Read-Along {activeStory.bookNumber} Story Geography
                </span>
                {onOpenStory && (
                  <button
                    onClick={() => onOpenStory(activeStory.id)}
                    className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-3.5 text-sm font-bold text-blue-700 shadow-xs hover:bg-blue-100"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Read Story
                  </button>
                )}
              </div>
              <h2 className="mt-2 font-display text-lg font-bold text-[#1e293b]">
                {activeStory.title}
              </h2>

              <dl className="mt-3 space-y-2 text-xs text-[#334155]">
                <div>
                  <dt className="font-extrabold text-blue-900">🎀 Starting Location</dt>
                  <dd>
                    {activeStory.geography.startingLocationId} —{" "}
                    {LOCATION_BY_ID[activeStory.geography.startingLocationId]?.name}
                  </dd>
                </div>
                <div>
                  <dt className="font-extrabold text-blue-900">🐾 Travel Route</dt>
                  <dd>{activeStory.geography.travelRouteTrails.join(" → ")}</dd>
                </div>
                <div>
                  <dt className="font-extrabold text-blue-900">★ Primary Story Location</dt>
                  <dd>
                    {activeStory.geography.primaryLocationId} —{" "}
                    {LOCATION_BY_ID[activeStory.geography.primaryLocationId]?.name}
                  </dd>
                </div>
                <div>
                  <dt className="font-extrabold text-blue-900">Numbered Interior Story Areas</dt>
                  <dd className="mt-1 space-y-1">
                    {activeStory.geography.interiorStoryAreas.map((area, idx) => (
                      <div key={area} className="flex items-center gap-1.5">
                        <span className="font-bold text-amber-700">{CIRCLED_NUMS[idx] ?? idx + 1}</span>
                        <span>{area}</span>
                      </div>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt className="font-extrabold text-rose-700">♥ Character Meeting Point</dt>
                  <dd>{activeStory.geography.meetingPoint}</dd>
                </div>
                <div>
                  <dt className="font-extrabold text-blue-900">Return Route</dt>
                  <dd>{activeStory.geography.returnRouteDescription}</dd>
                </div>
              </dl>
            </div>
          )}

          {selectedLocation ? (
            <div className="rounded-3xl border border-[#e8dcc8] bg-[#fffdf8] p-5 shadow-sm">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f5ecdc] text-2xl">
                    {selectedLocation.icon}
                  </span>
                  <div>
                    <div className="text-xs font-extrabold tracking-wide text-blue-700">
                      {selectedLocation.id} · {selectedLocation.type}
                    </div>
                    <h2 className="font-display text-xl font-bold text-[#2b241d]">
                      {selectedLocation.name}
                    </h2>
                  </div>
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#4f4337]">
                {selectedLocation.summary}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-xl bg-[#f7f1e5] p-2.5">
                  <div className="font-bold text-[#7c6b58]">District / Region</div>
                  <div className="mt-0.5 font-bold text-[#2b241d]">{selectedLocation.districtLabel}</div>
                </div>
                <div className="rounded-xl bg-[#f7f1e5] p-2.5">
                  <div className="font-bold text-[#7c6b58]">Map Symbol</div>
                  <div className="mt-0.5 font-bold text-[#2b241d]">{selectedLocation.mapSymbol}</div>
                </div>
              </div>

              {(residentCharacters.length > 0 ||
                (selectedLocation.primaryCharacters && selectedLocation.primaryCharacters.length > 0)) && (
                <div className="mt-3 rounded-2xl border border-[#dbeafe] bg-[#f4faff] p-3 text-xs">
                  <div className="flex items-center gap-1.5 font-extrabold text-[#1e5da8]">
                    <Home className="h-3.5 w-3.5" />
                    Meet Who Lives or Visits Here
                  </div>
                  {residentCharacters.length > 0 ? (
                    <div className="mt-2 space-y-2">
                      {residentCharacters.map((ch) => (
                        <div key={ch.id} className="rounded-xl bg-white p-2.5 shadow-2xs">
                          <div className="font-extrabold text-[#2d1e12]">
                            {ch.name} · <span className="text-[#1f80d4]">{ch.species}</span>
                          </div>
                          <div className="mt-0.5 text-[11px] text-[#5c4330]">{ch.role}</div>
                          <div className="mt-1 text-[11px] font-semibold text-[#6b4f39]">
                            {ch.personality}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="mt-1 font-bold text-[#2b241d]">
                      {(selectedLocation.primaryCharacters ?? []).join(", ")}
                    </div>
                  )}
                </div>
              )}

              <div className="mt-4">
                <div className="text-xs font-extrabold uppercase tracking-wide text-[#7c6b58]">
                  Permanent Areas
                </div>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {selectedLocation.permanentAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-full border border-[#e5d8c3] bg-white px-2.5 py-1 text-xs font-semibold text-[#4f4337]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 rounded-2xl bg-amber-50 p-3 text-xs text-amber-950">
                <div className="font-extrabold text-amber-800">Emotional Purpose</div>
                <div className="mt-0.5">{selectedLocation.emotionalPurpose}</div>
              </div>

              {selectedLocation.notes && (
                <div className="mt-3 rounded-2xl bg-emerald-50 p-3 text-xs text-emerald-950">
                  <div className="font-extrabold text-emerald-800">Canon Continuity Note</div>
                  <div className="mt-0.5">{selectedLocation.notes}</div>
                </div>
              )}

              {selectedLocation.estate && (
                <div className="mt-3 space-y-1.5 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-3 text-xs text-emerald-950">
                  <div className="font-extrabold text-emerald-800">
                    Residential Estate Details ({selectedLocation.estate.acreageScale})
                  </div>
                  <div><strong>Architecture:</strong> {selectedLocation.estate.architecture}</div>
                  <div><strong>Private Garden:</strong> {selectedLocation.estate.privateGarden}</div>
                  <div><strong>Outdoor Meeting Spot:</strong> {selectedLocation.estate.outdoorMeetingLocation}</div>
                  <div><strong>Activity Area:</strong> {selectedLocation.estate.activityArea}</div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#d9cab3] bg-[#fffdf8] p-8 text-center text-sm text-[#7c6b58]">
              <MapPin className="mb-2 h-6 w-6" />
              Select any location pin on the Whiskerly Woods World Atlas.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
