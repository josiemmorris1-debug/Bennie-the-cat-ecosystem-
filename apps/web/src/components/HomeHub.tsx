import { ALL_LOCATIONS, BOOK_REGISTRY_250, CHARACTERS, STORIES } from "@bennie/canon";
import {
  ArrowRight,
  BookOpen,
  Compass,
  Crown,
  Library,
  Music,
  Printer,
  Sparkles,
} from "lucide-react";
import type { AppTab } from "./Navbar";

interface HomeHubProps {
  onNavigate: (tab: AppTab, storyId?: string) => void;
}

export function HomeHub({ onNavigate }: HomeHubProps) {
  const pillars = [
    {
      tab: "atlas" as const,
      title: "Whiskerly Woods World Atlas",
      description:
        "Explore all 52 fixed locations (LOC-001–LOC-052) and highlight any book's Story Geography Record without moving the world.",
      icon: Compass,
      accent: "bg-emerald-100 text-emerald-800",
      cta: "Open Atlas",
    },
    {
      tab: "stories" as const,
      title: "Read-Along Storybooks",
      description:
        "Read aloud with Bennie, tap highlighted sight words for phonics breakdowns, and finish with a Story Trail Quiz.",
      icon: BookOpen,
      accent: "bg-blue-100 text-blue-800",
      cta: "Start Reading",
    },
    {
      tab: "phonics" as const,
      title: "Phonics & Word Builder",
      description:
        "Snap phonics sound tiles together to spell Whiskerly Woods words and practice the interactive Sight-Word Sound Wall.",
      icon: Sparkles,
      accent: "bg-amber-100 text-amber-800",
      cta: "Play Phonics",
    },
    {
      tab: "sing" as const,
      title: "Sing With Bennie (Music House)",
      description:
        "Visit LOC-016 Music House with Maestro Melody for glowing sing-along melodies and syllable rhythm pads.",
      icon: Music,
      accent: "bg-purple-100 text-purple-800",
      cta: "Visit Music House",
    },
    {
      tab: "bible" as const,
      title: "Master World Bible & Canon",
      description:
        "Browse the structured canon registry covering Core landmarks, Expansion II, Characters, Trails, and the Core Residential Rule.",
      icon: Library,
      accent: "bg-indigo-100 text-indigo-800",
      cta: "Browse Canon",
    },
    {
      tab: "studio" as const,
      title: "Bennie Master Studio",
      description:
        "Manage the 250-Book Publishing Empire (10 Volumes), 24-page book format, 7 AI agents, and GREEN / YELLOW / RED owner approvals.",
      icon: Crown,
      accent: "bg-sky-100 text-sky-800",
      cta: "Open Master Studio",
    },
    {
      tab: "printables" as const,
      title: "Printables Studio",
      description:
        "Print back-of-book Story Geography maps, cut-out sight-word flashcards, and Young Reader Passports.",
      icon: Printer,
      accent: "bg-rose-100 text-rose-800",
      cta: "Open Printables",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Storybook Hero */}
      <section className="relative overflow-hidden rounded-[2rem] border border-[#e6d7be] bg-gradient-to-br from-[#eff6ff] via-[#fffdf8] to-[#ecfdf5] p-8 shadow-sm sm:p-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-3.5 py-1 text-xs font-extrabold tracking-wide text-white shadow-2xs">
            🎀 BENNIE THE CAT ECOSYSTEM
          </div>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#2b241d] sm:text-5xl">
            Welcome to Whiskerly Woods.{" "}
            <span className="text-blue-600">Learning to read is fun!</span>
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#574a3c] sm:text-lg">
            One consistent storybook world powering Books, the Interactive World Atlas,
            Read-Along Stories, Phonics Games, Sing With Bennie, and Printables.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => onNavigate("atlas", STORIES[0].id)}
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700"
            >
              <Compass className="h-4 w-4" />
              Explore Read-Along 1 on the Atlas
            </button>
            <button
              onClick={() => onNavigate("stories", STORIES[0].id)}
              className="inline-flex items-center gap-2 rounded-full border border-[#d9cab3] bg-white px-6 py-3 text-sm font-bold text-[#2b241d] shadow-2xs transition hover:bg-[#f3eadb]"
            >
              <BookOpen className="h-4 w-4" />
              Read Bennie&apos;s Day at the Library
            </button>
          </div>
        </div>

        {/* Ecosystem Canon Stats */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: "Fixed Locations", value: `${ALL_LOCATIONS.length}`, sub: "LOC-001 to LOC-052" },
            { label: "Canon Characters", value: `${CHARACTERS.length}`, sub: "Family, Guides & Friends" },
            { label: "250-Book Empire", value: `${BOOK_REGISTRY_250.length}`, sub: "10 Volumes · 10 Approved" },
            { label: "Read-Along Books", value: `${STORIES.length}`, sub: "Interactive Story Geography" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#e8dcc8] bg-white/90 p-4"
            >
              <div className="font-display text-2xl font-bold text-[#2b241d]">
                {stat.value}
              </div>
              <div className="text-xs font-extrabold text-blue-700">{stat.label}</div>
              <div className="text-[11px] text-[#7c6b58]">{stat.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 6 Ecosystem Pillars */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {pillars.map((p) => {
          const Icon = p.icon;
          return (
            <button
              key={p.tab}
              onClick={() => onNavigate(p.tab)}
              className="group flex flex-col justify-between rounded-3xl border border-[#e8dcc8] bg-[#fffdf8] p-6 text-left shadow-2xs transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
            >
              <div>
                <div className={`inline-flex rounded-2xl p-3 ${p.accent}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 font-display text-xl font-bold text-[#2b241d]">
                  {p.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#6b5d4d]">
                  {p.description}
                </p>
              </div>
              <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-extrabold text-blue-700 group-hover:gap-2.5 transition-all">
                <span>{p.cta}</span>
                <ArrowRight className="h-4 w-4" />
              </div>
            </button>
          );
        })}
      </section>
    </div>
  );
}
