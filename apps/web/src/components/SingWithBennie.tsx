import { useEffect, useRef, useState } from "react";
import { LOCATION_BY_ID, SING_WITH_BENNIE_SONGS, type SingAlongSong } from "@bennie/canon";
import { Music, Play, Square, Volume2 } from "lucide-react";
import { playNote, stopAllAudio } from "../utils/audio";
import { speakText, stopSpeaking } from "../utils/speech";

const RHYTHM_PADS = [
  { label: "Silver Bell", emoji: "🔔", freq: 523.25, color: "bg-blue-100 text-blue-900 border-blue-300" },
  { label: "Wood Drum", emoji: "🥁", freq: 196.0, color: "bg-amber-100 text-amber-900 border-amber-300" },
  { label: "Acorn Shaker", emoji: "🌰", freq: 392.0, color: "bg-emerald-100 text-emerald-900 border-emerald-300" },
  { label: "Star Chime", emoji: "✨", freq: 659.25, color: "bg-purple-100 text-purple-900 border-purple-300" },
];

export function SingWithBennie() {
  const [selectedSongId, setSelectedSongId] = useState(SING_WITH_BENNIE_SONGS[0].id);
  const [activeNoteIdx, setActiveNoteIdx] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const timersRef = useRef<number[]>([]);

  const musicHouse = LOCATION_BY_ID["LOC-016"];
  const song: SingAlongSong =
    SING_WITH_BENNIE_SONGS.find((s) => s.id === selectedSongId) ?? SING_WITH_BENNIE_SONGS[0];

  const stopSong = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
    stopAllAudio();
    stopSpeaking();
    setIsPlaying(false);
    setActiveNoteIdx(null);
  };

  useEffect(() => {
    return () => stopSong();
  }, []);

  const handlePlayMelody = () => {
    stopSong();
    setIsPlaying(true);

    let elapsed = 0;
    song.melodyNotes.forEach((note, idx) => {
      playNote(note.freq, note.duration, elapsed);
      const timer = window.setTimeout(() => {
        setActiveNoteIdx(idx);
      }, elapsed * 1000);
      timersRef.current.push(timer);
      elapsed += note.duration + 0.06;
    });

    const endTimer = window.setTimeout(() => {
      setIsPlaying(false);
      setActiveNoteIdx(null);
    }, elapsed * 1000 + 150);
    timersRef.current.push(endTimer);
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="rounded-3xl border border-purple-200 bg-gradient-to-r from-purple-50 via-[#fffdf8] to-blue-50 p-6 shadow-sm">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3 py-1 text-xs font-bold text-purple-800">
          <Music className="h-3.5 w-3.5" />
          {musicHouse.id} {musicHouse.name} · Hosted by Maestro Melody
        </div>
        <h1 className="mt-2 font-display text-2xl font-bold text-[#2b241d] sm:text-3xl">
          Sing With Bennie
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-[#5c5042]">
          Music helps young readers hear syllables, rhymes, and rhythm. Play Maestro Melody&apos;s
          tunes, follow the glowing lyrics, and tap the instrument pads on every beat!
        </p>
      </div>

      {/* Song Picker */}
      <div className="grid gap-3 sm:grid-cols-3">
        {SING_WITH_BENNIE_SONGS.map((s) => {
          const active = s.id === song.id;
          return (
            <button
              key={s.id}
              onClick={() => {
                stopSong();
                setSelectedSongId(s.id);
              }}
              className={`rounded-3xl border p-4 text-left transition ${
                active
                  ? "border-purple-500 bg-white ring-2 ring-purple-200 shadow-xs"
                  : "border-[#e8dcc8] bg-[#fffdf8] hover:border-purple-300"
              }`}
            >
              <div className="text-xs font-bold text-purple-700">
                🎵 {s.tempoBpm} BPM · {s.phonicsTheme}
              </div>
              <div className="mt-1 font-display text-lg font-bold text-[#2b241d]">
                {s.title}
              </div>
              <p className="mt-1 text-xs text-[#6b5d4d]">{s.description}</p>
            </button>
          );
        })}
      </div>

      {/* Main Stage */}
      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="rounded-3xl border border-[#e8dcc8] bg-[#fffdf8] p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#2b241d]">
                {song.title}
              </h2>
              <div className="text-xs font-bold text-purple-700">
                Phonics Focus: {song.phonicsTheme}
              </div>
            </div>

            <div className="flex items-center gap-2">
              {isPlaying ? (
                <button
                  onClick={stopSong}
                  className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-rose-700"
                >
                  <Square className="h-3.5 w-3.5 fill-current" />
                  Stop Melody
                </button>
              ) : (
                <button
                  onClick={handlePlayMelody}
                  className="inline-flex items-center gap-1.5 rounded-full bg-purple-600 px-5 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-purple-700"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Play Sing-Along Melody
                </button>
              )}
              <button
                onClick={() => speakText(song.fullLyrics.join(" "), { rate: 0.85 })}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#d9cab3] bg-white px-4 py-2.5 text-sm font-bold text-[#4f4337] hover:bg-[#f3eadb]"
              >
                <Volume2 className="h-4 w-4" />
                Speak Lyrics
              </button>
            </div>
          </div>

          {/* Synchronized Melody Lyric Chunks */}
          <div className="mt-6 rounded-2xl bg-purple-50/70 p-5">
            <div className="text-xs font-extrabold uppercase tracking-wide text-purple-800">
              Follow the Glowing Notes
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {song.melodyNotes.map((n, idx) => (
                <button
                  key={`${n.lyricChunk}-${idx}`}
                  onClick={() => playNote(n.freq, n.duration)}
                  className={`rounded-xl px-3.5 py-2 font-display text-lg font-bold transition ${
                    activeNoteIdx === idx
                      ? "scale-105 bg-purple-600 text-white shadow-sm"
                      : "bg-white text-[#2b241d] hover:bg-purple-100"
                  }`}
                >
                  {n.lyricChunk}
                </button>
              ))}
            </div>
          </div>

          {/* Full Sing-Along Verse */}
          <div className="mt-6 space-y-1.5 rounded-2xl border border-[#efe4d2] bg-[#fdfaf3] p-5">
            {song.fullLyrics.map((line, i) => (
              <p key={i} className="font-display text-lg font-medium text-[#2b241d]">
                {line}
              </p>
            ))}
          </div>

          <div className="mt-4 rounded-2xl bg-amber-50 p-3.5 text-xs font-semibold text-amber-950">
            <strong>Maestro Melody&apos;s Tip:</strong> {song.activityTip}
          </div>
        </div>

        {/* Instrument Room Rhythm Pads */}
        <div className="rounded-3xl border border-[#e8dcc8] bg-[#fffdf8] p-5 shadow-sm">
          <div className="text-xs font-extrabold uppercase tracking-wide text-[#7c6b58]">
            Instrument Room · Tap the Beat
          </div>
          <p className="mt-1 text-xs text-[#6b5d4d]">
            Tap an instrument for each syllable while you read or sing!
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {RHYTHM_PADS.map((pad) => (
              <button
                key={pad.label}
                onClick={() => playNote(pad.freq, 0.28)}
                className={`flex flex-col items-center justify-center rounded-2xl border-2 p-5 font-display font-bold transition active:scale-95 ${pad.color}`}
              >
                <span className="text-3xl">{pad.emoji}</span>
                <span className="mt-2 text-sm">{pad.label}</span>
              </button>
            ))}
          </div>

          <div className="mt-5 rounded-2xl bg-[#f7f1e5] p-3.5 text-xs text-[#4f4337]">
            <div className="font-extrabold text-[#2b241d]">Music House Permanent Areas</div>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {musicHouse.permanentAreas.map((a) => (
                <span key={a} className="rounded-full bg-white px-2 py-0.5 font-semibold">
                  {a}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
