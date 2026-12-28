/**
 * Gentle Web Audio API chime & melody helper for Sing With Bennie and Phonics Games.
 */
let audioCtx: AudioContext | null = null;
const activeNodes = new Set<{ osc: OscillatorNode; gain: GainNode }>();

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playNote(freq: number, durationSec = 0.35, startOffsetSec = 0): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + startOffsetSec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "triangle";
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.18, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);

  const entry = { osc, gain };
  activeNodes.add(entry);
  osc.onended = () => {
    activeNodes.delete(entry);
    osc.disconnect();
    gain.disconnect();
  };

  osc.start(now);
  osc.stop(now + durationSec + 0.02);
}

export function stopAllAudio(): void {
  for (const entry of activeNodes) {
    try {
      entry.osc.onended = null;
      entry.osc.stop();
      entry.osc.disconnect();
      entry.gain.disconnect();
    } catch {
      // Oscillator may already have stopped
    }
  }
  activeNodes.clear();
}

export function playSuccessChime(): void {
  playNote(523.25, 0.16, 0);
  playNote(659.25, 0.16, 0.12);
  playNote(783.99, 0.32, 0.24);
}

export function playGentleTryAgain(): void {
  playNote(293.66, 0.18, 0);
  playNote(261.63, 0.24, 0.15);
}
