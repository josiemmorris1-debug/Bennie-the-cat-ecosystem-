import {
  ALL_LOCATIONS,
  BENNIE_EMOTIONS_25,
  BOOK_REGISTRY_250,
  CHARACTERS,
  STORIES,
} from "@bennie/canon";
import {
  ArrowRight,
  BookOpen,
  Compass,
  Crown,
  Heart,
  Library,
  Music,
  Printer,
  Sparkles,
} from "lucide-react";
import type { AppTab } from "./Navbar";
import type { PrintableKind } from "./PrintablesStudio";

interface HomeHubProps {
  onNavigate: (tab: AppTab, storyId?: string, printableKind?: PrintableKind) => void;
}

export function HomeHub({ onNavigate }: HomeHubProps) {
  const pillars = [
    {
      tab: "play" as const,
      title: "Kids Interactive Playground",
      description:
        "Blue Bow Feelings Check-In, animated Calm Breathing Bubble, Watercolor Coloring Pad, Siblings Memory Match, and Sticker Book.",
      icon: Heart,
      art: "/art/bennie-rainbow-mural.jpg",
      artAlt: "Bennie painting a cheerful watercolor rainbow",
      pillClass: "bg-[#eaf6fd] text-[#1e608a] border-[#b5daf0]",
      cta: "Open Playground",
    },
    {
      tab: "atlas" as const,
      title: "Whiskerly Woods World Atlas",
      description:
        "Explore all 52 fixed locations (LOC-001–LOC-052) and trace every story's route across the permanent Whiskerly Woods map.",
      icon: Compass,
      art: "/art/bennie-clouds-banner.jpg",
      artAlt: "Bennie the Cat floating on watercolor clouds with woodland birds",
      pillClass: "bg-[#e3f1ea] text-[#335e4a] border-[#b7d6c6]",
      cta: "Open World Atlas",
    },
    {
      tab: "stories" as const,
      title: "Read-Along Storybooks",
      description:
        "Read aloud with Bennie, tap glowing sight words for phonics help, and finish each adventure with a Story Trail Quiz.",
      icon: BookOpen,
      art: "/art/bennie-surprise-party.jpg",
      artAlt: "Bennie and the Surprise Party watercolor illustration with woodland friends",
      pillClass: "bg-[#fdebe0] text-[#9b441d] border-[#ecc3a8]",
      cta: "Start Reading",
    },
    {
      tab: "phonics" as const,
      title: "Phonics & Word Builder",
      description:
        "Snap phonics sound tiles together to spell Whiskerly Woods words and practice the interactive Sight-Word Sound Wall.",
      icon: Sparkles,
      art: "/art/bennie-garden-friends.jpg",
      artAlt: "Bennie and friends searching the sunny garden for Sparkle Bear",
      pillClass: "bg-[#fdf3cf] text-[#805514] border-[#ead38b]",
      cta: "Play Phonics",
    },
    {
      tab: "sing" as const,
      title: "Sing With Bennie (Music House)",
      description:
        "Visit LOC-016 Music House with Maestro Melody for glowing sing-along songs, rhythm pads, and joyful campfire celebrations.",
      icon: Music,
      art: "/art/bennie-campfire-party.jpg",
      artAlt: "Bennie the Cat at a whimsical lantern-lit campfire party with star cupcakes, puppets, bear, and friends",
      pillClass: "bg-[#e4f3fc] text-[#1e608a] border-[#b5daf0]",
      cta: "Visit Music House",
    },
    {
      tab: "bible" as const,
      title: "World Bible & Emotional Learning",
      description:
        "Explore Bennie's protected identity, the Magical Blue Bow, all 25 emotional experiences, 37 characters, and 52 locations.",
      icon: Library,
      art: "/art/bennie-morning-joy.jpg",
      artAlt: "Bennie waking up with a sparkle and grin in her cozy bedroom",
      pillClass: "bg-[#f3e9f9] text-[#5e387a] border-[#d8c1e8]",
      cta: "Open World Bible",
    },
    {
      tab: "shop" as const,
      title: "Bennie Bookshop & About Josie",
      description:
        "Browse Volume 1 (Books 001–010), read Book 001 right here, preview Personalized Bennie Books, and meet author Josie M. Morris.",
      icon: Crown,
      art: "/art/bennie-lost-toy-cover.jpg",
      artAlt: "Bennie and the Lost Toy official watercolor book cover by Josie M. Morris",
      pillClass: "bg-[#e8f0ec] text-[#2f5b4e] border-[#b7cfc5]",
      cta: "Visit Bookshop",
    },
    {
      tab: "printables" as const,
      title: "Printables & Coloring Studio",
      description:
        "Print back-of-book Story Geography maps, cut-out sight-word flashcards, and Young Reader Passports for home or classroom.",
      icon: Printer,
      art: "/art/bennie-rainbow-crayons.jpg",
      artAlt: "This Book Belongs To watercolor page with Bennie, Sparkle Bear, and crayons",
      pillClass: "bg-[#fce8e4] text-[#94382c] border-[#ecc0b7]",
      cta: "Open Printables",
    },
  ];

  return (
    <div className="space-y-9">
      {/* Hand-Painted Watercolor Storybook Hero */}
      <section className="storybook-card relative overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-[#fff5d6] via-[#fffaf0] to-[#eaf4ec] p-6 sm:p-9 lg:p-10">
        <div className="watercolor-rainbow-bar absolute inset-x-0 top-0 h-2" />

        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Left Storybook Copy */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d9ba85] bg-[#fff9ec] px-3.5 py-1 text-xs font-extrabold tracking-wide text-[#8c4b23] shadow-2xs">
              <Sparkles className="h-3.5 w-3.5 text-[#3f9cd8]" />
              BENNIE THE CAT · BY JOSIE M. MORRIS
            </div>

            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.12] tracking-tight text-[#3d2817] sm:text-5xl">
              Hello, friend! Welcome to{" "}
              <span className="text-[#c85628]">Whiskerly Woods.</span>
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[#5c3d24] sm:text-lg">
              A warm watercolor storybook world where learning to read is fun and{" "}
              <span className="font-bold text-[#3d2817]">
                being calm and kind helps feelings grow.
              </span>{" "}
              Explore the interactive World Atlas, Read-Along stories, Phonics games, Sing With
              Bennie, and the 250-Book Publishing Studio.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={() => onNavigate("stories", "book-001-lost-toy")}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#e0723e] to-[#c65524] px-6 py-3 text-sm font-extrabold text-white shadow-md transition hover:brightness-105"
              >
                <BookOpen className="h-4 w-4" />
                Read Book 001 With Bennie
              </button>
              <button
                onClick={() => onNavigate("play")}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#49a7e0] to-[#2e85be] px-5 py-3 text-sm font-extrabold text-white shadow-md transition hover:brightness-105"
              >
                <Heart className="h-4 w-4" />
                Play &amp; Feelings
              </button>
              <button
                onClick={() => onNavigate("atlas", STORIES[0].id)}
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#3f9cd8] bg-[#fffdf7] px-5 py-3 text-sm font-extrabold text-[#236a99] shadow-2xs transition hover:bg-[#eaf6fd]"
              >
                <Compass className="h-4 w-4" />
                Explore World Atlas
              </button>
            </div>

            {/* Storybook Quote Strip */}
            <div className="mt-6 flex items-center gap-3 rounded-2xl border border-[#e5cfa4] bg-[#fff8e6]/90 px-4 py-3 text-sm text-[#5c3d24]">
              <Heart className="h-5 w-5 shrink-0 text-[#d86838]" />
              <p className="italic">
                &ldquo;With my bow on tight and my heart intact — in each new tale, come along with
                me, we&apos;ll learn how feelings shape what we see.&rdquo;
              </p>
            </div>
          </div>

          {/* Right Watercolor Picture-Book Plate */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="art-plate overflow-hidden rounded-[1.75rem] bg-[#fff9ec]">
                <img
                  src="/art/bennie-meadow-rainbow.jpg"
                  alt="Bennie the Cat in a sunlit daisy and bluebell meadow beneath a watercolor rainbow"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              {/* Floating Book 001 Cover Keepsake Badge */}
              <button
                onClick={() => onNavigate("studio")}
                className="art-plate group absolute -bottom-4 -left-2 hidden w-44 overflow-hidden rounded-2xl bg-[#fff9ec] text-left transition hover:-translate-y-1 sm:block"
              >
                <img
                  src="/art/bennie-lost-toy-cover.jpg"
                  alt="Bennie and the Lost Toy cover"
                  className="h-24 w-full object-cover"
                />
                <div className="bg-[#fff9ec] px-2.5 py-1.5">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#2f6f5e]">
                    Book 001 · Approved
                  </div>
                  <div className="font-display text-xs font-bold text-[#3d2817] group-hover:text-[#c85628]">
                    Bennie &amp; the Lost Toy →
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Ecosystem Canon Stats */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            {
              label: "Fixed Locations",
              value: `${ALL_LOCATIONS.length}`,
              sub: "LOC-001 to LOC-052",
              accent: "text-[#3f7a53]",
            },
            {
              label: "Canon Characters",
              value: `${CHARACTERS.length}`,
              sub: "Family, Guides & Friends",
              accent: "text-[#c85628]",
            },
            {
              label: "250-Book Empire",
              value: `${BOOK_REGISTRY_250.length}`,
              sub: "10 Volumes · 10 Approved",
              accent: "text-[#2574a9]",
            },
            {
              label: "Emotional Learning",
              value: `${BENNIE_EMOTIONS_25.length}`,
              sub: "Blue Bow Feelings & Paws Pages",
              accent: "text-[#8e5324]",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#e3cba0] bg-[#fffdf7]/95 p-4 shadow-2xs"
            >
              <div className="font-display text-2xl font-bold text-[#3d2817]">{stat.value}</div>
              <div className={`text-xs font-extrabold ${stat.accent}`}>{stat.label}</div>
              <div className="text-[11px] text-[#7c5f43]">{stat.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Storybook Spread — Book 001 Gallery */}
      <section className="storybook-card overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#e7f1ec] via-[#fffaf0] to-[#fff2cc] p-6 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#a9c7ba] bg-[#f1f8f4] px-3 py-0.5 text-xs font-extrabold text-[#2f5b4e]">
              ✨ FEATURED STORYBOOK ARTWORK
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#3d2817] sm:text-3xl">
              Bennie and the Lost Toy — Inside the Storybook
            </h2>
            <p className="mt-1 text-sm text-[#6c4f37]">
              Soft whimsical watercolor pages crafted for early readers, emotional growth, and cozy
              family storytime.
            </p>
          </div>
          <button
            onClick={() => onNavigate("printables", undefined, "bookplate")}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#d6b681] bg-[#fff9ec] px-4 py-2 text-xs font-extrabold text-[#5c3d24] transition hover:bg-[#f7e7c2]"
          >
            <Printer className="h-3.5 w-3.5 text-[#c85628]" />
            Open Printables &amp; Bookplates
          </button>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              src: "/art/bennie-lost-toy-cover.jpg",
              title: "Book 001 Cover",
              caption: "When what's lost leads to what matters — Author: Josie M. Morris",
              tab: "studio" as const,
            },
            {
              src: "/art/bennie-hello-friend.jpg",
              title: "Hello, Friend! I'm Bennie",
              caption: "With my bow on tight and my heart intact — learn how feelings grow.",
              tab: "bible" as const,
            },
            {
              src: "/art/bennie-bedroom-search.jpg",
              title: "Searching High & Low",
              caption: "Bennie peeks under pillows and sheets searching for Sparkle Bear (Book 001).",
              tab: "studio" as const,
            },
            {
              src: "/art/bennie-big-feelings.jpg",
              title: "Big Feelings & Self-Compassion",
              caption: "When Bennie's bow droops, gentle friends help her breathe and try again.",
              tab: "bible" as const,
            },
            {
              src: "/art/bennie-woodland-tree-friends.jpg",
              title: "Friends Under the Big Tree",
              caption: "Bennie, Sparkle Bear, Hazel the Rabbit, and Ollie the Owl share calm hope.",
              tab: "bible" as const,
            },
            {
              src: "/art/bennie-rainbow-crayons.jpg",
              title: "This Book Belongs To:",
              caption: "Add your name in every color you love most on the rainbow path!",
              tab: "printables" as const,
              printableKind: "bookplate" as const,
            },
          ].map((plate) => (
            <button
              key={plate.title}
              onClick={() => onNavigate(plate.tab, undefined, "printableKind" in plate ? plate.printableKind : undefined)}
              className="group overflow-hidden rounded-2xl border border-[#e3cba0] bg-[#fffdf7] p-2.5 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-[#3f9cd8] hover:shadow-md"
            >
              <div className="overflow-hidden rounded-xl">
                <img
                  src={plate.src}
                  alt={plate.title}
                  className="aspect-[16/10] w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>
              <div className="px-1.5 pb-1 pt-3">
                <div className="font-display text-base font-bold text-[#3d2817] group-hover:text-[#c85628]">
                  {plate.title}
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-[#6c4f37]">{plate.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Illustrated Ecosystem Pillars */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#3d2817] sm:text-3xl">
              Explore Every Corner of Whiskerly Woods
            </h2>
            <p className="text-sm text-[#6c4f37]">
              Pick a storybook room to read, play phonics games, sing, print, or manage the empire.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <button
                key={p.tab}
                onClick={() => onNavigate(p.tab)}
                className="storybook-card group flex flex-col justify-between overflow-hidden rounded-[1.75rem] text-left transition hover:-translate-y-1 hover:border-[#3f9cd8] hover:shadow-lg"
              >
                <div>
                  <div className="relative h-44 w-full overflow-hidden border-b border-[#e5cfa4] bg-[#fdf3d7]">
                    <img
                      src={p.art}
                      alt={p.artAlt}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span
                      className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-extrabold shadow-xs backdrop-blur-xs ${p.pillClass}`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {p.cta}
                    </span>
                  </div>

                  <div className="p-5">
                    <h3 className="font-display text-xl font-bold text-[#3d2817] group-hover:text-[#c85628]">
                      {p.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#6c4f37]">{p.description}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[#efe0c2] bg-[#fff5df]/70 px-5 py-3 text-sm font-extrabold text-[#236a99]">
                  <span>{p.cta}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
