import { useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Compass,
  Crown,
  Heart,
  Music,
  Search,
  ShoppingBag,
  Sparkles,
  UserRound,
} from "lucide-react";
import { BENNIE_EMOTIONS_25, BOOK_REGISTRY_250 } from "@bennie/canon";
import { addToCart, SHOP_DIGITAL_PRODUCTS } from "../utils/commerceStore";
import type { AppTab } from "./Navbar";
import type { PrintableKind } from "./PrintablesStudio";

interface HomeHubProps {
  onNavigate: (tab: AppTab, storyId?: string, printableKind?: PrintableKind) => void;
  onOpenCart?: () => void;
}

const COVER_ROTATION = [
  "/art/bennie-lost-toy-cover.jpg",
  "/art/bennie-garden-friends.jpg",
  "/art/bennie-surprise-party.jpg",
  "/art/bennie-rainbow-mural.jpg",
  "/art/bennie-campfire-party.jpg",
  "/art/bennie-sparkle-bear-hug.jpg",
  "/art/bennie-meadow-rainbow.jpg",
  "/art/bennie-woodland-tree-friends.jpg",
  "/art/bennie-hello-friend.jpg",
  "/art/bennie-rainbow-crayons.jpg",
  "/art/bennie-big-feelings.jpg",
];

const HOME_FEATURED_BOOKS = [
  {
    id: "book-1",
    bookNumber: 1,
    title: "Bennie and the Lost Toy",
    cover: "/art/bennie-lost-toy-cover.jpg",
  },
  {
    id: "book-2",
    bookNumber: 2,
    title: "Bennie's Big Adventure",
    cover: "/art/bennie-garden-friends.jpg",
  },
  {
    id: "book-3",
    bookNumber: 3,
    title: "Bennie's Surprise Party",
    cover: "/art/bennie-surprise-party.jpg",
  },
  {
    id: "book-4",
    bookNumber: 4,
    title: "Bennie's Sad Day",
    cover: "/art/bennie-rainbow-mural.jpg",
  },
  {
    id: "book-5",
    bookNumber: 5,
    title: "Bennie's Brave Day",
    cover: "/art/bennie-campfire-party.jpg",
  },
  {
    id: "book-6",
    bookNumber: 6,
    title: "Bennie's Weird Day!",
    cover: "/art/bennie-sparkle-bear-hug.jpg",
  },
];

const HOME_FRIENDS = [
  {
    name: "Bennie",
    role: "Black Tuxedo Cat · Blue Bow",
    art: "/art/bennie-meadow-rainbow.jpg",
    bg: "from-[#dff2ff] to-[#bfe4ff]",
  },
  {
    name: "Brucie",
    role: "Bennie's Kind Cat Brother",
    art: "/art/bennie-garden-friends.jpg",
    bg: "from-[#fff3c4] to-[#ffe18c]",
  },
  {
    name: "Bear",
    role: "Gentle Campfire Songwriter",
    art: "/art/bennie-campfire-party.jpg",
    bg: "from-[#e6f7ea] to-[#c4eccf]",
  },
  {
    name: "Sandy",
    role: "Cheerful Woodland Dog",
    art: "/art/bennie-surprise-party.jpg",
    bg: "from-[#ffedd9] to-[#ffd6ad]",
  },
  {
    name: "Bluebell",
    role: "Sweet Meadow Songbird",
    art: "/art/bennie-woodland-tree-friends.jpg",
    bg: "from-[#ede9ff] to-[#d9d0ff]",
  },
  {
    name: "Hazel & Maple",
    role: "Whiskerly Woods Besties",
    art: "/art/bennie-rainbow-mural.jpg",
    bg: "from-[#e2f5ec] to-[#bce8d4]",
  },
];

function getCleanBookTitle(bookNumber: number, rawTitle: string): string {
  if (!/^Book\s+\d+/i.test(rawTitle)) {
    return rawTitle;
  }
  const emotion = BENNIE_EMOTIONS_25[(bookNumber - 1) % BENNIE_EMOTIONS_25.length]?.emotion;
  return emotion ? `Bennie's ${emotion} Story` : "Whiskerly Woods Adventure";
}

