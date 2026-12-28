import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { BENNIE_EMOTIONS_25, type EmotionalLearningEntry } from "@bennie/canon";
import {
  Award,
  Download,
  Eraser,
  Heart,
  Palette,
  RotateCcw,
  Sparkles,
  Volume2,
  Wind,
} from "lucide-react";
import { playGentleTryAgain, playSuccessChime } from "../utils/audio";
import { speakText, stopSpeaking } from "../utils/speech";
import { awardKidStar, KID_STICKERS, useKidRewards } from "../utils/kidRewards";

export type PlaygroundTab = "feelings" | "coloring" | "memory" | "stickers";

interface KidsPlaygroundProps {
  initialSubTab?: PlaygroundTab;
  subTabRequestKey?: number;
}

const WATERCOLOR_SWATCHES = [
  { name: "Blue Bow", hex: "#3f9cd8" },
  { name: "Honey Gold", hex: "#f5ce63" },
  { name: "Meadow Green", hex: "#5e8b52" },
  { name: "Terracotta", hex: "#d86838" },
  { name: "Berry Pink", hex: "#e57399" },
  { name: "Soft Lilac", hex: "#9b7ede" },
  { name: "Warm Cocoa", hex: "#6c4f37" },
  { name: "Tuxedo Black", hex: "#2b241d" },
];

interface MemoryCard {
  uid: string;
  pairId: string;
  name: string;
  subtitle: string;
  icon: string;
  color: string;
}

const MEMORY_PAIRS = [
  { pairId: "bennie", name: "Bennie", subtitle: "Sparkly Blue Bow", icon: "🐱", color: "#3f9cd8" },
  { pairId: "brucie", name: "Brucie", subtitle: "Sister · Gold Star Collar", icon: "🩶", color: "#64748b" },
  { pairId: "bear", name: "Bear", subtitle: "Brother · Silver Pendant", icon: "🐈‍⬛", color: "#15803d" },
  { pairId: "phineas", name: "Phineas", subtitle: "Brother · Round Glasses", icon: "🤓", color: "#92400e" },
  { pairId: "casper", name: "Casper", subtitle: "Brother · Blue Star Collar", icon: "⭐", color: "#0284c7" },
  { pairId: "sandy", name: "Sandy", subtitle: "Girl Dog · Best Friend", icon: "🐶", color: "#d97706" },
];

function createShuffledDeck(): MemoryCard[] {
  const doubled: MemoryCard[] = [
    ...MEMORY_PAIRS.map((p) => ({ ...p, uid: `${p.pairId}-a` })),
    ...MEMORY_PAIRS.map((p) => ({ ...p, uid: `${p.pairId}-b` })),
  ];
  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return doubled;
}

