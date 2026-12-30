import {
  ArrowRight,
  BookOpen,
  Compass,
  Crown,
  Heart,
  ShoppingBag,
  Sparkles,
  UserRound,
} from "lucide-react";
import { addToCart, SHOP_DIGITAL_PRODUCTS } from "../utils/commerceStore";
import type { AppTab } from "./Navbar";
import type { PrintableKind } from "./PrintablesStudio";

interface HomeHubProps {
  onNavigate: (tab: AppTab, storyId?: string, printableKind?: PrintableKind) => void;
  onOpenCart?: () => void;
}

const HOME_FEATURED_BOOKS = [
  {
    id: "book-1",
    title: "Bennie and the Lost Toy",
    cover: "/art/bennie-lost-toy-cover.jpg",
  },
  {
    id: "book-2",
    title: "Bennie's Big Adventure",
    cover: "/art/bennie-garden-friends.jpg",
  },
  {
    id: "book-3",
    title: "Bennie's Surprise Party",
    cover: "/art/bennie-surprise-party.jpg",
  },
  {
    id: "book-4",
    title: "Bennie's Sad Day",
    cover: "/art/bennie-rainbow-mural.jpg",
  },
  {
    id: "book-5",
    title: "Bennie's Brave Day",
    cover: "/art/bennie-campfire-party.jpg",
  },
  {
    id: "book-6",
    title: "Bennie's Weird Day!",
    cover: "/art/bennie-sparkle-bear-hug.jpg",
  },
];