export function HomeHub({ onNavigate, onOpenCart }: HomeHubProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const volumeRowRef = useRef<HTMLDivElement | null>(null);

  const volumeOneBooks = useMemo(() => {
    return BOOK_REGISTRY_250.filter((b) => b.volumeNumber === 1 && b.bookNumber >= 7).map(
      (entry, idx) => ({
        id: `book-${entry.bookNumber}`,
        bookNumber: entry.bookNumber,
        title: getCleanBookTitle(entry.bookNumber, entry.title),
        cover: COVER_ROTATION[(idx + 6) % COVER_ROTATION.length],
      })
    );
  }, []);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredFeatured = useMemo(() => {
    if (!normalizedQuery) return HOME_FEATURED_BOOKS;
    return HOME_FEATURED_BOOKS.filter((b) => b.title.toLowerCase().includes(normalizedQuery));
  }, [normalizedQuery]);

  const filteredVolumeOne = useMemo(() => {
    if (!normalizedQuery) return volumeOneBooks;
    return volumeOneBooks.filter((b) => b.title.toLowerCase().includes(normalizedQuery));
  }, [normalizedQuery, volumeOneBooks]);

  const scrollVolumeRow = (direction: "left" | "right") => {
    if (!volumeRowRef.current) return;
    const offset = direction === "left" ? -340 : 340;
    volumeRowRef.current.scrollBy({ left: offset, behavior: "smooth" });
  };

  return (
    <div className="page-fade">
      {/* STYLE 1 & 2 (Pete the Cat sunny hero + Bluey welcome card): Bright Featured Book Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#ffe56d] via-[#fff2a8] to-[#fff9df] py-9 sm:py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#6bc3ff]/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[#5bd48a]/25 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-7 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
          {/* Bluey-style clean white welcome card */}
          <div className="rounded-[2rem] border-4 border-white bg-white/95 p-6 shadow-[0_18px_40px_-20px_rgba(45,30,18,0.28)] sm:p-8 lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e6f4ff] px-3.5 py-1 text-xs font-extrabold text-[#1e78c8]">
              <Sparkles className="h-3.5 w-3.5" />
              Whiskerly Woods Storybook World
            </span>

            <h1 className="mt-3 font-display text-3xl leading-[1.08] font-bold text-[#2d1e12] sm:text-5xl">
              Welcome to <span className="text-[#2f96eb]">Bennie the Cat</span>!
            </h1>

            <p className="mt-3 text-base leading-relaxed text-[#5c4330]">
              Open full 24-page watercolor storybooks with Read Aloud, play gentle Blue Bow
              feelings games, and explore Whiskerly Woods — created by Josie M. Morris.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onNavigate("stories", "book-1")}
                className="inline-flex items-center gap-2 rounded-full bg-[#f26a2e] px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_10px_24px_-8px_rgba(242,106,46,0.7)] transition hover:-translate-y-0.5 hover:bg-[#dc561b]"
              >
                <BookOpen className="h-4 w-4" />
                Read Featured Book
              </button>
              <button
                onClick={() => onNavigate("stories")}
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#2f9e5b] bg-white px-6 py-3.5 text-sm font-extrabold text-[#217a45] transition hover:-translate-y-0.5 hover:bg-[#ecfaf1]"
              >
                Browse All Books
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Pete the Cat-style big Featured Book Cover + World Art showcase */}
          <div className="grid grid-cols-12 items-center gap-4 lg:col-span-6">
            <button
              onClick={() => onNavigate("stories", "book-1")}
              className="group col-span-6 overflow-hidden rounded-[1.75rem] border-4 border-white bg-white text-left shadow-[0_18px_36px_-18px_rgba(45,30,18,0.38)] transition hover:-translate-y-1"
            >
              <div className="relative aspect-[8.625/8.75] w-full overflow-hidden bg-[#fff6df]">
                <img
                  src="/art/bennie-lost-toy-cover.jpg"
                  alt="Bennie and the Lost Toy — Featured 24-Page Book"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <span className="absolute top-2.5 left-2.5 rounded-full bg-[#2f9e5b] px-2.5 py-1 text-[11px] font-extrabold text-white shadow-xs">
                  Featured · 24 Pages
                </span>
              </div>
              <div className="px-3.5 py-2.5">
                <div className="font-display text-sm font-bold text-[#2d1e12]">
                  Bennie and the Lost Toy
                </div>
                <div className="text-xs font-extrabold text-[#f26a2e]">Tap to Open Book →</div>
              </div>
            </button>

            <div className="col-span-6 overflow-hidden rounded-[1.75rem] border-4 border-white bg-white shadow-[0_18px_36px_-18px_rgba(45,30,18,0.3)]">
              <img
                src="/art/bennie-meadow-rainbow.jpg"
                alt="Bennie the Cat smiling under a watercolor rainbow in Whiskerly Woods"
                className="aspect-[4/4.3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* STYLE 3 (PBS KIDS): Giant Kid-Friendly Circular Picture Buttons */}
      <section className="border-y border-[#e6f0fa] bg-[#2f96eb] py-6">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
            {[
              {
                label: "Books",
                sub: "24-Page Stories",
                icon: BookOpen,
                tab: "stories" as AppTab,
                ring: "ring-[#ffe56d]",
                bg: "bg-[#fff6c2]",
                color: "text-[#9b5b00]",
              },
              {
                label: "Play",
                sub: "Feelings & Art",
                icon: Heart,
                tab: "play" as AppTab,
                ring: "ring-[#a7f3c5]",
                bg: "bg-[#e3faec]",
                color: "text-[#1d7a46]",
              },
              {
                label: "Sing",
                sub: "Music & Songs",
                icon: Music,
                tab: "sing" as AppTab,
                ring: "ring-[#d9ccff]",
                bg: "bg-[#f2ecff]",
                color: "text-[#5f35b8]",
              },
              {
                label: "World Map",
                sub: "4 Seasons",
                icon: Compass,
                tab: "atlas" as AppTab,
                ring: "ring-[#bae6ff]",
                bg: "bg-[#e8f6ff]",
                color: "text-[#156bb8]",
              },
              {
                label: "Shop",
                sub: "Digital Packs",
                icon: ShoppingBag,
                tab: "shop" as AppTab,
                ring: "ring-[#ffd1a8]",
                bg: "bg-[#fff0e3]",
                color: "text-[#c84d18]",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  onClick={() => onNavigate(item.tab)}
                  className="group flex flex-col items-center gap-2 rounded-3xl p-2 text-center transition hover:-translate-y-1"
                >
                  <span
                    className={`flex h-20 w-20 items-center justify-center rounded-full ${item.bg} ${item.color} shadow-md ring-4 ${item.ring} transition group-hover:scale-105 sm:h-24 sm:w-24`}
                  >
                    <Icon className="h-9 w-9 sm:h-10 sm:w-10" />
                  </span>
                  <span className="font-display text-base font-bold text-white">{item.label}</span>
                  <span className="-mt-1 text-xs font-bold text-white/90">{item.sub}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* STYLE 4 (Storyline Online): Clean Searchable Horizontal Book-Cover Shelves */}
      <section className="bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Library Header + Search Bar */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#2d1e12] sm:text-3xl">
                Featured 24-Page Books
              </h2>
              <p className="mt-1 text-sm text-[#5c4330]">
                Click any book cover to open all 24 illustrated pages with Read Aloud and Trail Maps.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8a6a4b]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search books..."
                  aria-label="Search Bennie the Cat books"
                  className="w-56 rounded-full border border-[#e6d7ba] bg-[#fffdf8] py-2 pr-4 pl-10 text-sm font-semibold text-[#2d1e12] placeholder-[#9c7e5e] focus:border-[#2f96eb] focus:outline-none sm:w-64"
                />
              </div>
              <button
                onClick={() => onNavigate("stories")}
                className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#f26a2e] transition hover:text-[#d45218]"
              >
                All 250 Books
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Row 1: Featured Books 1–6 */}
          {filteredFeatured.length > 0 ? (
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {filteredFeatured.map((book) => (
                <button
                  key={book.id}
                  onClick={() => onNavigate("stories", book.id)}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#f0e0c4] bg-[#fffdf8] text-left shadow-xs transition hover:-translate-y-1 hover:border-[#2f96eb] hover:shadow-md"
                >
                  <div className="relative aspect-[8.625/8.75] w-full overflow-hidden bg-[#fff6df]">
                    <img
                      src={book.cover}
                      alt={book.title}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                    <span className="absolute right-2 bottom-2 rounded-full bg-[#2d1e12]/80 px-2.5 py-0.5 text-[11px] font-bold text-white backdrop-blur-xs">
                      24 Pages
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-3">
                    <h3 className="font-display text-sm leading-snug font-bold text-[#2d1e12] group-hover:text-[#1e78c8]">
                      {book.title}
                    </h3>
                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-extrabold text-[#f26a2e]">
                      Read Now
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <p className="mt-6 text-sm text-[#6b4f39]">
              No featured books matched &ldquo;{searchQuery}&rdquo;.
            </p>
          )}

          {/* Row 2 (Storyline Online Horizontal Carousel): More Volume 1 Stories (Books 7–25) */}
          <div className="mt-12">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-xl font-bold text-[#2d1e12] sm:text-2xl">
                  More Volume 1 Stories · Foundations of Feelings
                </h3>
                <p className="mt-0.5 text-sm text-[#5c4330]">
                  Scroll across or use the arrows to open any Volume 1 storybook.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollVolumeRow("left")}
                  aria-label="Scroll Volume 1 books left"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#e6d7ba] bg-white text-[#2d1e12] transition hover:bg-[#fff6cf]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollVolumeRow("right")}
                  aria-label="Scroll Volume 1 books right"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#e6d7ba] bg-white text-[#2d1e12] transition hover:bg-[#fff6cf]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            {filteredVolumeOne.length > 0 ? (
              <div
                ref={volumeRowRef}
                className="mt-4 flex gap-4 overflow-x-auto pb-3"
              >
                {filteredVolumeOne.map((book) => (
                  <button
                    key={book.id}
                    onClick={() => onNavigate("stories", book.id)}
                    className="group flex w-44 shrink-0 flex-col overflow-hidden rounded-2xl border border-[#f0e0c4] bg-[#fffdf8] text-left shadow-xs transition hover:-translate-y-1 hover:border-[#2f96eb] hover:shadow-md"
                  >
                    <div className="relative aspect-[8.625/8.75] w-full overflow-hidden bg-[#fff6df]">
                      <img
                        src={book.cover}
                        alt={book.title}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                      <span className="absolute right-2 bottom-2 rounded-full bg-[#2f9e5b]/90 px-2 py-0.5 text-[10px] font-bold text-white">
                        24 Pages
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-3">
                      <h4 className="font-display text-sm leading-snug font-bold text-[#2d1e12] group-hover:text-[#1e78c8]">
                        {book.title}
                      </h4>
                      <span className="mt-2 inline-flex items-center gap-1 text-xs font-extrabold text-[#2f96eb]">
                        Open Book
                        <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-[#6b4f39]">
                No Volume 1 books matched &ldquo;{searchQuery}&rdquo;. Try{" "}
                <button
                  onClick={() => {
                    setSearchQuery("");
                    onNavigate("stories");
                  }}
                  className="font-bold text-[#2f96eb] underline"
                >
                  browsing all 250 books
                </button>
                .
              </p>
            )}
          </div>
        </div>
      </section>

      {/* STYLE 2 (Bluey): Meet Bennie & Friends Character Strip */}
      <section className="border-t border-[#d8ecfc] bg-[#eef8ff] py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#2d1e12] sm:text-3xl">
                Meet Bennie &amp; Friends
              </h2>
              <p className="mt-1 text-sm text-[#4e6378]">
                Visit Whiskerly Woods to meet Bennie&apos;s siblings, animal friends, and woodland
                neighbors.
              </p>
            </div>
            <button
              onClick={() => onNavigate("bible")}
              className="inline-flex items-center gap-1.5 self-start text-sm font-extrabold text-[#1e78c8] transition hover:text-[#155a9c] sm:self-auto"
            >
              Meet All Friends
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {HOME_FRIENDS.map((friend) => (
              <button
                key={friend.name}
                onClick={() => onNavigate("bible")}
                className={`group flex flex-col items-center rounded-3xl bg-gradient-to-b ${friend.bg} p-4 text-center shadow-xs ring-2 ring-white transition hover:-translate-y-1 hover:shadow-md`}
              >
                <img
                  src={friend.art}
                  alt={friend.name}
                  className="h-20 w-20 rounded-full object-cover ring-4 ring-white transition group-hover:scale-105"
                />
                <h3 className="mt-3 font-display text-base font-bold text-[#2d1e12]">
                  {friend.name}
                </h3>
                <p className="mt-0.5 text-xs font-semibold text-[#4e4338]">{friend.role}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* STYLE 5 (Dr. Seuss): Bold 3-Column Visual Feature Tiles */}
      <section className="border-t border-[#f3e6cf] bg-[#fffdf7] py-12 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#2d1e12] sm:text-3xl">
            Explore Whiskerly Woods
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <button
              onClick={() => onNavigate("play")}
              className="group overflow-hidden rounded-3xl border border-[#f0e0c4] bg-white text-left shadow-xs transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#fff6df]">
                <img
                  src="/art/bennie-rainbow-mural.jpg"
                  alt="Kids Playroom — Feelings, Games & Music"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1e78c8]">
                  <Heart className="h-3.5 w-3.5" />
                  Play, Music &amp; Printables
                </div>
                <h3 className="mt-1 font-display text-xl font-bold text-[#2d1e12]">
                  Kids Playroom
                </h3>
                <p className="mt-1.5 text-sm text-[#5c4330]">
                  Blue Bow feelings check-in, calm breathing, painting pad, Sing With Bennie, and
                  free printables.
                </p>
              </div>
            </button>

            <button
              onClick={() => onNavigate("atlas")}
              className="group overflow-hidden rounded-3xl border border-[#f0e0c4] bg-white text-left shadow-xs transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#e9f8ee]">
                <img
                  src="/art/bennie-woodland-tree-friends.jpg"
                  alt="Whiskerly Woods Interactive 4-Season Map"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#287d43]">
                  <Compass className="h-3.5 w-3.5" />
                  52 Landmarks · 4 Seasons
                </div>
                <h3 className="mt-1 font-display text-xl font-bold text-[#2d1e12]">
                  Whiskerly Woods Map
                </h3>
                <p className="mt-1.5 text-sm text-[#5c4330]">
                  Explore Spring, Summer, Autumn, and Snuggle Season, visit character homes, and
                  meet all 37 friends.
                </p>
              </div>
            </button>

            <button
              onClick={() => onNavigate("phonics")}
              className="group overflow-hidden rounded-3xl border border-[#f0e0c4] bg-white text-left shadow-xs transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#fff4cc]">
                <img
                  src="/art/bennie-hello-friend.jpg"
                  alt="Phonics & Sight Words"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#b45309]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Early Reading
                </div>
                <h3 className="mt-1 font-display text-xl font-bold text-[#2d1e12]">
                  Phonics &amp; Sight Words
                </h3>
                <p className="mt-1.5 text-sm text-[#5c4330]">
                  Tap glowing sound tiles, blend early-reader words, and collect reading stars.
                </p>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* BOOKSHOP — Simple 3-product row */}
      <section className="border-t border-[#f3e6cf] bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#2d1e12] sm:text-3xl">
                Bennie&apos;s Bookshop
              </h2>
              <p className="mt-1 text-sm text-[#5c4330]">
                Instant-download digital bundles ($9.99 each) delivered automatically after
                checkout.
              </p>
            </div>
            <button
              onClick={() => onNavigate("shop")}
              className="inline-flex items-center gap-1.5 self-start text-sm font-extrabold text-[#f26a2e] transition hover:text-[#d45218] sm:self-auto"
            >
              Visit Full Shop
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {SHOP_DIGITAL_PRODUCTS.map((product) => (
              <div
                key={product.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-[#f0e0c4] bg-[#fffdf8] shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#fff6df]">
                  <img
                    src={product.art}
                    alt={product.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-bold text-[#2d1e12]">
                    {product.title}
                  </h3>
                  <p className="mt-1.5 flex-1 text-sm text-[#5c4330]">{product.description}</p>
                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#f3e6cf] pt-4">
                    <span className="font-display text-xl font-bold text-[#2d1e12]">
                      {product.priceLabel}
                    </span>
                    <button
                      onClick={() => {
                        addToCart(product.stripeProductId);
                        onOpenCart?.();
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#f26a2e] px-4 py-2 text-xs font-extrabold text-white transition hover:bg-[#dc561b]"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LITTLE PAWS CLUB & ABOUT JOSIE — Clean 2-column footer band */}
      <section className="border-t border-[#f3e6cf] bg-[#fff9ec] py-12">
        <div className="mx-auto grid max-w-6xl gap-5 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="flex flex-col justify-between rounded-3xl border border-[#e7d8fa] bg-white p-6 shadow-xs">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#6d3fc0]">
                <Crown className="h-4 w-4" />
                Little Paws Club
              </div>
              <h3 className="mt-1.5 font-display text-xl font-bold text-[#2d1e12]">
                Family Hub &amp; Book Tracker
              </h3>
              <p className="mt-2 text-sm text-[#5c4330]">
                Join free for printable gifts, access your PDF downloads anytime, and track your
                family&apos;s Whiskerly Woods collection.
              </p>
            </div>
            <button
              onClick={() => onNavigate("club")}
              className="mt-5 inline-flex items-center gap-1.5 self-start rounded-full bg-[#6d3fc0] px-5 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#582ea3]"
            >
              Open Little Paws Club
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-[#ccebd6] bg-white p-6 shadow-xs">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#287d43]">
                <UserRound className="h-4 w-4" />
                About the Creator
              </div>
              <h3 className="mt-1.5 font-display text-xl font-bold text-[#2d1e12]">
                Created by Josie M. Morris
              </h3>
              <p className="mt-2 text-sm text-[#5c4330]">
                Read the story behind Bennie the Cat Media Co., the Magical Blue Bow emotional
                learning system, and our kid-safe, ad-free promise.
              </p>
            </div>
            <button
              onClick={() => onNavigate("about")}
              className="mt-5 inline-flex items-center gap-1.5 self-start rounded-full bg-[#2f9e5b] px-5 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#238148]"
            >
              About Josie
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
