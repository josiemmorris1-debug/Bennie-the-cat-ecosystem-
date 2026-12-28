import { useEffect, useState } from "react";
import { ALL_LOCATIONS, LOCATION_BY_ID, STORIES, TRAILS } from "@bennie/canon";
import { Printer } from "lucide-react";

export type PrintableKind = "story-map" | "bookplate" | "flashcards" | "passport";

interface PrintablesStudioProps {
  initialKind?: PrintableKind;
}

const CIRCLED_NUMS = ["①", "②", "③", "④", "⑤", "⑥"];

export function PrintablesStudio({ initialKind }: PrintablesStudioProps) {
  const [kind, setKind] = useState<PrintableKind>(initialKind ?? "story-map");
  const [bookId, setBookId] = useState(STORIES[0].id);
  const [readerName, setReaderName] = useState("");

  useEffect(() => {
    if (initialKind) {
      setKind(initialKind);
    }
  }, [initialKind]);

  const book = STORIES.find((s) => s.id === bookId) ?? STORIES[0];
  const allWords = STORIES.flatMap((s) => s.sightWords);

  return (
    <div className="space-y-6">
      {/* Controls (hidden on print) */}
      <div className="no-print flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#e8dcc8] bg-[#fffdf8] p-5 shadow-sm">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#2b241d] sm:text-3xl">
            Printables Studio
          </h1>
          <p className="mt-1 text-sm text-[#6b5d4d]">
            Generate clean, print-ready back-of-book Story Geography sheets, sight-word flashcards, and reading passports.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {[
              { id: "story-map" as const, label: "Back-of-Book Map Sheet" },
              { id: "bookplate" as const, label: "This Book Belongs To Bookplate" },
              { id: "flashcards" as const, label: "Sight-Word Flashcards" },
              { id: "passport" as const, label: "Whiskerly Woods Reading Passport" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setKind(item.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                  kind === item.id
                    ? "bg-blue-600 text-white"
                    : "bg-[#f3eadb] text-[#574a3c] hover:bg-[#e8dcc8]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {kind === "story-map" && (
            <select
              value={bookId}
              onChange={(e) => setBookId(e.target.value)}
              className="rounded-xl border border-[#d9cab3] bg-white px-3 py-2 text-sm font-bold"
            >
              {STORIES.map((s) => (
                <option key={s.id} value={s.id}>
                  Read-Along {s.bookNumber}: {s.title}
                </option>
              ))}
            </select>
          )}
          {kind === "bookplate" && (
            <input
              type="text"
              value={readerName}
              onChange={(e) => setReaderName(e.target.value)}
              placeholder="Optional child's name..."
              aria-label="Child's name for bookplate"
              className="rounded-xl border border-[#d9cab3] bg-white px-3 py-2 text-sm font-semibold text-[#3d2817] placeholder:text-[#9c8266]"
            />
          )}
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-full bg-[#2b241d] px-5 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-[#44392e]"
          >
            <Printer className="h-4 w-4" />
            Print / Save PDF
          </button>
        </div>
      </div>

      {/* SHEET 1: Back-of-Book Story Geography Sheet */}
      {kind === "story-map" && (
        <div className="print-sheet rounded-3xl border-2 border-[#e3d4bc] bg-white p-8 shadow-sm">
          <div className="flex items-start justify-between border-b-2 border-[#efe4d2] pb-4">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-blue-700">
                Bennie the Cat · Back-of-Book Story Geography Record
              </div>
              <h2 className="mt-1 font-display text-3xl font-bold text-[#2b241d]">
                Read-Along {book.bookNumber}: {book.title}
              </h2>
            </div>
            <div className="text-4xl">{book.coverEmoji}</div>
          </div>

          {/* Printable Back-of-Book Whiskerly Woods Map */}
          <div className="mt-5 overflow-hidden rounded-2xl border border-[#d9cab3] bg-[#f7faf2]">
            <svg
              viewBox="0 0 1200 800"
              className="h-auto w-full"
              role="img"
              aria-label={`Printable back-of-book map for ${book.title}`}
            >
              <rect width="1200" height="800" fill="#f5faee" />
              <ellipse cx="785" cy="205" rx="58" ry="34" fill="#bae6fd" stroke="#38bdf8" strokeWidth="2" />
              <path
                d="M 0,680 Q 160,695 270,735 T 430,800 L 0,800 Z"
                fill="#93c5fd"
                opacity="0.7"
              />
              {/* Fixed trails (quiet) */}
              {TRAILS.map((trail) => (
                <polyline
                  key={trail.id}
                  points={trail.points.map((p) => `${p.x},${p.y}`).join(" ")}
                  fill="none"
                  stroke="#b59d7d"
                  strokeWidth="3"
                  strokeDasharray="6 6"
                  opacity="0.45"
                />
              ))}
              {/* Highlighted story route */}
              <polyline
                points={book.geography.travelRoutePoints.map((p) => `${p.x},${p.y}`).join(" ")}
                fill="none"
                stroke="#2563eb"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* All 50 fixed locations (quieter unless featured) */}
              {ALL_LOCATIONS.map((loc) => {
                const isStart = book.geography.startingLocationId === loc.id;
                const isPrimary = book.geography.primaryLocationId === loc.id;
                const featured = isStart || isPrimary;
                return (
                  <g
                    key={loc.id}
                    transform={`translate(${loc.coords.x}, ${loc.coords.y})`}
                    opacity={featured ? 1 : 0.35}
                  >
                    <circle
                      r={isPrimary ? 22 : isStart ? 19 : 9}
                      fill={isPrimary ? "#f59e0b" : isStart ? "#2563eb" : "#ffffff"}
                      stroke={isPrimary ? "#b45309" : isStart ? "#1d4ed8" : "#8c7559"}
                      strokeWidth={featured ? 3 : 1.5}
                    />
                    {featured && (
                      <>
                        <text textAnchor="middle" dominantBaseline="central" fontSize="16">
                          {isPrimary ? "★" : "🎀"}
                        </text>
                        <rect
                          x={-Math.max(54, loc.name.length * 3.8)}
                          y="24"
                          width={Math.max(108, loc.name.length * 7.6)}
                          height="20"
                          rx="10"
                          fill="#1e3a8a"
                        />
                        <text
                          y="34"
                          textAnchor="middle"
                          dominantBaseline="central"
                          fill="#ffffff"
                          fontSize="11.5"
                          fontWeight="700"
                        >
                          {loc.name}
                        </text>
                      </>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="space-y-3 text-sm">
              <div className="rounded-2xl bg-[#fdf8ef] p-4">
                <div className="font-extrabold text-blue-800">🎀 Starting Location</div>
                <div>
                  {book.geography.startingLocationId} —{" "}
                  {LOCATION_BY_ID[book.geography.startingLocationId]?.name}
                </div>
              </div>
              <div className="rounded-2xl bg-[#fdf8ef] p-4">
                <div className="font-extrabold text-blue-800">🐾 Travel Route</div>
                <div>{book.geography.travelRouteTrails.join(" → ")}</div>
              </div>
              <div className="rounded-2xl bg-[#fdf8ef] p-4">
                <div className="font-extrabold text-amber-800">★ Primary Story Location</div>
                <div>
                  {book.geography.primaryLocationId} —{" "}
                  {LOCATION_BY_ID[book.geography.primaryLocationId]?.name}
                </div>
              </div>
              <div className="rounded-2xl bg-rose-50 p-4">
                <div className="font-extrabold text-rose-800">♥ Character Meeting Point</div>
                <div>{book.geography.meetingPoint}</div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-[#e3d4bc] p-4">
                <div className="font-display text-base font-bold text-[#2b241d]">
                  Interior Story Areas Checklist
                </div>
                <div className="mt-2 space-y-2 text-sm">
                  {book.geography.interiorStoryAreas.map((area, idx) => (
                    <div key={area} className="flex items-center gap-2">
                      <span className="inline-block h-4 w-4 rounded border border-[#8c7559]" />
                      <span className="font-bold text-amber-700">{CIRCLED_NUMS[idx] ?? idx + 1}</span>
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border-2 border-dashed border-[#cbb89d] p-4">
                <div className="font-display text-base font-bold text-[#2b241d]">
                  Draw Your Favorite Part of This Place!
                </div>
                <div className="mt-2 h-32 rounded-xl bg-[#fdfaf3]" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SHEET 2: Sight-Word Flashcards */}
      {kind === "flashcards" && (
        <div className="print-sheet rounded-3xl border border-[#e3d4bc] bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between border-b border-[#efe4d2] pb-3">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#2b241d]">
                Bennie&apos;s Sight-Word Flashcards
              </h2>
              <p className="text-xs text-[#6b5d4d]">
                Cut along the dashed lines and practice sounding out each word together!
              </p>
            </div>
            <span className="text-2xl">✂️</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {allWords.map((sw) => (
              <div
                key={sw.word}
                className="rounded-2xl border-2 border-dashed border-[#cbb89d] bg-[#fdfaf3] p-5 text-center"
              >
                <div className="font-display text-3xl font-bold text-[#2b241d]">
                  {sw.word}
                </div>
                <div className="mt-1 font-mono text-sm font-bold text-blue-700">
                  {sw.phonics}
                </div>
                <p className="mt-2 text-xs text-[#4f4337]">{sw.meaning}</p>
                <p className="mt-2 text-[11px] italic text-[#7c6b58]">
                  &ldquo;{sw.example}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SHEET 3: Reading Passport */}
      {kind === "passport" && (
        <div className="print-sheet rounded-3xl border-2 border-[#e3d4bc] bg-white p-8 shadow-sm">
          <div className="border-b-2 border-[#efe4d2] pb-4">
            <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
              Whiskerly Woods · Official Young Reader&apos;s Passport
            </div>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#2b241d]">
              Reader Name: ___________________________
            </h2>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {STORIES.map((s) => (
              <div
                key={s.id}
                className="flex items-start gap-3 rounded-2xl border border-[#e3d4bc] p-4"
              >
                <div className="mt-1 h-6 w-6 shrink-0 rounded-md border-2 border-[#8c7559]" />
                <div>
                  <div className="font-display text-lg font-bold text-[#2b241d]">
                    {s.coverEmoji} Read-Along {s.bookNumber}: {s.title}
                  </div>
                  <div className="text-xs text-[#6b5d4d]">
                    Primary Stop: {s.geography.primaryLocationId} · {s.readingLevel}
                  </div>
                  <div className="mt-2 text-xs text-[#7c6b58]">
                    Date Read: ______________ · Favorite Word: ____________
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* SHEET 4: This Book Belongs To Bookplate */}
      {kind === "bookplate" && (
        <div className="print-sheet mx-auto max-w-3xl rounded-3xl border-2 border-[#e3d4bc] bg-[#fffdf7] p-6 shadow-sm sm:p-8">
          <div className="text-center">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#8c4b23]">
              Bennie the Cat · Official Watercolor Bookplate
            </div>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#3d2817]">
              This Book Belongs To:
            </h2>
          </div>

          <div className="art-plate relative mt-5 overflow-hidden rounded-2xl bg-[#fff9ec]">
            <img
              src="/art/bennie-rainbow-crayons.jpg"
              alt="This Book Belongs To watercolor bookplate with Bennie the Cat, Sparkle Bear, and crayons"
              className="w-full object-cover"
            />
            {readerName.trim() && (
              <div className="pointer-events-none absolute inset-x-0 top-[21%] text-center">
                <span className="inline-block rounded-full bg-[#fff9ec]/85 px-5 py-1 font-display text-2xl font-bold text-[#c85628] shadow-xs sm:text-3xl">
                  {readerName.trim()}
                </span>
              </div>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#efe0c2] pt-4 text-xs font-semibold text-[#6c4f37]">
            <span>Whiskerly Woods · Bennie the Cat Media Co.</span>
            <span>Cut along border or print full-page as a keepsake bookplate</span>
          </div>
        </div>
      )}
    </div>
  );
}
