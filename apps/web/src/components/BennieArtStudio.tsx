import { useState } from "react";
import { Download, Loader2, Palette, Sparkles, Wand2 } from "lucide-react";

export const MAX_ART_PROMPT_LENGTH = 800;

export interface GeneratedArtItem {
  id: string;
  prompt: string;
  dataUrl: string;
  createdAt: string;
}

interface BennieArtStudioProps {
  ownerAccessToken?: string | null;
  gallery: GeneratedArtItem[];
  onAddArt: (item: GeneratedArtItem) => void;
}

const SCENE_PRESETS = [
  {
    label: "Calm Flower Breath",
    prompt:
      "Sitting by a sunlit cottage windowsill with eyes peacefully closed, leaning toward a bright buttercup-yellow flower in a small terracotta pot, soft golden air swirls showing a calm slow breath.",
  },
  {
    label: "Big Feelings Hug",
    prompt:
      "Warm loving mother tuxedo cat in a sage-green apron kneeling in a sunlit rustic cottage kitchen giving a cozy comforting hug to the little black tuxedo kitten.",
  },
  {
    label: "Rainbow Over Whiskerly Woods",
    prompt:
      "Sitting on a grassy hilltop overlooking a lush sage-green valley with a fluffy tabby kitten, a golden dog, and a gentle brown bear watching a glowing pastel watercolor rainbow.",
  },
  {
    label: "Bluebell Bridge Senses",
    prompt:
      "Standing on a charming wooden arched bridge over a sparkling sky-blue woodland stream, admiring glistening bluebell flowers and a tiny blue songbird perched on the rail.",
  },
  {
    label: "Cozy Bedtime Fireflies",
    prompt:
      "Tucked snugly into a cozy cottage bed under a pastel lavender and buttercup-yellow patchwork quilt hugging a small brown teddy bear, golden fireflies glowing outside the window.",
  },
];