export function KidsPlayground({
  initialSubTab = "feelings",
  subTabRequestKey = 0,
}: KidsPlaygroundProps) {
  const [subTab, setSubTab] = useState<PlaygroundTab>(initialSubTab);
  const rewards = useKidRewards();

  useEffect(() => {
    setSubTab(initialSubTab);
  }, [initialSubTab, subTabRequestKey]);

  // Feelings Check-In + 4-4-4 Breathing Bubble
  const [selectedEmotion, setSelectedEmotion] = useState<EmotionalLearningEntry>(
    BENNIE_EMOTIONS_25[0]
  );
  const [breathingActive, setBreathingActive] = useState(false);
  const [breathPhase, setBreathPhase] = useState<"inhale" | "hold" | "exhale">("inhale");
  const [breathCycles, setBreathCycles] = useState(0);

  // Watercolor Coloring Pad
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const [brushColor, setBrushColor] = useState(WATERCOLOR_SWATCHES[0].hex);
  const [brushSize, setBrushSize] = useState(14);
  const [isEraser, setIsEraser] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  // Character Memory Match
  const [deck, setDeck] = useState<MemoryCard[]>(() => createShuffledDeck());
  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [wonRound, setWonRound] = useState(false);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  // Pause breathing timer when leaving the Feelings activity
  useEffect(() => {
    if (subTab !== "feelings" && breathingActive) {
      setBreathingActive(false);
    }
  }, [subTab, breathingActive]);

  // 4-4-4 Breathing timer
  useEffect(() => {
    if (!breathingActive || subTab !== "feelings") return;
    const phases: Array<"inhale" | "hold" | "exhale"> = ["inhale", "hold", "exhale"];
    let idx = 0;
    setBreathPhase("inhale");
    const timer = window.setInterval(() => {
      idx = (idx + 1) % phases.length;
      setBreathPhase(phases[idx]);
      if (idx === 0) {
        setBreathCycles((prev) => {
          const next = prev + 1;
          if (next === 1) {
            playSuccessChime();
            awardKidStar("calm-breather", 2);
          }
          return next;
        });
      }
    }, 4000);
    return () => window.clearInterval(timer);
  }, [breathingActive, subTab]);

  // Initialize watercolor paper canvas when coloring tab opens
  useEffect(() => {
    if (subTab !== "coloring") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    if (canvas.dataset.initialized === "true") return;
    canvas.dataset.initialized = "true";
    drawStarterTemplate(ctx, canvas.width, canvas.height);
  }, [subTab]);

  const drawStarterTemplate = (
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number
  ) => {
    ctx.fillStyle = "#fffdf7";
    ctx.fillRect(0, 0, width, height);

    // Gentle rainbow guide arcs for kids to color over
    ctx.save();
    ctx.strokeStyle = "#e8dcc4";
    ctx.lineWidth = 3;
    ctx.setLineDash([8, 8]);
    [190, 155, 120].forEach((r) => {
      ctx.beginPath();
      ctx.arc(width / 2, height - 30, r, Math.PI, 0);
      ctx.stroke();
    });

    // Cute simple Bennie cat & bow outline in center
    ctx.setLineDash([]);
    ctx.strokeStyle = "#cbb592";
    ctx.lineWidth = 3;
    // Head
    ctx.beginPath();
    ctx.arc(width / 2, height / 2 + 25, 58, 0, Math.PI * 2);
    ctx.stroke();
    // Ears
    ctx.beginPath();
    ctx.moveTo(width / 2 - 48, height / 2 - 12);
    ctx.lineTo(width / 2 - 58, height / 2 - 62);
    ctx.lineTo(width / 2 - 15, height / 2 - 30);
    ctx.moveTo(width / 2 + 48, height / 2 - 12);
    ctx.lineTo(width / 2 + 58, height / 2 - 62);
    ctx.lineTo(width / 2 + 15, height / 2 - 30);
    ctx.stroke();
    // Blue Bow outline
    ctx.strokeStyle = "#8bc4e8";
    ctx.beginPath();
    ctx.ellipse(width / 2 - 22, height / 2 - 42, 20, 13, -0.2, 0, Math.PI * 2);
    ctx.ellipse(width / 2 + 22, height / 2 - 42, 20, 13, 0.2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(width / 2, height / 2 - 42, 8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  };

  const getCanvasPoint = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const { x, y } = getCanvasPoint(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = brushSize;
    ctx.strokeStyle = isEraser ? "#fffdf7" : brushColor;
    ctx.globalAlpha = isEraser ? 1 : 0.72;
    ctx.lineTo(x + 0.1, y + 0.1);
    ctx.stroke();
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { x, y } = getCanvasPoint(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
  };

  const handleClearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.globalAlpha = 1;
    drawStarterTemplate(ctx, canvas.width, canvas.height);
  };

  const handleSaveDrawing = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = "my-bennie-watercolor-art.png";
    a.click();
    playSuccessChime();
    awardKidStar("watercolor-artist", 2);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 3000);
  };

  const handlePickEmotion = (emotion: EmotionalLearningEntry) => {
    setSelectedEmotion(emotion);
    playSuccessChime();
    awardKidStar("blue-bow-check-in", 1);
  };

  const handleSpeakAffirmation = () => {
    speakText(
      `Bennie feels ${selectedEmotion.emotion}. ${selectedEmotion.affirmation} Try this: ${selectedEmotion.copingStrategy}`,
      { rate: 0.9 }
    );
  };

  const handleCardClick = (card: MemoryCard) => {
    if (
      flippedUids.includes(card.uid) ||
      matchedPairs.includes(card.pairId) ||
      flippedUids.length >= 2
    ) {
      return;
    }

    const nextFlipped = [...flippedUids, card.uid];
    setFlippedUids(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const [firstUid, secondUid] = nextFlipped;
      const first = deck.find((c) => c.uid === firstUid);
      const second = deck.find((c) => c.uid === secondUid);
      if (first && second && first.pairId === second.pairId) {
        playSuccessChime();
        const nextMatched = [...matchedPairs, first.pairId];
        setMatchedPairs(nextMatched);
        setFlippedUids([]);
        if (nextMatched.length === MEMORY_PAIRS.length) {
          setWonRound(true);
          awardKidStar("memory-champion", 3);
        }
      } else {
        playGentleTryAgain();
        window.setTimeout(() => {
          setFlippedUids([]);
        }, 850);
      }
    }
  };

  const resetMemoryGame = () => {
    setDeck(createShuffledDeck());
    setFlippedUids([]);
    setMatchedPairs([]);
    setMoves(0);
    setWonRound(false);
  };

  return (
    <div className="space-y-6">
      {/* Sub-navigation + Live Kid Star Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-[#e3cba0] bg-[#fffdf7] p-4 shadow-2xs">
        <div className="flex flex-wrap gap-2">
          {[
            { id: "feelings" as const, label: "Blue Bow Feelings & Breathing", icon: Heart },
            { id: "coloring" as const, label: "Watercolor Coloring Pad", icon: Palette },
            { id: "memory" as const, label: "Siblings & Friends Match", icon: Sparkles },
            {
              id: "stickers" as const,
              label: `Sticker Book (${rewards.unlockedStickerIds.length}/${KID_STICKERS.length})`,
              icon: Award,
            },
          ].map((item) => {
            const Icon = item.icon;
            const active = subTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setSubTab(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-extrabold transition ${
                  active
                    ? "bg-gradient-to-b from-[#49a7e0] to-[#2e85be] text-white shadow-sm"
                    : "bg-[#f6ead3] text-[#5c3d24] hover:bg-[#ecd8b4]"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-[#e5c97b] bg-[#fff4cc] px-4 py-1.5 text-sm font-extrabold text-[#7d4e12]">
          <span>⭐</span>
          <span>{rewards.stars} Stars Earned</span>
        </div>
      </div>

      {/* 1. INTERACTIVE BLUE BOW FEELINGS CHECK-IN & BREATHING BUBBLE */}
      {subTab === "feelings" && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 rounded-3xl border border-[#e3cba0] bg-[#fffdf7] p-6 shadow-xs lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-[#3d2817]">
              How Is Your Blue Bow Feeling Today?
            </h2>
            <p className="text-sm text-[#6c4f37]">
              Tap any feeling to see how Bennie&apos;s sparkly blue bow responds and earn a star!
            </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {BENNIE_EMOTIONS_25.slice(0, 15).map((emotion) => {
                const active = emotion.id === selectedEmotion.id;
                return (
                  <button
                    key={emotion.id}
                    onClick={() => handlePickEmotion(emotion)}
                    className={`rounded-2xl border px-3 py-2.5 text-left text-sm font-extrabold transition ${
                      active
                        ? "border-[#3f9cd8] bg-[#eaf6fd] text-[#1d5a82] ring-2 ring-[#3f9cd8]/30"
                        : "border-[#e7d6b8] bg-[#fff9ec] text-[#4f3825] hover:bg-[#f7e9cb]"
                    }`}
                  >
                    <span
                      className="mr-2 inline-block h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: emotion.accentColor }}
                    />
                    {emotion.emotion}
                  </button>
                );
              })}
            </div>

            {/* Active Feeling Card */}
            <div
              className="rounded-3xl border-2 p-5 transition"
              style={{
                borderColor: selectedEmotion.accentColor,
                backgroundColor: `${selectedEmotion.accentColor}14`,
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#6c4f37]">
                    Bennie&apos;s Magical Blue Bow
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#3d2817]">
                    {selectedEmotion.emotion} — {selectedEmotion.blueBowExpression}
                  </h3>
                </div>
                <button
                  onClick={handleSpeakAffirmation}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#3f9cd8] px-4 py-2 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#2e85be]"
                >
                  <Volume2 className="h-4 w-4" />
                  Hear Bennie&apos;s Kind Words
                </button>
              </div>
              <p className="mt-3 text-base font-bold text-[#3d2817]">
                &ldquo;{selectedEmotion.affirmation}&rdquo;
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                <div className="rounded-2xl bg-white/90 p-3 text-xs text-[#4f3825]">
                  <strong>Calm Idea:</strong> {selectedEmotion.copingStrategy}
                </div>
                <div className="rounded-2xl bg-white/90 p-3 text-xs text-[#4f3825]">
                  <strong>Paws Activity:</strong> {selectedEmotion.pawsPageActivity}
                </div>
              </div>
            </div>
          </div>

          {/* 4-4-4 Calm Breathing Bubble */}
          <div className="flex flex-col items-center justify-between rounded-3xl border border-[#b9d8e8] bg-gradient-to-b from-[#edf7fc] via-[#fffdf7] to-[#fff5d6] p-6 text-center shadow-xs lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#236a99]">
                <Wind className="h-3.5 w-3.5" />
                Whiskerly Woods Calm Corner
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#3d2817]">
                Breathe With Bennie
              </h3>
              <p className="mt-1 text-sm text-[#5c3d24]">
                Follow the glowing blue bow bubble: breathe in for 4, hold for 4, breathe out for 4.
              </p>
            </div>

            <div className="my-6 flex h-52 w-52 items-center justify-center">
              <div
                className={`flex items-center justify-center rounded-full border-4 border-[#3f9cd8] bg-gradient-to-br from-[#7dc7f2] to-[#3f9cd8] text-white shadow-lg transition-all duration-[3500ms] ease-in-out ${
                  !breathingActive
                    ? "h-32 w-32 opacity-90"
                    : breathPhase === "inhale"
                      ? "h-48 w-48 opacity-100"
                      : breathPhase === "hold"
                        ? "h-48 w-48 scale-105 opacity-100"
                        : "h-28 w-28 opacity-85"
                }`}
              >
                <div className="px-3">
                  <div className="text-3xl">🎀</div>
                  <div className="mt-1 font-display text-lg font-bold">
                    {!breathingActive
                      ? "Ready"
                      : breathPhase === "inhale"
                        ? "Breathe In..."
                        : breathPhase === "hold"
                          ? "Hold Gently..."
                          : "Breathe Out..."}
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full space-y-2">
              <button
                onClick={() => setBreathingActive((b) => !b)}
                className={`w-full rounded-full px-5 py-3 text-sm font-extrabold text-white shadow-sm transition ${
                  breathingActive
                    ? "bg-[#c85628] hover:bg-[#b0491e]"
                    : "bg-[#3f9cd8] hover:bg-[#2e85be]"
                }`}
              >
                {breathingActive ? "Pause Calm Breathing" : "Start 4-4-4 Calm Breathing"}
              </button>
              <div className="text-xs font-bold text-[#6c4f37]">
                Calm breaths completed: {breathCycles} {breathCycles > 0 ? "🫧 +2 Stars!" : ""}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. ON-SCREEN WATERCOLOR COLORING PAD (kept mounted so switching activities preserves painting) */}
      <div
        className={
          subTab === "coloring"
            ? "space-y-4 rounded-3xl border border-[#e3cba0] bg-[#fffdf7] p-6 shadow-xs"
            : "hidden"
        }
      >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#3d2817]">
                Bennie&apos;s Watercolor Coloring Pad
              </h2>
              <p className="text-sm text-[#6c4f37]">
                Color Bennie&apos;s sparkly blue bow and rainbow meadow right on screen, then save
                your painting!
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={handleClearCanvas}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#d9c096] bg-white px-4 py-2 text-xs font-extrabold text-[#5c3d24] hover:bg-[#f7ebcf]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Outline
              </button>
              <button
                onClick={handleSaveDrawing}
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-b from-[#e0723e] to-[#c65524] px-4 py-2 text-xs font-extrabold text-white shadow-sm hover:brightness-105"
              >
                <Download className="h-3.5 w-3.5" />
                Save My Painting (+2 ⭐)
              </button>
            </div>
          </div>

          {savedNotice && (
            <div className="rounded-2xl bg-emerald-50 px-4 py-2 text-xs font-extrabold text-emerald-900">
              🎨 Painting saved! You unlocked the Whiskerly Watercolor Artist sticker!
            </div>
          )}

          {/* Palette & Brush Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#fbf2dc] p-3">
            <div className="flex flex-wrap items-center gap-2">
              {WATERCOLOR_SWATCHES.map((swatch) => (
                <button
                  key={swatch.name}
                  title={swatch.name}
                  onClick={() => {
                    setBrushColor(swatch.hex);
                    setIsEraser(false);
                  }}
                  className={`h-8 w-8 rounded-full border-2 transition ${
                    !isEraser && brushColor === swatch.hex
                      ? "scale-110 border-[#3d2817] ring-2 ring-white"
                      : "border-white/90"
                  }`}
                  style={{ backgroundColor: swatch.hex }}
                />
              ))}
              <button
                onClick={() => setIsEraser(true)}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-extrabold ${
                  isEraser
                    ? "bg-[#3d2817] text-white"
                    : "border border-[#d9c096] bg-white text-[#5c3d24]"
                }`}
              >
                <Eraser className="h-3.5 w-3.5" />
                Eraser
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-extrabold text-[#5c3d24]">Brush:</span>
              {[
                { label: "Small", size: 8 },
                { label: "Medium", size: 16 },
                { label: "Big", size: 28 },
              ].map((b) => (
                <button
                  key={b.label}
                  onClick={() => setBrushSize(b.size)}
                  className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                    brushSize === b.size
                      ? "bg-[#3f9cd8] text-white"
                      : "bg-white text-[#5c3d24] hover:bg-[#f2e2c2]"
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border-2 border-[#e2c99e] bg-[#fffdf7] shadow-inner">
            <canvas
              ref={canvasRef}
              width={900}
              height={460}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              className="h-[340px] w-full cursor-crosshair touch-none sm:h-[420px]"
            />
          </div>
        </div>

      {/* 3. WHISKERLY WOODS CHARACTER MEMORY MATCH */}
      {subTab === "memory" && (
        <div className="space-y-4 rounded-3xl border border-[#e3cba0] bg-[#fffdf7] p-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#3d2817]">
                Siblings &amp; Friends Memory Match
              </h2>
              <p className="text-sm text-[#6c4f37]">
                Flip two cards to match Bennie, her 4 cat siblings (Brucie, Bear, Phineas, Casper),
                and Sandy the Dog!
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-[#f6ead3] px-3.5 py-1.5 text-xs font-extrabold text-[#5c3d24]">
                Moves: {moves} · Matched: {matchedPairs.length}/{MEMORY_PAIRS.length}
              </span>
              <button
                onClick={resetMemoryGame}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#3f9cd8] px-4 py-1.5 text-xs font-extrabold text-white hover:bg-[#2e85be]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Play Again
              </button>
            </div>
          </div>

          {wonRound && (
            <div className="rounded-2xl border border-emerald-300 bg-emerald-50 p-4 text-center text-sm font-extrabold text-emerald-900">
              🎉 Hooray! You matched all of Bennie&apos;s siblings and Sandy in {moves} moves and
              earned +3 ⭐ &amp; the Siblings &amp; Friends Match Star sticker!
            </div>
          )}

          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
            {deck.map((card) => {
              const isRevealed =
                flippedUids.includes(card.uid) || matchedPairs.includes(card.pairId);
              const isMatched = matchedPairs.includes(card.pairId);
              return (
                <button
                  key={card.uid}
                  onClick={() => handleCardClick(card)}
                  className={`flex h-32 flex-col items-center justify-center rounded-2xl border-2 p-3 text-center transition ${
                    isMatched
                      ? "border-emerald-400 bg-emerald-50"
                      : isRevealed
                        ? "border-[#3f9cd8] bg-white shadow-sm"
                        : "border-[#e2c99e] bg-gradient-to-br from-[#fff3cf] to-[#f4dfb1] hover:-translate-y-0.5 hover:border-[#3f9cd8]"
                  }`}
                >
                  {isRevealed ? (
                    <>
                      <span className="text-3xl">{card.icon}</span>
                      <span className="mt-1 font-display text-base font-bold text-[#3d2817]">
                        {card.name}
                      </span>
                      <span className="text-[11px] font-bold text-[#6c4f37]">
                        {card.subtitle}
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="text-3xl">🎀</span>
                      <span className="mt-1 text-xs font-extrabold text-[#8c4b23]">
                        Tap to Flip
                      </span>
                    </>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 4. BENNIE'S STICKER & STAR BOOK */}
      {subTab === "stickers" && (
        <div className="space-y-4 rounded-3xl border border-[#e3cba0] bg-[#fffdf7] p-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#3d2817]">
                Bennie&apos;s Sticker &amp; Star Book
              </h2>
              <p className="text-sm text-[#6c4f37]">
                Collect all {KID_STICKERS.length} Whiskerly Woods stickers by checking in with your
                feelings, breathing, coloring, matching, and reading!
              </p>
            </div>
            <div className="rounded-full bg-[#fff4cc] px-4 py-2 text-sm font-extrabold text-[#7d4e12]">
              ⭐ {rewards.stars} Total Stars
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {KID_STICKERS.map((sticker) => {
              const unlocked = rewards.unlockedStickerIds.includes(sticker.id);
              return (
                <div
                  key={sticker.id}
                  className={`rounded-3xl border-2 p-5 transition ${
                    unlocked
                      ? "border-[#f5ce63] bg-gradient-to-br from-[#fff9e3] to-[#ffffff] shadow-xs"
                      : "border-dashed border-[#dfd0b4] bg-[#faf4e8]/70 opacity-80"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-4xl ${unlocked ? "" : "grayscale opacity-50"}`}>
                      {sticker.icon}
                    </span>
                    <span
                      className={`rounded-full px-3 py-0.5 text-[11px] font-extrabold ${
                        unlocked
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-[#eadbc0] text-[#6c4f37]"
                      }`}
                    >
                      {unlocked ? "Unlocked!" : "Locked"}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-[#3d2817]">
                    {sticker.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#5c3d24]">
                    {unlocked ? sticker.description : `How to unlock: ${sticker.howToEarn}`}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
