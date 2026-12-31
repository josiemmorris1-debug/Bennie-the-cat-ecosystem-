import { useMemo, useState } from "react";
import { LOCATION_BY_ID, PHONICS_CHALLENGES, STORIES } from "@bennie/canon";
import { CheckCircle2, RotateCcw, Sparkles, Star, Volume2 } from "lucide-react";
import { speakText } from "../utils/speech";
import { playGentleTryAgain, playSuccessChime } from "../utils/audio";
import type { SiteStyle } from "./StyleSwitcherBar";

const PHONETIC_TILE_SPEECH: Record<string, string> = {
  b: "buh",
  d: "duh",
  k: "kuh",
  l: "lll",
  m: "mmm",
  p: "puh",
  r: "rrr",
  s: "sss",
  t: "tuh",
  w: "wuh",
  i: "ih",
  oo: "uh",
  ea: "eee",
  ai: "ay",
  ar: "ar",
  igh: "eye",
  sh: "shhh",
  ch: "chuh",
  th: "thhh",
  ng: "ng",
  st: "stuh",
  tr: "truh",
};

interface PhonicsGamesProps {
  siteStyle?: SiteStyle;
}

export function PhonicsGames({ siteStyle = "petethecat" }: PhonicsGamesProps = {}) {
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [pickedTiles, setPickedTiles] = useState<string[]>([]);
  const [status, setStatus] = useState<"playing" | "correct" | "retry">("playing");
  const [stars, setStars] = useState(0);
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set());

  const challenge = PHONICS_CHALLENGES[challengeIdx];
  const loc = LOCATION_BY_ID[challenge.locationId];

  // Deterministic shuffled bank per challenge
  const tileBank = useMemo(() => {
    const all = [...challenge.tiles, ...challenge.distractors];
    return all.sort((a, b) => a.localeCompare(b));
  }, [challenge]);

  const allSightWords = useMemo(
    () => STORIES.flatMap((s) => s.sightWords),
    []
  );

  const handleTilePick = (tile: string) => {
    if (status === "correct") return;
    const next = [...pickedTiles, tile];
    setPickedTiles(next);

    const built = next.join("");
    if (built === challenge.targetWord) {
      setStatus("correct");
      playSuccessChime();
      speakText(`Wonderful! ${challenge.targetWord}!`, { rate: 0.9 });
      if (!completedIds.has(challenge.id)) {
        setCompletedIds((prev) => new Set(prev).add(challenge.id));
        setStars((s) => s + 1);
      }
    } else if (next.length >= challenge.tiles.length) {
      setStatus("retry");
      playGentleTryAgain();
      speakText(PHONETIC_TILE_SPEECH[tile] ?? tile, { rate: 0.85 });
    } else {
      setStatus("playing");
      speakText(PHONETIC_TILE_SPEECH[tile] ?? tile, { rate: 0.85 });
    }
  };

  const resetChallenge = () => {
    setPickedTiles([]);
    setStatus("playing");
  };

  const nextChallenge = () => {
    setChallengeIdx((i) => (i + 1) % PHONICS_CHALLENGES.length);
    setPickedTiles([]);
    setStatus("playing");
  };

  if (siteStyle === "bluey") {
    return (
      <div className="page-fade space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[2rem] bg-[#eaf6ff] p-5">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#2f96eb]">
              <Sparkles className="h-3.5 w-3.5" />
              Whiskerly Woods Schoolhouse · Phonics &amp; Reading Games
            </div>
            <h1 className="mt-2 font-display text-2xl font-bold text-[#22354d] sm:text-3xl">
              Bennie&apos;s Word Builder
            </h1>
            <p className="mt-1 text-sm text-[#3d4f63]">
              Tap the phonics sound tiles in order to build words from across Whiskerly Woods!
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-[#22354d]">
            <Star className="h-6 w-6 fill-[#2f96eb] text-[#2f96eb]" />
            <div>
              <div className="font-display text-xl font-bold leading-none">
                {stars} / {PHONICS_CHALLENGES.length}
              </div>
              <div className="text-xs font-bold">Reading Stars</div>
            </div>
          </div>
        </div>

        {/* Word Builder Game Card */}
        <div className="rounded-[2rem] border border-[#cfe3f7] bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-[#eaf6ff] px-3 py-1 text-xs font-bold text-[#2f96eb]">
              Word {challengeIdx + 1} of {PHONICS_CHALLENGES.length} · Pattern: {challenge.phonicsPattern}
            </span>
            {loc && (
              <span className="text-xs font-bold text-[#3d4f63]">
                {loc.icon} Connected Location: {loc.id} {loc.name}
              </span>
            )}
          </div>

          <div className="mt-5 text-center">
            <p className="text-base font-bold text-[#22354d]">{challenge.hint}</p>
            <button
              onClick={() => speakText(challenge.targetWord, { rate: 0.8 })}
              className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#2f96eb] px-5 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-[#1e7fd1]"
            >
              <Volume2 className="h-4 w-4" />
              Hear the Word
            </button>

            {/* Word Slots */}
            <div className="mt-6 flex items-center justify-center gap-3">
              {challenge.tiles.map((_, idx) => {
                const filled = pickedTiles[idx];
                return (
                  <div
                    key={idx}
                    className={`flex h-16 min-w-[68px] items-center justify-center rounded-2xl border-2 px-4 font-display text-3xl font-bold transition ${
                      status === "correct"
                        ? "border-emerald-500 bg-emerald-50 text-emerald-800"
                        : filled
                          ? "border-[#2f96eb] bg-[#eaf6ff] text-[#22354d]"
                          : "border-dashed border-[#cfe3f7] bg-[#f8fbff] text-[#7693b3]"
                    }`}
                  >
                    {filled ?? "?"}
                  </div>
                );
              })}
            </div>

            {/* Feedback */}
            {status === "correct" && (
              <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-1.5 text-sm font-bold text-emerald-800">
                <CheckCircle2 className="h-4 w-4" />
                You built &ldquo;{challenge.targetWord}&rdquo;!
              </div>
            )}
            {status === "retry" && (
              <div className="mt-4 text-sm font-bold text-amber-700">
                Almost! Tap Reset and listen to each sound again.
              </div>
            )}

            {/* Tile Bank */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {tileBank.map((tile, i) => (
                <button
                  key={`${tile}-${i}`}
                  onClick={() => handleTilePick(tile)}
                  disabled={status === "correct"}
                  className="rounded-2xl border-2 border-[#cfe3f7] bg-white px-6 py-3 font-display text-2xl font-bold text-[#22354d] shadow-xs transition hover:-translate-y-0.5 hover:border-[#2f96eb] hover:bg-[#eaf6ff] disabled:opacity-40"
                >
                  {tile}
                </button>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                onClick={resetChallenge}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf6ff] px-4 py-2 text-sm font-bold text-[#22354d] hover:bg-[#dcf0ff]"
              >
                <RotateCcw className="h-4 w-4" />
                Reset
              </button>
              <button
                onClick={nextChallenge}
                className="rounded-full bg-[#2f96eb] px-5 py-2 text-sm font-bold text-white hover:bg-[#1e7fd1]"
              >
                Next Word →
              </button>
            </div>
          </div>
        </div>

        {/* Sight Word Sound Wall */}
        <div className="rounded-[2rem] border border-[#cfe3f7] bg-white p-6 shadow-sm">
          <h2 className="font-display text-xl font-bold text-[#22354d]">
            Whiskerly Woods Sight-Word Sound Wall
          </h2>
          <p className="mt-1 text-sm text-[#3d4f63]">
            Tap any card to hear the word and practice its phonics chunks.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {allSightWords.map((sw) => (
              <button
                key={sw.word}
                onClick={() => speakText(`${sw.word}. ${sw.example}`, { rate: 0.9 })}
                className="rounded-2xl border border-[#cfe3f7] bg-[#f8fbff] p-4 text-left transition hover:border-[#2f96eb] hover:bg-[#eaf6ff]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-xl font-bold text-[#22354d]">{sw.word}</span>
                  <Volume2 className="h-4 w-4 text-[#2f96eb]" />
                </div>
                <div className="mt-0.5 font-mono text-xs font-bold text-[#2f96eb]">
                  {sw.phonics}
                </div>
                <div className="mt-1.5 text-xs text-[#3d4f63]">{sw.meaning}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (siteStyle === "pbskids") {
    return (
      <div className="page-fade space-y-6">
        {/* Royal-blue header */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[2rem] bg-[#142582] p-5 text-white">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#ffe436] px-3 py-1 text-xs font-extrabold text-[#142582]">
              <Sparkles className="h-3.5 w-3.5" />
              Whiskerly Woods Schoolhouse · Phonics &amp; Reading Games
            </div>
            <h1 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              Bennie&apos;s Word Builder
            </h1>
            <p className="mt-1 text-sm text-white/85">
              Tap the phonics sound tiles in order to build words from across Whiskerly Woods!
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-[#142582] ring-4 ring-[#f26a2e]">
            <Star className="h-6 w-6 fill-[#f26a2e] text-[#f26a2e]" />
            <div>
              <div className="font-display text-xl font-bold leading-none">
                {stars} / {PHONICS_CHALLENGES.length}
              </div>
              <div className="text-xs font-bold">Reading Stars</div>
            </div>
          </div>
        </div>

        {/* Word Builder Game Card */}
        <div className="rounded-[2rem] border-4 border-[#142582] bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-[#eaf0ff] px-3 py-1 text-xs font-bold text-[#142582]">
              Word {challengeIdx + 1} of {PHONICS_CHALLENGES.length} · Pattern: {challenge.phonicsPattern}
            </span>
            {loc && (
              <span className="text-xs font-bold text-[#2b3a73]">
                {loc.icon} Connected Location: {loc.id} {loc.name}
              </span>
            )}
          </div>

          <div className="mt-5 text-center">
            <p className="text-base font-bold text-[#142582]">{challenge.hint}</p>
            <button
              onClick={() => speakText(challenge.targetWord, { rate: 0.8 })}
              className="mt-3 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#ffe436] text-[#142582] shadow-[0_8px_18px_-6px_rgba(0,0,0,0.45)] ring-4 ring-[#f26a2e] transition hover:scale-105"
              aria-label="Hear the word"
            >
              <Volume2 className="h-7 w-7" />
            </button>

            {/* Word Slots */}
            <div className="mt-6 flex items-center justify-center gap-3">
              {challenge.tiles.map((_, idx) => {
                const filled = pickedTiles[idx];
                return (
                  <div
                    key={idx}
                    className={`flex h-16 min-w-[68px] items-center justify-center rounded-2xl border-2 px-4 font-display text-3xl font-bold transition ${
                      status === "correct"
                        ? "border-emerald-500 bg-emerald-50 text-emerald-800"
                        : filled
                          ? "border-[#142582] bg-[#eaf0ff] text-[#142582]"
                          : "border-dashed border-[#dbe4ff] bg-[#f6f8ff] text-[#5c6fa3]"
                    }`}
                  >
                    {filled ?? "?"}
                  </div>
                );
              })}
            </div>

            {/* Feedback */}
            {status === "correct" && (
              <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-1.5 text-sm font-bold text-emerald-800">
                <CheckCircle2 className="h-4 w-4" />
                You built &ldquo;{challenge.targetWord}&rdquo;!
              </div>
            )}
            {status === "retry" && (
              <div className="mt-4 text-sm font-bold text-amber-700">
                Almost! Tap Reset and listen to each sound again.
              </div>
            )}

            {/* Tile Bank */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {tileBank.map((tile, i) => (
                <button
                  key={`${tile}-${i}`}
                  onClick={() => handleTilePick(tile)}
                  disabled={status === "correct"}
                  className="rounded-2xl border-2 border-[#142582] bg-[#eaf0ff] px-6 py-3 font-display text-2xl font-bold text-[#142582] shadow-xs transition hover:-translate-y-0.5 hover:bg-[#d6e2ff] disabled:opacity-40"
                >
                  {tile}
                </button>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                onClick={resetChallenge}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf0ff] px-4 py-2 text-sm font-bold text-[#142582] hover:bg-[#d6e2ff]"
              >
                <RotateCcw className="h-4 w-4" />
                Reset
              </button>
              <button
                onClick={nextChallenge}
                className="rounded-full bg-[#f26a2e] px-5 py-2 text-sm font-bold text-white hover:bg-[#dc551c]"
              >
                Next Word →
              </button>
            </div>
          </div>
        </div>

        {/* Sight Word Sound Wall */}
        <div className="rounded-[2rem] border-4 border-[#142582] bg-white p-6 shadow-sm">
          <h2 className="font-display text-xl font-bold text-[#142582]">
            Whiskerly Woods Sight-Word Sound Wall
          </h2>
          <p className="mt-1 text-sm text-[#2b3a73]">
            Tap any card to hear the word and practice its phonics chunks.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {allSightWords.map((sw) => (
              <button
                key={sw.word}
                onClick={() => speakText(`${sw.word}. ${sw.example}`, { rate: 0.9 })}
                className="rounded-2xl border-2 border-[#dbe4ff] bg-[#f6f8ff] p-4 text-left transition hover:border-[#142582] hover:bg-[#eaf0ff]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-xl font-bold text-[#142582]">{sw.word}</span>
                  <Volume2 className="h-4 w-4 text-[#f26a2e]" />
                </div>
                <div className="mt-0.5 font-mono text-xs font-bold text-[#142582]">
                  {sw.phonics}
                </div>
                <div className="mt-1.5 text-xs text-[#2b3a73]">{sw.meaning}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (siteStyle === "petethecat") {
    return (
      <div className="page-fade space-y-6">
        {/* Solid bright-yellow header */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-md bg-[#ffe100] p-5">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-md bg-white px-3 py-1 text-xs font-extrabold text-[#b84312] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              Whiskerly Woods Schoolhouse · Phonics &amp; Reading Games
            </div>
            <h1 className="mt-2 font-display text-2xl font-extrabold text-[#b84312] uppercase sm:text-3xl">
              Bennie&apos;s Word Builder
            </h1>
            <p className="mt-1 text-sm font-semibold text-[#5c3d1e]">
              Tap the phonics sound tiles in order to build words from across Whiskerly Woods!
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-md bg-white px-4 py-3 text-[#1959b8]">
            <Star className="h-6 w-6 fill-[#f26a2e] text-[#f26a2e]" />
            <div>
              <div className="font-display text-xl font-bold leading-none">
                {stars} / {PHONICS_CHALLENGES.length}
              </div>
              <div className="text-xs font-bold">Reading Stars</div>
            </div>
          </div>
        </div>

        {/* Word Builder Game Card */}
        <div className="rounded-md border-4 border-[#ffe100] bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-md bg-[#eef2fb] px-3 py-1 text-xs font-bold text-[#1959b8]">
              Word {challengeIdx + 1} of {PHONICS_CHALLENGES.length} · Pattern: {challenge.phonicsPattern}
            </span>
            {loc && (
              <span className="text-xs font-bold text-[#5c3d1e]">
                {loc.icon} Connected Location: {loc.id} {loc.name}
              </span>
            )}
          </div>

          <div className="mt-5 text-center">
            <p className="text-base font-bold text-[#b84312]">{challenge.hint}</p>
            <button
              onClick={() => speakText(challenge.targetWord, { rate: 0.8 })}
              className="mt-3 inline-flex items-center gap-2 rounded-md bg-[#00a8e8] px-5 py-2.5 text-sm font-extrabold text-white shadow-sm hover:bg-[#008bc2]"
            >
              <Volume2 className="h-4 w-4" />
              Hear the Word
            </button>

            {/* Word Slots */}
            <div className="mt-6 flex items-center justify-center gap-3">
              {challenge.tiles.map((_, idx) => {
                const filled = pickedTiles[idx];
                return (
                  <div
                    key={idx}
                    className={`flex h-16 min-w-[68px] items-center justify-center rounded-md border-2 px-4 font-display text-3xl font-bold transition ${
                      status === "correct"
                        ? "border-emerald-500 bg-emerald-50 text-emerald-800"
                        : filled
                          ? "border-[#00a8e8] bg-[#eaf6ff] text-[#1959b8]"
                          : "border-dashed border-[#fff0a8] bg-[#fffdf0] text-[#a98a5e]"
                    }`}
                  >
                    {filled ?? "?"}
                  </div>
                );
              })}
            </div>

            {/* Feedback */}
            {status === "correct" && (
              <div className="mt-4 inline-flex items-center gap-2 rounded-md bg-emerald-100 px-4 py-1.5 text-sm font-bold text-emerald-800">
                <CheckCircle2 className="h-4 w-4" />
                You built &ldquo;{challenge.targetWord}&rdquo;!
              </div>
            )}
            {status === "retry" && (
              <div className="mt-4 text-sm font-bold text-amber-700">
                Almost! Tap Reset and listen to each sound again.
              </div>
            )}

            {/* Tile Bank */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {tileBank.map((tile, i) => (
                <button
                  key={`${tile}-${i}`}
                  onClick={() => handleTilePick(tile)}
                  disabled={status === "correct"}
                  className="rounded-md border-2 border-[#ffe100] bg-[#fffdf0] px-6 py-3 font-display text-2xl font-bold text-[#b84312] shadow-xs transition hover:-translate-y-0.5 hover:bg-[#fff6d6] disabled:opacity-40"
                >
                  {tile}
                </button>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                onClick={resetChallenge}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#fff6d6] px-4 py-2 text-sm font-bold text-[#b84312] hover:bg-[#ffecb0]"
              >
                <RotateCcw className="h-4 w-4" />
                Reset
              </button>
              <button
                onClick={nextChallenge}
                className="rounded-md bg-[#1959b8] px-5 py-2 text-sm font-bold text-white hover:bg-[#134694]"
              >
                Next Word →
              </button>
            </div>
          </div>
        </div>

        {/* Sight Word Sound Wall */}
        <div className="rounded-md border-4 border-[#ffe100] bg-white p-6 shadow-sm">
          <h2 className="font-display text-xl font-extrabold text-[#b84312] uppercase">
            Whiskerly Woods Sight-Word Sound Wall
          </h2>
          <p className="mt-1 text-sm font-semibold text-[#5c3d1e]">
            Tap any card to hear the word and practice its phonics chunks.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {allSightWords.map((sw) => (
              <button
                key={sw.word}
                onClick={() => speakText(`${sw.word}. ${sw.example}`, { rate: 0.9 })}
                className="rounded-md border-2 border-[#fff0a8] bg-[#fffdf0] p-4 text-left transition hover:border-[#00a8e8] hover:bg-[#eaf6ff]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-xl font-bold text-[#b84312]">{sw.word}</span>
                  <Volume2 className="h-4 w-4 text-[#00a8e8]" />
                </div>
                <div className="mt-0.5 font-mono text-xs font-bold text-[#1959b8]">
                  {sw.phonics}
                </div>
                <div className="mt-1.5 text-xs text-[#5c3d1e]">{sw.meaning}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (siteStyle === "drseuss") {
    return (
      <div className="page-fade space-y-6">
        {/* Cyan-gradient header */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-gradient-to-r from-[#24c6f5] via-[#3bd2fa] to-[#1ab5e8] p-5 text-white shadow-lg">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-extrabold tracking-wide uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              Whiskerly Woods Schoolhouse · Phonics &amp; Reading Games
            </div>
            <h1 className="mt-2 font-display text-2xl font-extrabold uppercase drop-shadow-[0_3px_0_rgba(16,86,138,0.35)] sm:text-3xl">
              Bennie&apos;s Word Builder
            </h1>
            <p className="mt-1 text-sm font-semibold text-white/90">
              Tap the phonics sound tiles in order to build words from across Whiskerly Woods!
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[#1ab5e8]">
            <Star className="h-6 w-6 fill-[#f26a2e] text-[#f26a2e]" />
            <div>
              <div className="font-display text-xl font-bold leading-none">
                {stars} / {PHONICS_CHALLENGES.length}
              </div>
              <div className="text-xs font-bold">Reading Stars</div>
            </div>
          </div>
        </div>

        {/* Word Builder Game Card */}
        <div className="rounded-3xl border-4 border-[#24c6f5] bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-[#eaf9ff] px-3 py-1 text-xs font-bold text-[#1ab5e8]">
              Word {challengeIdx + 1} of {PHONICS_CHALLENGES.length} · Pattern: {challenge.phonicsPattern}
            </span>
            {loc && (
              <span className="text-xs font-bold text-[#182230]">
                {loc.icon} Connected Location: {loc.id} {loc.name}
              </span>
            )}
          </div>

          <div className="mt-5 text-center">
            <p className="text-base font-bold text-[#182230] uppercase">{challenge.hint}</p>
            <button
              onClick={() => speakText(challenge.targetWord, { rate: 0.8 })}
              className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#f26a2e] px-5 py-2.5 text-sm font-extrabold text-white shadow-sm drop-shadow-sm hover:bg-[#dc561b]"
            >
              <Volume2 className="h-4 w-4" />
              Hear the Word
            </button>

            {/* Word Slots */}
            <div className="mt-6 flex items-center justify-center gap-3">
              {challenge.tiles.map((_, idx) => {
                const filled = pickedTiles[idx];
                return (
                  <div
                    key={idx}
                    className={`flex h-16 min-w-[68px] items-center justify-center rounded-full border-2 px-4 font-display text-3xl font-bold transition ${
                      status === "correct"
                        ? "border-emerald-500 bg-emerald-50 text-emerald-800"
                        : filled
                          ? "border-[#1ab5e8] bg-[#eaf9ff] text-[#182230]"
                          : "border-dashed border-[#bfe9f5] bg-[#f7fdff] text-[#8fb9c9]"
                    }`}
                  >
                    {filled ?? "?"}
                  </div>
                );
              })}
            </div>

            {/* Feedback */}
            {status === "correct" && (
              <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-1.5 text-sm font-bold text-emerald-800">
                <CheckCircle2 className="h-4 w-4" />
                You built &ldquo;{challenge.targetWord}&rdquo;!
              </div>
            )}
            {status === "retry" && (
              <div className="mt-4 text-sm font-bold text-amber-700">
                Almost! Tap Reset and listen to each sound again.
              </div>
            )}

            {/* Tile Bank */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {tileBank.map((tile, i) => (
                <button
                  key={`${tile}-${i}`}
                  onClick={() => handleTilePick(tile)}
                  disabled={status === "correct"}
                  className="rounded-full border-2 border-[#24c6f5] bg-[#f7fdff] px-6 py-3 font-display text-2xl font-bold text-[#182230] shadow-xs transition hover:-translate-y-0.5 hover:bg-[#eaf9ff] disabled:opacity-40"
                >
                  {tile}
                </button>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                onClick={resetChallenge}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf9ff] px-4 py-2 text-sm font-bold text-[#182230] hover:bg-[#d2f1ff]"
              >
                <RotateCcw className="h-4 w-4" />
                Reset
              </button>
              <button
                onClick={nextChallenge}
                className="rounded-full bg-[#1ab5e8] px-5 py-2 text-sm font-bold text-white hover:bg-[#0f9bcb]"
              >
                Next Word →
              </button>
            </div>
          </div>
        </div>

        {/* Sight Word Sound Wall */}
        <div className="rounded-3xl border-4 border-[#24c6f5] bg-white p-6 shadow-sm">
          <h2 className="font-display text-xl font-extrabold text-[#182230] uppercase">
            Whiskerly Woods Sight-Word Sound Wall
          </h2>
          <p className="mt-1 text-sm font-semibold text-[#182230]">
            Tap any card to hear the word and practice its phonics chunks.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {allSightWords.map((sw) => (
              <button
                key={sw.word}
                onClick={() => speakText(`${sw.word}. ${sw.example}`, { rate: 0.9 })}
                className="rounded-3xl border-2 border-[#bfe9f5] bg-[#f7fdff] p-4 text-left transition hover:border-[#1ab5e8] hover:bg-[#eaf9ff]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-xl font-bold text-[#182230]">{sw.word}</span>
                  <Volume2 className="h-4 w-4 text-[#1ab5e8]" />
                </div>
                <div className="mt-0.5 font-mono text-xs font-bold text-[#1ab5e8]">
                  {sw.phonics}
                </div>
                <div className="mt-1.5 text-xs text-[#182230]">{sw.meaning}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#e8dcc8] bg-[#fffdf8] p-5 shadow-sm">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
            <Sparkles className="h-3.5 w-3.5" />
            Whiskerly Woods Schoolhouse · Phonics &amp; Reading Games
          </div>
          <h1 className="mt-2 font-display text-2xl font-bold text-[#2b241d] sm:text-3xl">
            Bennie&apos;s Word Builder
          </h1>
          <p className="mt-1 text-sm text-[#6b5d4d]">
            Tap the phonics sound tiles in order to build words from across Whiskerly Woods!
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-2xl bg-amber-50 px-4 py-3 text-amber-900">
          <Star className="h-6 w-6 fill-amber-400 text-amber-500" />
          <div>
            <div className="font-display text-xl font-bold leading-none">
              {stars} / {PHONICS_CHALLENGES.length}
            </div>
            <div className="text-xs font-bold">Reading Stars</div>
          </div>
        </div>
      </div>

      {/* Word Builder Game Card */}
      <div className="rounded-3xl border border-[#e8dcc8] bg-[#fffdf8] p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-800">
            Word {challengeIdx + 1} of {PHONICS_CHALLENGES.length} · Pattern: {challenge.phonicsPattern}
          </span>
          {loc && (
            <span className="text-xs font-bold text-[#6b5d4d]">
              {loc.icon} Connected Location: {loc.id} {loc.name}
            </span>
          )}
        </div>

        <div className="mt-5 text-center">
          <p className="text-base font-bold text-[#4f4337]">{challenge.hint}</p>
          <button
            onClick={() => speakText(challenge.targetWord, { rate: 0.8 })}
            className="mt-3 inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-blue-700"
          >
            <Volume2 className="h-4 w-4" />
            Hear the Word
          </button>

          {/* Word Slots */}
          <div className="mt-6 flex items-center justify-center gap-3">
            {challenge.tiles.map((_, idx) => {
              const filled = pickedTiles[idx];
              return (
                <div
                  key={idx}
                  className={`flex h-16 min-w-[68px] items-center justify-center rounded-2xl border-2 px-4 font-display text-3xl font-bold transition ${
                    status === "correct"
                      ? "border-emerald-500 bg-emerald-50 text-emerald-800"
                      : filled
                        ? "border-blue-400 bg-blue-50 text-blue-900"
                        : "border-dashed border-[#cbb89d] bg-[#fdf8ef] text-[#b4a18a]"
                  }`}
                >
                  {filled ?? "?"}
                </div>
              );
            })}
          </div>

          {/* Feedback */}
          {status === "correct" && (
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-1.5 text-sm font-bold text-emerald-800">
              <CheckCircle2 className="h-4 w-4" />
              You built &ldquo;{challenge.targetWord}&rdquo;!
            </div>
          )}
          {status === "retry" && (
            <div className="mt-4 text-sm font-bold text-amber-700">
              Almost! Tap Reset and listen to each sound again.
            </div>
          )}

          {/* Tile Bank */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {tileBank.map((tile, i) => (
              <button
                key={`${tile}-${i}`}
                onClick={() => handleTilePick(tile)}
                disabled={status === "correct"}
                className="rounded-2xl border-2 border-[#e3d4bc] bg-white px-6 py-3 font-display text-2xl font-bold text-[#2b241d] shadow-xs transition hover:-translate-y-0.5 hover:border-blue-400 hover:bg-blue-50 disabled:opacity-40"
              >
                {tile}
              </button>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              onClick={resetChallenge}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#d9cab3] bg-white px-4 py-2 text-sm font-bold text-[#4f4337] hover:bg-[#f3eadb]"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>
            <button
              onClick={nextChallenge}
              className="rounded-full bg-[#2b241d] px-5 py-2 text-sm font-bold text-white hover:bg-[#44392e]"
            >
              Next Word →
            </button>
          </div>
        </div>
      </div>

      {/* Sight Word Sound Wall */}
      <div className="rounded-3xl border border-[#e8dcc8] bg-[#fffdf8] p-6 shadow-sm">
        <h2 className="font-display text-xl font-bold text-[#2b241d]">
          Whiskerly Woods Sight-Word Sound Wall
        </h2>
        <p className="mt-1 text-sm text-[#6b5d4d]">
          Tap any card to hear the word and practice its phonics chunks.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {allSightWords.map((sw) => (
            <button
              key={sw.word}
              onClick={() => speakText(`${sw.word}. ${sw.example}`, { rate: 0.9 })}
              className="rounded-2xl border border-[#e8dcc8] bg-[#fdfaf3] p-4 text-left transition hover:border-amber-400 hover:bg-amber-50"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-xl font-bold text-[#2b241d]">
                  {sw.word}
                </span>
                <Volume2 className="h-4 w-4 text-amber-700" />
              </div>
              <div className="mt-0.5 font-mono text-xs font-bold text-blue-700">
                {sw.phonics}
              </div>
              <div className="mt-1.5 text-xs text-[#5c5042]">{sw.meaning}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