export function BennieArtStudio({
  ownerAccessToken,
  gallery,
  onAddArt,
}: BennieArtStudioProps) {
  const [prompt, setPrompt] = useState(SCENE_PRESETS[0].prompt);
  const [steps, setSteps] = useState(6);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    const trimmedPrompt = prompt.trim();
    if (!trimmedPrompt || loading) return;
    if (!ownerAccessToken) {
      setError("Sign in as Bennie Owner at the top of Master Studio first to generate book art.");
      return;
    }
    if (trimmedPrompt.length > MAX_ART_PROMPT_LENGTH) {
      setError(
        `Scene description must be ${MAX_ART_PROMPT_LENGTH} characters or fewer (currently ${trimmedPrompt.length}).`
      );
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const resp = await fetch("/.netlify/functions/generate-book-art", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${ownerAccessToken}`,
        },
        body: JSON.stringify({ prompt: trimmedPrompt, steps }),
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok || !data?.ok || !data?.image) {
        setError(data?.error || "Could not generate illustration right now.");
        return;
      }
      const mimeType = typeof data.mimeType === "string" ? data.mimeType : "image/jpeg";
      const item: GeneratedArtItem = {
        id: `art-${Date.now()}`,
        prompt: trimmedPrompt,
        dataUrl: `data:${mimeType};base64,${data.image}`,
        createdAt: new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }),
      };
      onAddArt(item);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error contacting Bennie Art Studio.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-[#ecd7b2] bg-gradient-to-br from-[#fffdf7] via-[#fff7e4] to-[#edf7ff] p-6 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e3f2ff] px-3 py-1 text-xs font-extrabold text-[#1959b8]">
              <Palette className="h-3.5 w-3.5" />
              Private Cloudflare Workers AI · FLUX.2 Klein 9B (Reference-Locked)
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#2d1e12]">
              Bennie Art Generator Studio
            </h2>
            <p className="mt-1 text-sm text-[#5c4330]">
              Generate brand-new 1024×1024 storybook illustrations locked directly to your Sora
              Bennie reference — solid velvety black kitten, bright golden-yellow eyes, teal collar
              with gold star charm, sparkly turquoise-blue bow, and warm grainy watercolor-gouache
              glow.
            </p>
          </div>
          {!ownerAccessToken && (
            <span className="rounded-full bg-[#fff1d6] px-3.5 py-1.5 text-xs font-extrabold text-[#8a4d11]">
              Sign in as Owner above to generate
            </span>
          )}
        </div>

        {/* Quick Scene Presets */}
        <div className="mt-5">
          <div className="text-xs font-extrabold tracking-wide text-[#6b4f39] uppercase">
            Quick Feelings &amp; Whiskerly Woods Presets
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {SCENE_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => setPrompt(preset.prompt)}
                className="rounded-full border border-[#e6d1ab] bg-white px-3.5 py-1.5 text-xs font-extrabold text-[#4a321f] transition hover:border-[#2f96eb] hover:bg-[#edf7ff] hover:text-[#1959b8]"
              >
                <Sparkles className="mr-1 inline h-3 w-3 text-[#f26a2e]" />
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Prompt Input & Controls */}
        <div className="mt-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="bennie-art-prompt"
              className="block text-xs font-extrabold tracking-wide text-[#6b4f39] uppercase"
            >
              Describe the Storybook Page Scene
            </label>
            <span className="text-[11px] font-bold text-[#7c6148]">
              {prompt.length} / {MAX_ART_PROMPT_LENGTH}
            </span>
          </div>
          <textarea
            id="bennie-art-prompt"
            rows={3}
            maxLength={MAX_ART_PROMPT_LENGTH}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe where Bennie is, how she feels, and who is with her..."
            className="w-full rounded-2xl border border-[#e2caa0] bg-white px-4 py-3 text-sm font-medium text-[#2d1e12] focus:border-[#2f96eb] focus:outline-none"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="inline-flex items-center gap-2 text-xs font-extrabold text-[#5c4330]">
              Detail Steps:
              <select
                value={steps}
                onChange={(e) => setSteps(Number(e.target.value))}
                className="rounded-xl border border-[#e2caa0] bg-white px-2.5 py-1.5 text-xs font-extrabold text-[#2d1e12]"
              >
                <option value={4}>4 (Fast)</option>
                <option value={6}>6 (Balanced — Recommended)</option>
                <option value={8}>8 (Highest Detail)</option>
              </select>
            </label>

            <button
              type="button"
              onClick={handleGenerate}
              disabled={loading || !prompt.trim()}
              className="inline-flex items-center gap-2 rounded-full bg-[#2f96eb] px-6 py-2.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#1e7fd1] disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Painting Watercolor Page...
                </>
              ) : (
                <>
                  <Wand2 className="h-4 w-4" />
                  Generate Bennie Art
                </>
              )}
            </button>
          </div>
        </div>

        {error && (
          <div className="mt-4 rounded-2xl border border-[#f5c2a8] bg-[#fff4ee] px-4 py-3 text-xs font-bold text-[#9c3d12]">
            {error}
          </div>
        )}
      </div>

      {/* Generated Gallery (only shown while owner is signed in) */}
      {ownerAccessToken && gallery.length > 0 && (
        <div className="space-y-4">
          <h3 className="font-display text-lg font-extrabold text-[#2d1e12]">
            Generated Illustrations ({gallery.length})
          </h3>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((item) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-3xl border border-[#ecd7b2] bg-white shadow-xs"
              >
                <img
                  src={item.dataUrl}
                  alt={item.prompt}
                  className="aspect-square w-full object-cover"
                />
                <div className="p-4">
                  <p className="line-clamp-2 text-xs text-[#5c4330]">{item.prompt}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-[11px] font-bold text-[#8a7055]">{item.createdAt}</span>
                    <a
                      href={item.dataUrl}
                      download={`${item.id}.jpg`}
                      className="inline-flex items-center gap-1 rounded-full bg-[#2f96eb] px-3.5 py-1.5 text-xs font-extrabold text-white hover:bg-[#1e7fd1]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download JPEG
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