export function HomeHub({ onNavigate, onOpenCart }: HomeHubProps) {
  return (
    <div className="page-fade">
      {/* HERO — Clean, welcoming storybook hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#fff5c8] via-[#fffdf4] to-[#ffffff]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-[#bde5ff]/35 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="space-y-4 lg:col-span-6">
            <h1 className="font-display text-4xl leading-[1.1] font-bold text-[#2d1e12] sm:text-5xl">
              Welcome to{" "}
              <span className="text-[#2f96eb]">Bennie the Cat</span>.
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-[#5c4330] sm:text-lg">
              Read full 24-page illustrated storybooks, play gentle learning games, and explore
              Whiskerly Woods — created by Josie M. Morris.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={() => onNavigate("stories", "book-1")}
                className="inline-flex items-center gap-2 rounded-full bg-[#f26a2e] px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_12px_26px_-10px_rgba(242,106,46,0.7)] transition hover:-translate-y-0.5 hover:bg-[#df591e]"
              >
                <BookOpen className="h-4 w-4" />
                Start Reading
              </button>
              <button
                onClick={() => onNavigate("stories")}
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#2f96eb] bg-white px-6 py-3.5 text-sm font-extrabold text-[#1e78c8] transition hover:-translate-y-0.5 hover:bg-[#eef7ff]"
              >
                Browse All Books
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="art-plate overflow-hidden rounded-[2rem] border-4 border-white bg-white">
              <img
                src="/art/bennie-meadow-rainbow.jpg"
                alt="Bennie the Cat smiling under a hand-painted watercolor rainbow"
                className="max-h-[340px] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED 24-PAGE BOOKS — Immediate visual bookshelf */}
      <section className="border-t border-[#f3e6cf] bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#2d1e12] sm:text-3xl">
                Featured 24-Page Books
              </h2>
              <p className="mt-1 text-sm text-[#5c4330]">
                Click any book cover to open all 24 illustrated pages with Read Aloud and Trail Maps.
              </p>
            </div>
            <button
              onClick={() => onNavigate("stories")}
              className="inline-flex items-center gap-1.5 self-start text-sm font-extrabold text-[#f26a2e] transition hover:text-[#d45218] sm:self-auto"
            >
              See All Books
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {HOME_FEATURED_BOOKS.map((book) => (
              <button
                key={book.id}
                onClick={() => onNavigate("stories", book.id)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#f0e0c4] bg-[#fffdf8] text-left shadow-xs transition hover:-translate-y-1 hover:border-[#f26a2e] hover:shadow-md"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-[#fff6df]">
                  <img
                    src={book.cover}
                    alt={book.title}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <span className="absolute right-2 bottom-2 rounded-full bg-[#2d1e12]/80 px-2 py-0.5 text-[10px] font-extrabold text-white">
                    24 Pages
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-3">
                  <h3 className="font-display text-sm leading-snug font-bold text-[#2d1e12] group-hover:text-[#f26a2e]">
                    {book.title}
                  </h3>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-extrabold text-[#2f96eb]">
                    Read Now
                    <ArrowRight className="h-3 w-3 transition group-hover:translate-x-0.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* EXPLORE WHISKERLY WOODS — 3 Simple Doors */}
      <section className="border-t border-[#f3e6cf] bg-[#fffaf0] py-12 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#2d1e12] sm:text-3xl">
            Explore Whiskerly Woods
          </h2>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <button
              onClick={() => onNavigate("play")}
              className="group overflow-hidden rounded-3xl border border-[#cde8ff] bg-white text-left shadow-xs transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#eef7ff]">
                <img
                  src="/art/bennie-rainbow-mural.jpg"
                  alt="Play, feelings, and music with Bennie"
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
                <p className="mt-1 text-sm text-[#5c4330]">
                  Blue Bow feelings check-in, calm breathing, painting pad, Sing With Bennie, and
                  free printables.
                </p>
              </div>
            </button>

            <button
              onClick={() => onNavigate("atlas")}
              className="group overflow-hidden rounded-3xl border border-[#c8ebd4] bg-white text-left shadow-xs transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#eefbf3]">
                <img
                  src="/art/bennie-woodland-tree-friends.jpg"
                  alt="Whiskerly Woods interactive 4-season map"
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
                <p className="mt-1 text-sm text-[#5c4330]">
                  Explore Spring, Summer, Autumn, and Snuggle Season, visit character homes, and
                  meet all 37 friends.
                </p>
              </div>
            </button>

            <button
              onClick={() => onNavigate("phonics")}
              className="group overflow-hidden rounded-3xl border border-[#f5d5be] bg-white text-left shadow-xs transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#fff4ec]">
                <img
                  src="/art/bennie-hello-friend.jpg"
                  alt="Phonics and sight-word games with Bennie"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#d9531e]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Early Reading
                </div>
                <h3 className="mt-1 font-display text-xl font-bold text-[#2d1e12]">
                  Phonics &amp; Sight Words
                </h3>
                <p className="mt-1 text-sm text-[#5c4330]">
                  Tap glowing sound tiles, blend early-reader words, and collect reading stars.
                </p>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* OFFICIAL SHOP — Clean 3-pack row */}
      <section className="border-t border-[#f3e6cf] bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#2d1e12] sm:text-3xl">
                Bennie&apos;s Bookshop
              </h2>
              <p className="mt-1 text-sm text-[#5c4330]">
                Instant-download digital bundles ($9.99 each) delivered automatically after checkout.
              </p>
            </div>
            <button
              onClick={() => onNavigate("shop")}
              className="inline-flex items-center gap-1.5 self-start text-sm font-extrabold text-[#2f96eb] transition hover:text-[#1c73bd] sm:self-auto"
            >
              Visit Full Shop
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-3">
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

      {/* LITTLE PAWS CLUB & ABOUT JOSIE — Simple 2-column footer band */}
      <section className="border-t border-[#f3e6cf] bg-[#fff9ec] py-12">
        <div className="mx-auto grid max-w-6xl gap-5 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="flex flex-col justify-between rounded-3xl border border-[#e3d4ff] bg-white p-6 shadow-xs">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#6d3fc0]">
                <Crown className="h-3.5 w-3.5" />
                Little Paws Club
              </div>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-[#2d1e12]">
                Family Hub &amp; Book Tracker
              </h3>
              <p className="mt-1.5 text-sm text-[#5c4330]">
                Join free for printable gifts, access your PDF downloads anytime, and track your
                family&apos;s Whiskerly Woods collection.
              </p>
            </div>
            <div className="mt-5">
              <button
                onClick={() => onNavigate("club")}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#6d3fc0] px-5 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#582ea6]"
              >
                Open Little Paws Club
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-[#c8ebd4] bg-white p-6 shadow-xs">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#287d43]">
                <UserRound className="h-3.5 w-3.5" />
                About the Creator
              </div>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-[#2d1e12]">
                Created by Josie M. Morris
              </h3>
              <p className="mt-1.5 text-sm text-[#5c4330]">
                Read the story behind Bennie the Cat Media Co., the Magical Blue Bow emotional
                learning system, and our kid-safe, ad-free promise.
              </p>
            </div>
            <div className="mt-5">
              <button
                onClick={() => onNavigate("about")}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#287d43] px-5 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#1f6635]"
              >
                About Josie
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
