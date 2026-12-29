import {
  ArrowRight,
  BookOpen,
  Compass,
  Heart,
  Library,
  Music,
  Printer,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import type { AppTab } from "./Navbar";
import type { PrintableKind } from "./PrintablesStudio";

interface HomeHubProps {
  onNavigate: (tab: AppTab, storyId?: string, printableKind?: PrintableKind) => void;
}

export function HomeHub({ onNavigate }: HomeHubProps) {
  const storybookPages = [
    {
      src: "/art/bennie-lost-toy-cover.jpg",
      title: "Book 001 Cover",
      caption: "When what's lost leads to what matters — by Josie M. Morris",
      tab: "stories" as const,
      storyId: "book-001-lost-toy",
    },
    {
      src: "/art/bennie-hello-friend.jpg",
      title: "Hello, Friend! I'm Bennie",
      caption: "With my bow on tight and my heart intact — learn how feelings grow.",
      tab: "stories" as const,
      storyId: "book-001-lost-toy",
    },
    {
      src: "/art/bennie-bedroom-search.jpg",
      title: "Searching High & Low",
      caption: "Bennie peeks under pillows and sheets searching for Sparkle Bear.",
      tab: "stories" as const,
      storyId: "book-001-lost-toy",
    },
    {
      src: "/art/bennie-big-feelings.jpg",
      title: "Big Feelings & Gentle Breath",
      caption: "When Bennie's bow droops, kind friends help her breathe and try again.",
      tab: "play" as const,
    },
    {
      src: "/art/bennie-woodland-tree-friends.jpg",
      title: "Friends Under the Big Tree",
      caption: "Bennie, Sparkle Bear, Hazel the Rabbit, and Ollie share calm hope.",
      tab: "bible" as const,
    },
    {
      src: "/art/bennie-rainbow-crayons.jpg",
      title: "This Book Belongs To:",
      caption: "Print your own watercolor bookplate and color your name in every shade.",
      tab: "printables" as const,
      printableKind: "bookplate" as const,
    },
  ];

  const rooms = [
    {
      tab: "stories" as const,
      title: "Read-Along Storybooks",
      description: "Read aloud with Bennie, tap glowing sight words, and play a story quiz.",
      icon: BookOpen,
      art: "/art/bennie-surprise-party.jpg",
      artAlt: "Bennie and the Surprise Party watercolor illustration",
    },
    {
      tab: "play" as const,
      title: "Play & Feelings",
      description: "Blue Bow check-in, calm breathing bubble, coloring pad, and memory match.",
      icon: Heart,
      art: "/art/bennie-rainbow-mural.jpg",
      artAlt: "Bennie painting a cheerful watercolor rainbow",
    },
    {
      tab: "atlas" as const,
      title: "Whiskerly Woods Atlas",
      description: "Explore all 52 permanent woodland landmarks and trace Bennie's trails.",
      icon: Compass,
      art: "/art/bennie-clouds-banner.jpg",
      artAlt: "Bennie floating on watercolor clouds above Whiskerly Woods",
    },
    {
      tab: "phonics" as const,
      title: "Phonics & Word Builder",
      description: "Snap sound tiles together and practice early-reader sight words.",
      icon: Sparkles,
      art: "/art/bennie-garden-friends.jpg",
      artAlt: "Bennie and friends exploring the sunny garden",
    },
    {
      tab: "sing" as const,
      title: "Sing With Bennie",
      description: "Visit the Music House for sing-along songs and gentle rhythm pads.",
      icon: Music,
      art: "/art/bennie-campfire-party.jpg",
      artAlt: "Bennie at a lantern-lit campfire music celebration",
    },
    {
      tab: "bible" as const,
      title: "Characters & World Bible",
      description: "Meet Bennie, her 4 siblings, animal friends, and the Magical Blue Bow.",
      icon: Library,
      art: "/art/bennie-morning-joy.jpg",
      artAlt: "Bennie waking up with a bright morning smile",
    },
    {
      tab: "shop" as const,
      title: "Bennie Bookshop",
      description: "Digital printable packs, coloring books, Volume 1, and about Josie M. Morris.",
      icon: ShoppingBag,
      art: "/art/bennie-lost-toy-cover.jpg",
      artAlt: "Bennie and the Lost Toy official watercolor book cover",
    },
    {
      tab: "printables" as const,
      title: "Printables Studio",
      description: "Free story maps, flashcards, bookplates, and young reader passports.",
      icon: Printer,
      art: "/art/bennie-rainbow-crayons.jpg",
      artAlt: "This Book Belongs To watercolor page with crayons",
    },
  ];

  return (
    <div className="page-fade">
      {/* 1. Open, Seamless Watercolor Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#fdf3da] via-[#faf4e6] to-[#faf4e6]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-6">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9b5528]">
              Bennie the Cat · By Josie M. Morris
            </p>

            <h1 className="mt-3 font-display text-4xl font-bold leading-[1.1] text-[#3d2817] sm:text-5xl lg:text-[3.35rem]">
              Hello, friend! Welcome to{" "}
              <span className="text-[#c85628]">Whiskerly Woods.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5c3d24] sm:text-lg">
              A warm watercolor storybook world where learning to read is fun and{" "}
              <span className="font-bold text-[#3d2817]">
                being calm and kind helps feelings grow.
              </span>
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                onClick={() => onNavigate("stories", "book-001-lost-toy")}
                className="inline-flex items-center gap-2 rounded-full bg-[#d4602c] px-6 py-3.5 text-sm font-extrabold text-white shadow-md transition hover:bg-[#be5120]"
              >
                <BookOpen className="h-4 w-4" />
                Read Book 001
              </button>
              <button
                onClick={() => onNavigate("play")}
                className="inline-flex items-center gap-2 rounded-full bg-[#3f9cd8] px-6 py-3.5 text-sm font-extrabold text-white shadow-md transition hover:bg-[#2f89c4]"
              >
                <Heart className="h-4 w-4" />
                Play &amp; Feelings
              </button>
            </div>

            <p className="mt-8 max-w-lg border-l-2 border-[#e0b86a] pl-4 text-sm italic leading-relaxed text-[#6c4f37]">
              &ldquo;With my bow on tight and my heart intact — in each new tale, come along with
              me, we&apos;ll learn how feelings shape what we see.&rdquo;
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="art-plate overflow-hidden rounded-[2rem] bg-[#fffdf7] p-2">
              <img
                src="/art/bennie-meadow-rainbow.jpg"
                alt="Bennie the Cat in a sunlit daisy and bluebell meadow beneath a watercolor rainbow"
                className="aspect-[4/3] w-full rounded-[1.5rem] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Seamless Soft-Wash Band — Inside Book 001 */}
      <section className="border-y border-[#ebe0ca]/80 bg-[#f4efe0]/75 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#3a6b5b]">
                Inside the Storybook
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#3d2817] sm:text-4xl">
                Bennie and the Lost Toy
              </h2>
              <p className="mt-2 text-base text-[#6c4f37]">
                Peek inside Book 001 — soft hand-painted watercolor spreads crafted for early
                readers and cozy family storytime.
              </p>
            </div>

            <button
              onClick={() => onNavigate("stories", "book-001-lost-toy")}
              className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#c85628] transition hover:text-[#9c3e17]"
            >
              <span>Open Full Read-Along</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {storybookPages.map((plate) => (
              <button
                key={plate.title}
                onClick={() =>
                  onNavigate(
                    plate.tab,
                    "storyId" in plate ? plate.storyId : undefined,
                    "printableKind" in plate ? plate.printableKind : undefined
                  )
                }
                className="group text-left"
              >
                <div className="overflow-hidden rounded-2xl bg-[#fffdf7] p-1.5 shadow-[0_10px_28px_-16px_rgba(74,49,30,0.28)] ring-1 ring-[#e6d7ba]/80 transition duration-300 group-hover:-translate-y-1 group-hover:shadow-lg">
                  <img
                    src={plate.src}
                    alt={plate.title}
                    className="aspect-[4/3] w-full rounded-xl bg-[#fffaf0] object-contain transition duration-300 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                </div>
                <h3 className="mt-3.5 font-display text-lg font-bold text-[#3d2817] transition group-hover:text-[#c85628]">
                  {plate.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#6c4f37]">{plate.caption}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Flowing Rooms Grid — Explore Whiskerly Woods */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#9b5528]">
              Explore Whiskerly Woods
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#3d2817] sm:text-4xl">
              Pick a storybook room to play and learn
            </h2>
          </div>

          <div className="mt-10 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {rooms.map((room) => {
              const Icon = room.icon;
              return (
                <button
                  key={room.tab}
                  onClick={() => onNavigate(room.tab)}
                  className="group flex flex-col text-left"
                >
                  <div className="overflow-hidden rounded-2xl bg-[#fffdf7] shadow-[0_10px_26px_-16px_rgba(74,49,30,0.24)] ring-1 ring-[#e6d7ba]/70 transition duration-300 group-hover:-translate-y-1 group-hover:shadow-md">
                    <img
                      src={room.art}
                      alt={room.artAlt}
                      className="aspect-[16/10] w-full object-cover transition duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="mt-3.5 flex items-center gap-2 text-[#3f9cd8]">
                    <Icon className="h-4 w-4 shrink-0" />
                    <h3 className="font-display text-lg font-bold text-[#3d2817] transition group-hover:text-[#c85628]">
                      {room.title}
                    </h3>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-[#6c4f37]">{room.description}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Warm Closing Invitation — Bookshop & Printables */}
      <section className="border-t border-[#ebe0ca]/80 bg-gradient-to-r from-[#f7ebd1] via-[#faf4e6] to-[#eaf2eb] py-14">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold text-[#3d2817] sm:text-3xl">
              Bring Whiskerly Woods home for storytime
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5c3d24] sm:text-base">
              Browse Bennie&apos;s digital printable bundles, coloring books, and Volume 1 storybooks
              — or grab free classroom printables in the studio.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => onNavigate("shop")}
              className="inline-flex items-center gap-2 rounded-full bg-[#3d2817] px-6 py-3 text-sm font-extrabold text-[#fffdf7] shadow-sm transition hover:bg-[#573a22]"
            >
              <ShoppingBag className="h-4 w-4" />
              Visit Bookshop
            </button>
            <button
              onClick={() => onNavigate("printables")}
              className="inline-flex items-center gap-2 rounded-full bg-[#fffdf7] px-5 py-3 text-sm font-extrabold text-[#3d2817] ring-1 ring-[#d9c49d] transition hover:bg-[#f7edd6]"
            >
              <Printer className="h-4 w-4 text-[#c85628]" />
              Free Printables
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
