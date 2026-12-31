/**
 * Gentle Web Speech API helper for read-along stories & sight words.
 * Gracefully no-ops in environments without speechSynthesis.
 */

let cachedVoice: SpeechSynthesisVoice | null | undefined;

const PREFERRED_VOICE_PATTERNS: RegExp[] = [
  /natural/i,
  /enhanced/i,
  /premium/i,
  /neural/i,
  /samantha/i,
  /karen/i,
  /moira/i,
  /tessa/i,
  /fiona/i,
  /victoria/i,
  /google us english/i,
  /google uk english female/i,
];

function pickVoice(): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;

  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return cachedVoice ?? null;

  const english = voices.filter((v) => v.lang?.toLowerCase().startsWith("en"));
  const pool = english.length ? english : voices;

  for (const pattern of PREFERRED_VOICE_PATTERNS) {
    const match = pool.find((v) => pattern.test(v.name));
    if (match) {
      cachedVoice = match;
      return match;
    }
  }

  // No named "nice" voice available — prefer a real local system voice
  // (often warmer) over a generic network/default fallback.
  const fallback =
    pool.find((v) => v.localService && v.default) ??
    pool.find((v) => v.localService) ??
    pool.find((v) => v.default) ??
    pool[0];
  cachedVoice = fallback ?? null;
  return cachedVoice;
}

if (typeof window !== "undefined" && "speechSynthesis" in window) {
  // Voices often load asynchronously after the page first renders; refresh
  // our pick once the browser actually has a voice list.
  window.speechSynthesis.addEventListener?.("voiceschanged", () => {
    cachedVoice = undefined;
    pickVoice();
  });
}

export function speakText(
  text: string,
  options?: { rate?: number; pitch?: number; onEnd?: () => void }
): boolean {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    options?.onEnd?.();
    return false;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = options?.rate ?? 0.9;
    utterance.pitch = options?.pitch ?? 1.1;
    const voice = pickVoice();
    if (voice) utterance.voice = voice;
    if (options?.onEnd) {
      utterance.onend = options.onEnd;
      utterance.onerror = options.onEnd;
    }
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    options?.onEnd?.();
    return false;
  }
}

export function stopSpeaking(): void {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}
