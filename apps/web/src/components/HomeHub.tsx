import { useMemo, useRef, useState } from "react";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Compass,
  Crown,
  Gamepad2,
  Heart,
  Music,
  Search,
  ShoppingBag,
  Sparkles,
  UserRound,
} from "lucide-react";
import { BOOK_REGISTRY_250 } from "@bennie/canon";
import { addToCart, SHOP_DIGITAL_PRODUCTS } from "../utils/commerceStore";
import type { AppTab } from "./Navbar";
import type { PrintableKind } from "./PrintablesStudio";
import { getPublicBookTitle } from "./StoryReader";
import type { SiteStyle } from "./StyleSwitcherBar";

interface HomeHubProps {
  siteStyle?: SiteStyle;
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
    color: "bg-[#2f96eb]",
  },
  {
    id: "book-2",
    bookNumber: 2,
    title: "Bennie's Big Adventure",
    cover: "/art/bennie-garden-friends.jpg",
    color: "bg-[#2bb6a8]",
  },
  {
    id: "book-3",
    bookNumber: 3,
    title: "Bennie's Surprise Party",
    cover: "/art/bennie-surprise-party.jpg",
    color: "bg-[#f28c28]",
  },
  {
    id: "book-4",
    bookNumber: 4,
    title: "Bennie's Sad Day",
    cover: "/art/books/bennie-sad-day/page-01.jpg",
    color: "bg-[#7c4dff]",
  },
  {
    id: "book-5",
    bookNumber: 5,
    title: "Bennie's Brave Day",
    cover: "/art/bennie-campfire-party.jpg",
    color: "bg-[#34a853]",
  },
  {
    id: "book-6",
    bookNumber: 6,
    title: "Bennie's Weird Day!",
    cover: "/art/bennie-sparkle-bear-hug.jpg",
    color: "bg-[#e5a000]",
  },
];

const HOME_FRIENDS = [
  { name: "Bennie", role: "Black Tuxedo Cat", art: "/art/bennie-meadow-rainbow.jpg" },
  { name: "Brucie", role: "Kind Cat Brother", art: "/art/bennie-garden-friends.jpg" },
  { name: "Bear", role: "Campfire Songwriter", art: "/art/bennie-campfire-party.jpg" },
  { name: "Sandy", role: "Cheerful Woodland Dog", art: "/art/bennie-surprise-party.jpg" },
  { name: "Bluebell", role: "Meadow Songbird", art: "/art/bennie-woodland-tree-friends.jpg" },
  { name: "Hazel & Maple", role: "Woodland Besties", art: "/art/bennie-rainbow-mural.jpg" },
];

