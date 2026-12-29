import { useEffect, useState } from "react";

export interface KidSticker {
  id: string;
  name: string;
  icon: string;
  description: string;
  howToEarn: string;
}

export const KID_STICKERS: KidSticker[] = [
  {
    id: "blue-bow-check-in",
    name: "Blue Bow Feelings Friend",
    icon: "🎀",
    description: "Checked in with Bennie's Magical Blue Bow.",
    howToEarn: "Pick a feeling in Blue Bow Check-In",
  },
  {
    id: "calm-breather",
    name: "Calm Meadow Breather",
    icon: "🫧",
    description: "Practiced gentle 4-4-4 belly breathing with Bennie.",
    howToEarn: "Complete one Calm Breathing cycle",
  },
  {
    id: "watercolor-artist",
    name: "Whiskerly Watercolor Artist",
    icon: "🎨",
    description: "Painted a picture on Bennie's Watercolor Coloring Pad.",
    howToEarn: "Paint & save on the Coloring Pad",
  },
  {
    id: "memory-champion",
    name: "Siblings & Friends Match Star",
    icon: "🐾",
    description: "Matched Bennie, her 4 siblings, and Sandy in Memory Match!",
    howToEarn: "Win a round of Character Memory Match",
  },
  {
    id: "lost-toy-reader",
    name: "Sparkle Bear Reader",
    icon: "📖",
    description: "Read along with Bennie and the Lost Toy!",
    howToEarn: "Read Bennie and the Lost Toy in Read-Along",
  },
  {
    id: "story-explorer",
    name: "Whiskerly Story Explorer",
    icon: "🌟",
    description: "Finished a Story Trail Quiz!",
    howToEarn: "Answer a Read-Along quiz question",
  },
];

export interface KidRewardsState {
  stars: number;
  unlockedStickerIds: string[];
}

const STORAGE_KEY = "bennie-kid-rewards-v1";
const UPDATE_EVENT = "bennie-kid-rewards-updated";

export function readKidRewards(): KidRewardsState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { stars: 0, unlockedStickerIds: [] };
    const parsed = JSON.parse(raw) as Partial<KidRewardsState>;
    return {
      stars: typeof parsed.stars === "number" ? parsed.stars : 0,
      unlockedStickerIds: Array.isArray(parsed.unlockedStickerIds)
        ? parsed.unlockedStickerIds.filter((s): s is string => typeof s === "string")
        : [],
    };
  } catch {
    return { stars: 0, unlockedStickerIds: [] };
  }
}

export function awardKidStar(stickerId?: string, starDelta = 1): KidRewardsState {
  const current = readKidRewards();
  const nextStickers =
    stickerId && !current.unlockedStickerIds.includes(stickerId)
      ? [...current.unlockedStickerIds, stickerId]
      : current.unlockedStickerIds;
  const next: KidRewardsState = {
    stars: current.stars + starDelta,
    unlockedStickerIds: nextStickers,
  };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage errors
  }
  window.dispatchEvent(new CustomEvent(UPDATE_EVENT, { detail: next }));
  return next;
}

export function useKidRewards() {
  const [rewards, setRewards] = useState<KidRewardsState>(() => readKidRewards());

  useEffect(() => {
    const handleCustom = (e: Event) => {
      const detail = (e as CustomEvent<KidRewardsState>).detail;
      if (detail) setRewards(detail);
      else setRewards(readKidRewards());
    };
    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setRewards(readKidRewards());
    };
    window.addEventListener(UPDATE_EVENT, handleCustom);
    window.addEventListener("storage", handleStorage);
    return () => {
      window.removeEventListener(UPDATE_EVENT, handleCustom);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  return rewards;
}
