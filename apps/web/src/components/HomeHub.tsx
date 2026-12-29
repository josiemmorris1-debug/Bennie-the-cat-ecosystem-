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
      step: "Page 1",
      src: "/art/bennie-lost-toy-cover.jpg",
      title: "Bennie and the Lost Toy",
      caption: "When what's lost leads to what matters — by Josie M. Morris",
      cta: "Open Story",
      tab: "stories" as const,
      storyId: "book-001-lost-toy",
    },
    {
      step: "Page 2",
      src: "/art/bennie-hello-friend.jpg",
      title: "Hello, Friend! I'm Bennie",
      caption: "With my bow on tight and my heart intact — learn how feelings grow.",
      cta: "Read Along",
      tab: "stories" as const,
      storyId: "book-001-lost-toy",
    },
    {
      step: "Page 3",
      src: "/art/bennie-bedroom-search.jpg",
      title: "Searching High & Low",
      caption: "Bennie peeks under pillows and sheets searching for Sparkle Bear.",
      cta: "Follow the Search",
      tab: "stories" as const,
      storyId: "book-001-lost-toy",
    },
    {
      step: "Page 4",
      src: "/art/bennie-big-feelings.jpg",
      title: "Big Feelings & Gentle Breath",
      caption: "When Bennie's bow droops, kind friends help her breathe and try again.",
      cta: "Try Calm Breathing",
      tab: "play" as const,
    },
    {
      step: "Page 5",
      src: "/art/bennie-woodland-tree-friends.jpg",
      title: "Friends Under the Big Tree",
      caption: "Bennie, Sparkle Bear, Hazel the Rabbit, and Ollie share calm hope.",
      cta: "Meet the Friends",
      tab: "bible" as const,
    },
    {
      step: "Page 6",
      src: "/art/bennie-rainbow-crayons.jpg",
      title: "This Book Belongs To:",
      caption: "Print your own watercolor bookplate and color your name in every shade.",
      cta: "Print Bookplate",
      tab: "printables" as const,
      printableKind: "bookplate" as const,
    },
  ];

  const rooms = [
    {
      num: "01",
      tab: "stories" as const,
      title: "Read-Along Storybooks",
      description: "Read aloud with Bennie, tap glowing sight words, and play a story quiz.",
      action: "Start Reading",
      badgeColor: "bg-[#ffefe6] text-[#d9531e]",
      icon: BookOpen,
      art: "/art/bennie-surprise-party.jpg",
      artAlt: "Bennie and the Surprise Party watercolor illustration",
    },
    {
      num: "02",
      tab: "play" as const,
      title: "Play & Feelings",
      description: "Blue Bow check-in, calm breathing bubble, coloring pad, and memory match.",
      action: "Start Playing",
      badgeColor: "bg-[#e7f4ff] text-[#1e78c8]",
      icon: Heart,
      art: "/art/bennie-rainbow-mural.jpg",
      artAlt: "Bennie painting a cheerful watercolor rainbow",
    },
    {
      num: "03",
      tab: "atlas" as const,
      title: "Whiskerly Woods Atlas",
      description: "Click through all 52 woodland landmarks and trace Bennie's story routes.",
      action: "Open Map",
      badgeColor: "bg-[#e9f8ee] text-[#287d43]",
      icon: Compass,
      art: "/art/bennie-woodland-tree-friends.jpg",
      artAlt: "Bennie and woodland friends under a sunlit tree",
    },
    {
      num: "04",
      tab: "phonics" as const,
      title: "Phonics & Sight Words",
      description: "Tap bright sound tiles, blend early-reader words, and earn reading stars.",
      action: "Play Phonics",
      badgeColor: "bg-[#fff6cc] text-[#9b6000]",
      icon: Sparkles,
      art: "/art/bennie-hello-friend.jpg",
      artAlt: "Bennie greeting early readers",
    },
    {
      num: "05",
      tab: "sing" as const,
      title: "Sing With Bennie",
      description: "Play gentle nursery rhymes and tap rhythm pads inside Bennie's Music House.",
      action: "Play Music",
      badgeColor: "bg-[#f3ebff] text-[#6d3fc0]",
      icon: Music,
      art: "/art/bennie-meadow-rainbow.jpg",
      artAlt: "Bennie smiling beneath a watercolor rainbow",
    },
    {
      num: "06",
      tab: "bible" as const,
      title: "World Bible & Friends",
      description: "Meet Bennie's 4 siblings, 18 animal friends, and the Magical Blue Bow.",
      action: "Meet Everyone",
      badgeColor: "bg-[#e7f4ff] text-[#1e78c8]",
      icon: Library,
      art: "/art/bennie-big-feelings.jpg",
      artAlt: "Bennie and friends talking about feelings",
    },
    {
      num: "07",
      tab: "printables" as const,
      title: "Free Printables Studio",
      description: "Print story maps, sight-word flashcards, coloring pages, and bookplates.",
      action: "Open Printables",
      badgeColor: "bg-[#e9f8ee] text-[#287d43]",
      icon: Printer,
      art: "/art/bennie-rainbow-crayons.jpg",
      artAlt: "Watercolor rainbow bookplate and crayons",
    },
    {
      num: "08",
      tab: "shop" as const,
      title: "Bookshop & Digital Packs",
      description: "Shop instant-download activity bundles, storybooks, and parent club extras.",
      action: "Visit Bookshop",
      badgeColor: "bg-[#ffefe6] text-[#d9531e]",
      icon: ShoppingBag,
      art: "/art/bennie-lost-toy-cover.jpg",
      artAlt: "Bennie and the Lost Toy cover",
    },
  ];

  return (
    <div className="page-fade">
      {/* HERO — Bright sunlit golden-sky watercolor welcome */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#fff5c8] via-[#fffdf4] to-[#ffffff]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-[#bde5ff]/35 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          <div className="space-y-6 lg:col-span-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#bfe2ff] bg-white px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#1e78c8] shadow-2xs">
              <Sparkles className="h-3.5 w-3.5 text-[#f26a2e]" />
              Welcome to Whiskerly Woods
            </p>

            <h1 className="font-display text-4xl leading-[1.1] font-bold text-[#2d1e12] sm:text-5xl lg:text-[3.35rem]">
              Read, play, and grow with{" "}
              <span className="text-[#2f96eb]">Bennie the Cat</span>.
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-[#5c4330] sm:text-lg">
              A bright, cheerful storybook world by Josie M. Morris — where young readers ages 4–8
              read along, practice calm breathing with Bennie&apos;s Magical Blue Bow, and explore
              all 52 cozy places of Whiskerly Woods.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={() => onNavigate("stories", "book-001-lost-toy")}
                className="inline-flex items-center gap-2 rounded-full bg-[#f26a2e] px-7 py-3.5 text-sm font-extrabold text-white shadow-[0_12px_26px_-10px_rgba(242,106,46,0.75)] transition hover:-translate-y-0.5 hover:bg-[#df591e]"
              >
                <BookOpen className="h-4 w-4" />
                1. Start Reading With Bennie
              </button>
              <button
                onClick={() => onNavigate("play")}
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#2f96eb] bg-white px-6 py-3.5 text-sm font-extrabold text-[#1e78c8] transition hover:-translate-y-0.5 hover:bg-[#eef7ff]"
              >
                <Heart className="h-4 w-4 text-[#2f96eb]" />
                2. Play &amp; Feelings
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-bold text-[#6c4f37]">
              <span>✓ Kid-Safe &amp; Ad-Free</span>
              <span>✓ Ages 4–8 Early Reader</span>
              <span>✓ Read-Aloud Narration</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="art-plate overflow-hidden rounded-[2rem] border-4 border-white bg-white">
              <img
                src="/art/bennie-meadow-rainbow.jpg"
                alt="Bennie the Cat smiling under a hand-painted watercolor rainbow"
                className="w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* STEP 1 — Inside the Storybook in page-by-page order */}
      <section className="border-y border-[#e7f1fa] bg-gradient-to-b from-[#f3faff] to-[#ffffff] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <span className="inline-flex items-center rounded-full bg-[#e3f3ff] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#1e78c8]">
                Step 1 · Inside the Storybook
              </span>
              <h2 className="mt-2.5 font-display text-3xl font-bold text-[#2d1e12] sm:text-4xl">
                Bennie and the Lost Toy
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5c4330] sm:text-base">
                Follow the story pages in order — tap any watercolor page below to jump straight
                into reading, calm breathing, meeting friends, or printing your bookplate.
              </p>
            </div>
            <button
              onClick={() => onNavigate("stories", "book-001-lost-toy")}
              className="inline-flex items-center gap-1.5 self-start rounded-full bg-[#2f96eb] px-5 py-2.5 text-sm font-extrabold text-white shadow-xs transition hover:bg-[#1f83d6] sm:self-auto"
            >
              Open Full Read-Along
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {storybookPages.map((page) => (
              <button
                key={page.title}
                onClick={() => onNavigate(page.tab, page.storyId, page.printableKind)}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#e7eef5] bg-white p-3 text-left shadow-[0_10px_28px_-18px_rgba(45,30,18,0.22)] transition duration-300 hover:-translate-y-1 hover:border-[#bfe2ff] hover:shadow-lg"
              >
                <div className="relative overflow-hidden rounded-2xl bg-[#fffdf7]">
                  <span className="absolute top-2.5 left-2.5 z-10 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-extrabold text-[#1e78c8] shadow-2xs">
                    {page.step}
                  </span>
                  <img
                    src={page.src}
                    alt={page.title}
                    className="aspect-[4/3] w-full object-contain transition duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between px-2 pt-3 pb-1">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#2d1e12] group-hover:text-[#1e78c8]">
                      {page.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#5c4330]">{page.caption}</p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-extrabold text-[#f26a2e] group-hover:gap-1.5">
                    {page.cta}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* STEP 2 — Every Room in Clear Order (01–08) */}
      <section className="bg-[#ffffff] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <span className="inline-flex items-center rounded-full bg-[#fff5c8] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#9b6000]">
              Step 2 · Choose Your Adventure in Order
            </span>
            <h2 className="mt-2.5 font-display text-3xl font-bold text-[#2d1e12] sm:text-4xl">
              Eight joyful rooms to explore
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5c4330] sm:text-base">
              Start at Room 01 and work your way through stories, feelings, maps, phonics, songs,
              characters, free printables, and the Bookshop.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {rooms.map((room) => {
              const Icon = room.icon;
              return (
                <button
                  key={room.tab}
                  onClick={() => onNavigate(room.tab)}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#f0e5d1] bg-[#fffefb] text-left shadow-[0_8px_24px_-18px_rgba(45,30,18,0.2)] transition duration-300 hover:-translate-y-1 hover:border-[#ffd24c] hover:bg-white hover:shadow-lg"
                >
                  <div className="relative overflow-hidden bg-[#fff9e8]">
                    <span
                      className={`absolute top-2.5 left-2.5 z-10 rounded-full px-2.5 py-0.5 text-[11px] font-extrabold shadow-2xs ${room.badgeColor}`}
                    >
                      {room.num}
                    </span>
                    <img
                      src={room.art}
                      alt={room.artAlt}
                      className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <div className="flex items-center gap-1.5 text-[#1e78c8]">
                        <Icon className="h-4 w-4 shrink-0" />
                        <h3 className="font-display text-base font-bold text-[#2d1e12] group-hover:text-[#1e78c8]">
                          {room.title}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#5c4330]">
                        {room.description}
                      </p>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-extrabold text-[#f26a2e] group-hover:gap-1.5">
                      {room.action}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* STEP 3 — Bright Bookshop & Printables Closing Invitation */}
      <section className="border-t border-[#f3e4be] bg-gradient-to-b from-[#fff7d1] to-[#fffefb] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#d9531e] shadow-2xs">
            Step 3 · Bring Bennie Home
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#2d1e12] sm:text-4xl">
            Storybooks, printable packs &amp; free family activities
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#5c4330] sm:text-base">
            Download instant $9.99 watercolor activity bundles, print free Whiskerly Woods maps and
            flashcards, or join Josie&apos;s parent &amp; teacher club.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => onNavigate("shop")}
              className="inline-flex items-center gap-2 rounded-full bg-[#2f96eb] px-7 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#1f83d6]"
            >
              <ShoppingBag className="h-4 w-4" />
              Visit the Bookshop
            </button>
            <button
              onClick={() => onNavigate("printables")}
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#f26a2e] bg-white px-6 py-3.5 text-sm font-extrabold text-[#d9531e] transition hover:-translate-y-0.5 hover:bg-[#fff4ee]"
            >
              <Printer className="h-4 w-4" />
              Print Free Activities
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