export function HomeHub({
  siteStyle = "petethecat",
  onNavigate,
  onOpenCart,
}: HomeHubProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const rowRef = useRef<HTMLDivElement | null>(null);

  const volumeOneBooks = useMemo(() => {
    return BOOK_REGISTRY_250.filter((b) => b.volumeNumber === 1 && b.bookNumber >= 7).map(
      (entry, idx) => ({
        id: `book-${entry.bookNumber}`,
        bookNumber: entry.bookNumber,
        title: getPublicBookTitle(entry.bookNumber, entry.title),
        rawTitle: entry.title,
        theme: entry.theme,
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
    return volumeOneBooks.filter(
      (b) =>
        b.title.toLowerCase().includes(normalizedQuery) ||
        b.rawTitle.toLowerCase().includes(normalizedQuery) ||
        b.theme.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery, volumeOneBooks]);

  const scrollRow = (dir: "left" | "right") => {
    rowRef.current?.scrollBy({ left: dir === "left" ? -340 : 340, behavior: "smooth" });
  };

  // =========================================================================
  // STYLE 1: BLUEY — Full-bleed illustrated storybook scene + floating white welcome card
  // =========================================================================
  if (siteStyle === "bluey") {
    return (
      <div className="page-fade bg-[#eaf6ff]">
        {/* Full-bleed Whiskerly Woods scene with floating tilted white welcome card */}
        <section className="relative min-h-[500px] overflow-hidden">
          <img
            src="/art/bennie-meadow-rainbow.jpg"
            alt="Whiskerly Woods rainbow meadow with Bennie the Cat"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1c4b7a]/55 via-[#1c4b7a]/20 to-transparent" />

          <div className="relative mx-auto flex min-h-[500px] max-w-6xl items-center px-4 py-12 sm:px-6 lg:px-8">
            <div className="max-w-md -rotate-1 rounded-[2.25rem] bg-white/97 p-7 shadow-[0_24px_50px_-18px_rgba(18,52,86,0.45)] sm:p-9">
              <p className="text-xs font-extrabold tracking-widest text-[#3b5978] uppercase">
                Welcome to the home of
              </p>
              <h1 className="mt-1 font-display text-4xl font-extrabold tracking-tight text-[#2f96eb] sm:text-5xl">
                BENNIE
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#3d4f63]">
                Bennie follows the adventures of a lovable tuxedo cat with a sparkly blue bow who,
                along with her siblings and woodland friends, learns about big feelings in Whiskerly
                Woods.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  onClick={() => onNavigate("stories", "book-1")}
                  className="inline-flex items-center gap-2 rounded-full bg-[#2f96eb] px-6 py-3 text-sm font-extrabold text-white shadow-md transition hover:bg-[#1e7fd1]"
                >
                  <BookOpen className="h-4 w-4" />
                  Read Books
                </button>
                <button
                  onClick={() => onNavigate("atlas")}
                  className="inline-flex items-center gap-2 rounded-full bg-[#ffe46b] px-5 py-3 text-sm font-extrabold text-[#2d1e12] transition hover:bg-[#ffd633]"
                >
                  Explore Map
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Bluey-style horizontal activity pills */}
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Book Reads",
                desc: "Open all 24 illustrated pages with Read Aloud and Trail Maps.",
                tab: "stories" as AppTab,
                bg: "bg-[#dff2ff]",
                btn: "bg-[#2f96eb] text-white",
              },
              {
                title: "Characters",
                desc: "Meet Bennie, Brucie, Bear, Sandy, Bluebell, and all 37 friends.",
                tab: "bible" as AppTab,
                bg: "bg-[#fff4c2]",
                btn: "bg-[#f26a2e] text-white",
              },
              {
                title: "Play & Make",
                desc: "Blue Bow feelings, watercolor painting, songs, and printables.",
                tab: "play" as AppTab,
                bg: "bg-[#e3f9eb]",
                btn: "bg-[#2f9e5b] text-white",
              },
              {
                title: "Shop",
                desc: "Instant-download activity packs and digital storybooks ($9.99).",
                tab: "shop" as AppTab,
                bg: "bg-[#f2ebff]",
                btn: "bg-[#6d3fc0] text-white",
              },
            ].map((card) => (
              <button
                key={card.title}
                onClick={() => onNavigate(card.tab)}
                className={`flex flex-col justify-between rounded-[1.75rem] ${card.bg} p-6 text-left shadow-xs transition hover:-translate-y-1 hover:shadow-md`}
              >
                <div>
                  <h2 className="font-display text-2xl font-extrabold text-[#22354d]">
                    {card.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#435a75]">{card.desc}</p>
                </div>
                <span
                  className={`mt-5 inline-flex self-start rounded-full px-4 py-1.5 text-xs font-extrabold uppercase ${card.btn}`}
                >
                  View All
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Bluey-style "Explore Characters" row */}
        <section className="bg-white py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-3xl font-extrabold text-[#22354d]">
                Explore Characters
              </h2>
              <button
                onClick={() => onNavigate("bible")}
                className="rounded-full bg-[#2f96eb] px-5 py-2 text-xs font-extrabold text-white uppercase hover:bg-[#1e7fd1]"
              >
                View All
              </button>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {HOME_FRIENDS.map((f) => (
                <button
                  key={f.name}
                  onClick={() => onNavigate("bible")}
                  className="group flex flex-col items-center rounded-3xl bg-[#f3f9ff] p-4 text-center transition hover:-translate-y-1 hover:bg-[#e1f2ff]"
                >
                  <img
                    src={f.art}
                    alt={f.name}
                    className="h-24 w-24 rounded-full object-cover ring-4 ring-white shadow-sm transition group-hover:scale-105"
                  />
                  <span className="mt-3 font-display text-base font-extrabold text-[#22354d]">
                    {f.name}
                  </span>
                  <span className="text-xs font-semibold text-[#58708a]">{f.role}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Bluey-style "Bennie Book Reads" */}
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-3xl font-extrabold text-[#22354d]">
              Bennie Book Reads
            </h2>
            <button
              onClick={() => onNavigate("stories")}
              className="rounded-full bg-[#f26a2e] px-5 py-2 text-xs font-extrabold text-white uppercase hover:bg-[#dc561b]"
            >
              All 250 Books
            </button>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {HOME_FEATURED_BOOKS.map((book) => (
              <button
                key={book.id}
                onClick={() => onNavigate("stories", book.id)}
                className="group overflow-hidden rounded-3xl bg-white text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <img
                  src={book.cover}
                  alt={book.title}
                  className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="p-3">
                  <div className="font-display text-sm font-bold text-[#22354d]">{book.title}</div>
                  <div className="mt-1 text-xs font-extrabold text-[#2f96eb]">Open 24 Pages →</div>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>
    );
  }

  // =========================================================================
  // STYLE 2: PBS KIDS — Royal-blue curved stage, 2 giant circular yellow buttons + colorful show strip
  // =========================================================================
  if (siteStyle === "pbskids") {
    return (
      <div className="page-fade bg-white">
        {/* Giant royal-blue arched stage with 2 huge yellow circular buttons */}
        <section className="relative overflow-hidden bg-[#142582] pt-8 pb-12 text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-6 mx-auto h-[520px] max-w-5xl rounded-t-[50%] bg-[#1d34a8]/65"
          />

          <div className="relative mx-auto flex max-w-5xl flex-col items-center justify-around gap-8 px-4 sm:flex-row sm:px-6">
            {/* Giant Circular Button 1: BOOKS */}
            <button
              onClick={() => onNavigate("stories")}
              className="group flex h-44 w-44 flex-col items-center justify-center rounded-full bg-[#ffe436] text-[#142582] shadow-[0_16px_36px_-10px_rgba(0,0,0,0.45)] ring-[12px] ring-[#f26a2e] transition hover:scale-105 sm:h-52 sm:w-52"
            >
              <BookOpen className="h-14 w-14 text-[#2856d6] transition group-hover:scale-110 sm:h-16 sm:w-16" />
              <span className="mt-2 font-display text-2xl font-extrabold tracking-wide uppercase">
                BOOKS
              </span>
            </button>

            {/* Centerpiece: Bennie Illustration */}
            <button
              onClick={() => onNavigate("stories", "book-1")}
              className="group flex flex-col items-center text-center"
            >
              <div className="h-44 w-44 overflow-hidden rounded-[2rem] border-4 border-[#8ce02c] bg-white shadow-xl transition group-hover:scale-105 sm:h-52 sm:w-52">
                <img
                  src="/art/bennie-meadow-rainbow.jpg"
                  alt="Bennie the Cat in Whiskerly Woods"
                  className="h-full w-full object-cover"
                />
              </div>
              <span className="mt-3 rounded-full bg-[#8ce02c] px-4 py-1 text-xs font-extrabold text-[#142582] uppercase">
                Tap Bennie to Read!
              </span>
            </button>

            {/* Giant Circular Button 2: PLAY */}
            <button
              onClick={() => onNavigate("play")}
              className="group flex h-44 w-44 flex-col items-center justify-center rounded-full bg-[#ffe436] text-[#142582] shadow-[0_16px_36px_-10px_rgba(0,0,0,0.45)] ring-[12px] ring-[#f26a2e] transition hover:scale-105 sm:h-52 sm:w-52"
            >
              <Gamepad2 className="h-14 w-14 text-[#2856d6] transition group-hover:scale-110 sm:h-16 sm:w-16" />
              <span className="mt-2 font-display text-2xl font-extrabold tracking-wide uppercase">
                GAMES
              </span>
            </button>
          </div>
        </section>

        {/* PBS KIDS signature colorful horizontal show/book card carousel */}
        <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex gap-4 overflow-x-auto pb-3">
            {/* Green "ALL BOOKS" tile */}
            <button
              onClick={() => onNavigate("stories")}
              className="flex w-36 shrink-0 flex-col items-center justify-center rounded-2xl bg-[#00a651] p-4 text-center text-white shadow-md transition hover:-translate-y-1"
            >
              <BookOpen className="h-12 w-12" />
              <span className="mt-3 font-display text-xl leading-tight font-extrabold uppercase">
                ALL BOOKS
              </span>
              <span className="mt-1 text-xs font-bold text-white/90">250 Stories</span>
            </button>

            {HOME_FEATURED_BOOKS.map((book) => (
              <button
                key={book.id}
                onClick={() => onNavigate("stories", book.id)}
                className={`group flex w-40 shrink-0 flex-col justify-between overflow-hidden rounded-2xl ${book.color} p-2.5 text-center text-white shadow-md transition hover:-translate-y-1`}
              >
                <div className="font-display text-sm leading-tight font-extrabold drop-shadow-xs">
                  {book.title}
                </div>
                <img
                  src={book.cover}
                  alt={book.title}
                  className="mt-2 aspect-[4/3] w-full rounded-xl object-cover ring-2 ring-white/70 transition group-hover:scale-105"
                />
              </button>
            ))}
          </div>

          {/* Quick PBS KIDS lower row for Sing, Map, Shop, Club */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Sing With Bennie", tab: "sing" as AppTab, bg: "bg-[#7c4dff]", icon: Music },
              { label: "4-Season Map", tab: "atlas" as AppTab, bg: "bg-[#00a651]", icon: Compass },
              { label: "Bennie Bookshop", tab: "shop" as AppTab, bg: "bg-[#f26a2e]", icon: ShoppingBag },
              { label: "Little Paws Club", tab: "club" as AppTab, bg: "bg-[#2f96eb]", icon: Crown },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  onClick={() => onNavigate(item.tab)}
                  className={`flex items-center gap-3 rounded-2xl ${item.bg} px-5 py-4 text-left text-white shadow-sm transition hover:-translate-y-0.5`}
                >
                  <Icon className="h-7 w-7 shrink-0" />
                  <span className="font-display text-lg font-extrabold">{item.label}</span>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  // =========================================================================
  // STYLE 3: PETE THE CAT — Bold sunny yellow Featured Book hero + crisp white Discover Stories
  // =========================================================================
  if (siteStyle === "petethecat") {
    return (
      <div className="page-fade bg-white">
        {/* Pete the Cat signature bright solid yellow Featured Book hero */}
        <section className="bg-[#ffe100] py-10 sm:py-12">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="space-y-4 lg:col-span-5">
              <span className="block font-display text-2xl font-extrabold tracking-wide text-[#009be8] uppercase">
                NEW
              </span>
              <h1 className="font-display text-4xl leading-[1.1] font-extrabold text-[#b84312] sm:text-5xl">
                Bennie the Cat is ready for a 24-page adventure!
              </h1>
              <p className="text-base font-bold text-[#5c3d1e]">
                Open full watercolor storybooks with Read Aloud, Blue Bow feelings, and Whiskerly
                Woods trail maps.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  onClick={() => onNavigate("stories", "book-1")}
                  className="inline-flex items-center gap-2 rounded-md bg-[#00a8e8] px-7 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#008bc2]"
                >
                  Read More
                </button>
                <button
                  onClick={() => onNavigate("stories")}
                  className="inline-flex items-center gap-2 rounded-md bg-[#5aa81c] px-6 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#498f13]"
                >
                  All 250 Books
                </button>
              </div>
            </div>

            {/* Big book cover + companion spread side by side like petethecatbooks.com */}
            <div className="grid grid-cols-12 items-center gap-0 overflow-hidden rounded-2xl shadow-xl lg:col-span-7">
              <button
                onClick={() => onNavigate("stories", "book-1")}
                className="group col-span-6 overflow-hidden bg-white"
              >
                <img
                  src="/art/bennie-lost-toy-cover.jpg"
                  alt="Bennie and the Lost Toy cover"
                  className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </button>
              <div className="col-span-6 overflow-hidden bg-[#d8f3c6]">
                <img
                  src="/art/bennie-garden-friends.jpg"
                  alt="Bennie and friends in Whiskerly Woods"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Pete the Cat signature centered "DISCOVER STORIES" section */}
        <section className="mx-auto max-w-6xl px-4 py-12 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-extrabold tracking-wide text-[#5aa81c] uppercase sm:text-4xl">
            DISCOVER STORIES
          </h2>
          <p className="mt-1.5 text-base font-semibold text-[#5c4330]">
            Find the latest Bennie the Cat 24-page storybooks.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
            {HOME_FEATURED_BOOKS.map((book) => (
              <button
                key={book.id}
                onClick={() => onNavigate("stories", book.id)}
                className="group flex flex-col items-center text-center transition hover:-translate-y-1"
              >
                <div className="w-full overflow-hidden rounded-2xl border-4 border-[#e8f4ff] bg-white shadow-md">
                  <img
                    src={book.cover}
                    alt={book.title}
                    className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <span className="mt-2.5 font-display text-sm font-extrabold text-[#1959b8] group-hover:text-[#f26a2e]">
                  {book.title}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => onNavigate("stories")}
              className="rounded-full bg-[#1959b8] px-7 py-3 text-sm font-extrabold text-white hover:bg-[#134694]"
            >
              Browse All 250 Books →
            </button>
            <button
              onClick={() => onNavigate("play")}
              className="rounded-full bg-[#5aa81c] px-7 py-3 text-sm font-extrabold text-white hover:bg-[#498f13]"
            >
              Play &amp; Printables
            </button>
            <button
              onClick={() => onNavigate("shop")}
              className="rounded-full bg-[#f26a2e] px-7 py-3 text-sm font-extrabold text-white hover:bg-[#dc561b]"
            >
              Visit Bookshop
            </button>
          </div>
        </section>
      </div>
    );
  }

  // =========================================================================
  // STYLE 4: DR. SEUSS — Full-bleed bold cyan hero + edge-to-edge 3-column visual bento tiles
  // =========================================================================
  if (siteStyle === "drseuss") {
    return (
      <div className="page-fade bg-white">
        {/* Full-bleed edge-to-edge cinematic banner */}
        <section className="mx-auto max-w-6xl px-4 pt-5 sm:px-6 lg:px-8">
          <div className="grid overflow-hidden rounded-3xl bg-gradient-to-r from-[#24c6f5] via-[#3bd2fa] to-[#1ab5e8] shadow-lg md:grid-cols-12">
            <div className="md:col-span-6">
              <img
                src="/art/bennie-meadow-rainbow.jpg"
                alt="Bennie the Cat in Whiskerly Woods"
                className="h-full max-h-[380px] w-full object-cover"
              />
            </div>
            <div className="flex flex-col items-center justify-center p-8 text-center text-white md:col-span-6">
              <span className="text-xs font-extrabold tracking-widest uppercase">
                24-Page Illustrated Storybooks
              </span>
              <h1 className="mt-2 font-display text-5xl leading-[0.95] font-extrabold tracking-tight drop-shadow-[0_4px_0_rgba(16,86,138,0.35)] sm:text-6xl">
                BENNIE
                <span className="block text-[#ffe45e]">THE CAT</span>
              </h1>
              <button
                onClick={() => onNavigate("stories", "book-1")}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#f26a2e] px-8 py-3.5 text-sm font-extrabold text-white shadow-md transition hover:scale-105 hover:bg-[#dc561b]"
              >
                <BookOpen className="h-4 w-4" />
                Read Now
              </button>
            </div>
          </div>

          {/* Dr. Seuss signature 3-column visual bento tiles */}
          <div className="mt-5 grid gap-5 pb-12 md:grid-cols-3">
            <button
              onClick={() => onNavigate("stories")}
              className="group relative h-64 overflow-hidden rounded-3xl text-left shadow-md"
            >
              <img
                src="/art/bennie-lost-toy-cover.jpg"
                alt="24-Page Books"
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#182230]/80 via-[#182230]/20 to-transparent" />
              <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between">
                <div>
                  <div className="font-display text-2xl font-extrabold text-white">24-Page Books</div>
                  <div className="text-xs font-bold text-white/90">All 250 Whiskerly Woods stories</div>
                </div>
                <span className="rounded-full bg-white px-4 py-1.5 text-xs font-extrabold text-[#2d1e12]">
                  Read
                </span>
              </div>
            </button>

            <button
              onClick={() => onNavigate("play")}
              className="group flex h-64 flex-col items-center justify-center rounded-3xl bg-[#fff3d6] p-6 text-center shadow-md transition hover:-translate-y-0.5"
            >
              <Sparkles className="h-10 w-10 text-[#f26a2e]" />
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#c84d18]">
                Play &amp; Learn
              </h2>
              <p className="mt-1 text-sm font-bold text-[#6b4f39]">
                Blue Bow feelings, coloring, songs &amp; phonics!
              </p>
              <span className="mt-4 rounded-full bg-[#f26a2e] px-6 py-2 text-xs font-extrabold text-white">
                Play Now
              </span>
            </button>

            <button
              onClick={() => onNavigate("atlas")}
              className="group relative h-64 overflow-hidden rounded-3xl text-left shadow-md"
            >
              <img
                src="/art/bennie-woodland-tree-friends.jpg"
                alt="Whiskerly Woods World Map"
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#182230]/80 via-[#182230]/20 to-transparent" />
              <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between">
                <div>
                  <div className="font-display text-2xl font-extrabold text-white">4-Season Map</div>
                  <div className="text-xs font-bold text-white/90">52 landmarks &amp; 37 friends</div>
                </div>
                <span className="rounded-full bg-white px-4 py-1.5 text-xs font-extrabold text-[#2d1e12]">
                  Explore
                </span>
              </div>
            </button>

            {/* Second row of 3 bold tiles: Featured Books + Shop + About */}
            {SHOP_DIGITAL_PRODUCTS.map((product) => (
              <div
                key={product.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-[#f0e0c4] bg-[#fffdf8] shadow-xs"
              >
                <img
                  src={product.art}
                  alt={product.title}
                  className="aspect-[16/9] w-full object-cover"
                />
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#2d1e12]">
                      {product.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#5c4330]">{product.description}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-display text-lg font-extrabold text-[#2d1e12]">
                      {product.priceLabel}
                    </span>
                    <button
                      onClick={() => {
                        addToCart(product.stripeProductId);
                        onOpenCart?.();
                      }}
                      className="rounded-full bg-[#f26a2e] px-4 py-1.5 text-xs font-extrabold text-white hover:bg-[#dc561b]"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  // =========================================================================
  // STYLE 5: STORYLINE ONLINE — Pure crisp white library with horizontal book-cover rows
  // =========================================================================
  return (
    <div className="page-fade bg-white py-6 sm:py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Compact dark featured-story banner + Search bar (just like storylineonline.net) */}
        <div className="flex flex-col items-center justify-between gap-4 rounded-2xl bg-[#182230] px-6 py-4 text-white sm:flex-row">
          <div className="flex items-center gap-4">
            <img
              src="/art/bennie-lost-toy-cover.jpg"
              alt="Bennie and the Lost Toy"
              className="h-14 w-14 rounded-lg object-cover ring-2 ring-[#ffd84d]"
            />
            <div>
              <div className="font-display text-xl font-extrabold tracking-wide text-[#ffd84d] uppercase">
                BENNIE AND THE LOST TOY
              </div>
              <div className="text-xs font-semibold text-white/85">
                24-Page Illustrated Read-Along · Written by Josie M. Morris
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#6b7280]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search books..."
                aria-label="Search Bennie the Cat books"
                className="w-52 rounded-lg bg-white py-2 pr-3 pl-9 text-sm font-semibold text-[#182230] placeholder-[#6b7280] focus:outline-none"
              />
            </div>
            <button
              onClick={() => onNavigate("stories", "book-1")}
              className="rounded-lg bg-[#2bb6a8] px-4 py-2 text-xs font-extrabold tracking-wide text-white uppercase hover:bg-[#229a8e]"
            >
              Read Story →
            </button>
          </div>
        </div>

        {/* Row 1: FEATURED 24-PAGE BOOKS */}
        <div className="mt-8">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-extrabold tracking-wide text-[#1a9ba8] uppercase">
              Featured 24-Page Books
            </h2>
            <button
              onClick={() => onNavigate("stories")}
              className="text-xs font-extrabold text-[#2f96eb] uppercase hover:underline"
            >
              View All 250 →
            </button>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {filteredFeatured.map((book) => (
              <button
                key={book.id}
                onClick={() => onNavigate("stories", book.id)}
                className="group overflow-hidden rounded-xl border border-[#e5e7eb] bg-white text-left shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <img
                  src={book.cover}
                  alt={book.title}
                  className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="p-2.5">
                  <div className="line-clamp-2 text-xs font-extrabold text-[#1f2937] group-hover:text-[#1a9ba8]">
                    {book.title}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Row 2: VOLUME 1 · FOUNDATIONS OF FEELINGS (Horizontal scrollable strip) */}
        <div className="mt-9">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-extrabold tracking-wide text-[#1a9ba8] uppercase">
              Volume 1 · Foundations of Feelings
            </h2>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollRow("left")}
                aria-label="Scroll books left"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#d1d5db] bg-white text-[#374151] hover:bg-[#f3f4f6]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRow("right")}
                aria-label="Scroll books right"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#d1d5db] bg-white text-[#374151] hover:bg-[#f3f4f6]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div ref={rowRef} className="mt-3 flex gap-4 overflow-x-auto pb-3">
            {filteredVolumeOne.map((book) => (
              <button
                key={book.id}
                onClick={() => onNavigate("stories", book.id)}
                className="group w-44 shrink-0 overflow-hidden rounded-xl border border-[#e5e7eb] bg-white text-left shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <img
                  src={book.cover}
                  alt={book.title}
                  className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="p-2.5">
                  <div className="line-clamp-2 text-xs font-extrabold text-[#1f2937] group-hover:text-[#1a9ba8]">
                    {book.title}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Row 3: EXPLORE ACTIVITIES & DIGITAL PACKS */}
        <div className="mt-9">
          <h2 className="font-display text-lg font-extrabold tracking-wide text-[#1a9ba8] uppercase">
            Explore Whiskerly Woods &amp; Digital Packs
          </h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <button
              onClick={() => onNavigate("play")}
              className="flex items-center gap-3 rounded-xl border border-[#e5e7eb] bg-[#f9fafb] p-4 text-left hover:border-[#1a9ba8]"
            >
              <Heart className="h-6 w-6 shrink-0 text-[#f26a2e]" />
              <div>
                <div className="text-sm font-extrabold text-[#1f2937]">Kids Playroom</div>
                <div className="text-xs text-[#6b7280]">Feelings, art &amp; printables</div>
              </div>
            </button>
            <button
              onClick={() => onNavigate("atlas")}
              className="flex items-center gap-3 rounded-xl border border-[#e5e7eb] bg-[#f9fafb] p-4 text-left hover:border-[#1a9ba8]"
            >
              <Compass className="h-6 w-6 shrink-0 text-[#2f9e5b]" />
              <div>
                <div className="text-sm font-extrabold text-[#1f2937]">4-Season Atlas</div>
                <div className="text-xs text-[#6b7280]">52 landmarks &amp; homes</div>
              </div>
            </button>
            <button
              onClick={() => onNavigate("shop")}
              className="flex items-center gap-3 rounded-xl border border-[#e5e7eb] bg-[#f9fafb] p-4 text-left hover:border-[#1a9ba8]"
            >
              <ShoppingBag className="h-6 w-6 shrink-0 text-[#2f96eb]" />
              <div>
                <div className="text-sm font-extrabold text-[#1f2937]">Bookshop ($9.99)</div>
                <div className="text-xs text-[#6b7280]">Instant digital bundles</div>
              </div>
            </button>
            <button
              onClick={() => onNavigate("about")}
              className="flex items-center gap-3 rounded-xl border border-[#e5e7eb] bg-[#f9fafb] p-4 text-left hover:border-[#1a9ba8]"
            >
              <UserRound className="h-6 w-6 shrink-0 text-[#6d3fc0]" />
              <div>
                <div className="text-sm font-extrabold text-[#1f2937]">About Josie</div>
                <div className="text-xs text-[#6b7280]">Creator &amp; kid-safe promise</div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
