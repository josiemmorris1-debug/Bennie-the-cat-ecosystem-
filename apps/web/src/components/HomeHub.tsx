import {
  ArrowRight,
  BookOpen,
  Compass,
  Crown,
  Heart,
  Library,
  Music,
  Printer,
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

export function HomeHub({ onNavigate, onOpenCart }: HomeHubProps) {
  const quickJumpSections = [
    { id: "section-stories", label: "1. Stories", tone: "bg-[#ffefe6] text-[#c84d18]" },
    { id: "section-play", label: "2. Play & Music", tone: "bg-[#e7f4ff] text-[#1e78c8]" },
    { id: "section-world", label: "3. Whiskerly Woods", tone: "bg-[#e9f8ee] text-[#287d43]" },
    { id: "section-shop", label: "4. Bookshop", tone: "bg-[#fff4cc] text-[#9b5b00]" },
    { id: "section-club", label: "5. Little Paws Club", tone: "bg-[#f3ebff] text-[#6d3fc0]" },
    { id: "section-about", label: "6. About Josie", tone: "bg-[#ecfaf1] text-[#287d43]" },
  ];

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    if (!el.hasAttribute("tabindex")) {
      el.setAttribute("tabindex", "-1");
    }
    el.focus({ preventScroll: true });
  };

  return (
    <div className="page-fade">
      {/* HERO — Bright sunlit golden-sky watercolor welcome */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#fff5c8] via-[#fffdf4] to-[#ffffff]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-[#bde5ff]/35 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
          <div className="space-y-5 lg:col-span-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#bfe2ff] bg-white px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#1e78c8] shadow-2xs">
              <Sparkles className="h-3.5 w-3.5 text-[#f26a2e]" />
              Welcome to Whiskerly Woods
            </p>

            <h1 className="font-display text-4xl leading-[1.1] font-bold text-[#2d1e12] sm:text-5xl lg:text-[3.25rem]">
              Read, play, and grow with{" "}
              <span className="text-[#2f96eb]">Bennie the Cat</span>.
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-[#5c4330] sm:text-lg">
              A bright, cheerful storybook world by Josie M. Morris — with every activity, story,
              map, shop item, and family club feature organized in its own cozy section.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={() => onNavigate("stories", "book-001-lost-toy")}
                className="inline-flex items-center gap-2 rounded-full bg-[#f26a2e] px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_12px_26px_-10px_rgba(242,106,46,0.75)] transition hover:-translate-y-0.5 hover:bg-[#df591e]"
              >
                <BookOpen className="h-4 w-4" />
                Start Reading With Bennie
              </button>
              <button
                onClick={() => onNavigate("shop")}
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#2f96eb] bg-white px-6 py-3.5 text-sm font-extrabold text-[#1e78c8] transition hover:-translate-y-0.5 hover:bg-[#eef7ff]"
              >
                <ShoppingBag className="h-4 w-4 text-[#2f96eb]" />
                Visit Bookshop
              </button>
            </div>

            {/* Section Jump Pills */}
            <div className="pt-2">
              <div className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-[#8a6544]">
                Jump Straight To Any Section:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {quickJumpSections.map((sec) => (
                  <button
                    key={sec.id}
                    onClick={() => scrollToSection(sec.id)}
                    className={`rounded-full px-3 py-1 text-xs font-extrabold transition hover:opacity-85 ${sec.tone}`}
                  >
                    {sec.label}
                  </button>
                ))}
              </div>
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

      {/* SECTION 1 — STORIES & READING */}
      <section
        id="section-stories"
        className="scroll-mt-20 border-t border-[#f3e3d3] bg-gradient-to-b from-[#fff8f2] to-[#ffffff] py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ffefe6] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#c84d18]">
                <BookOpen className="h-3.5 w-3.5" />
                Section 1 · Stories &amp; Reading
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#2d1e12] sm:text-4xl">
                Read-Along Storybooks &amp; Phonics
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-[#5c4330]">
                Listen to narrated watercolor storybooks, tap glowing sight words, and practice
                early reading sounds.
              </p>
            </div>
            <button
              onClick={() => onNavigate("stories", "book-001-lost-toy")}
              className="inline-flex items-center gap-1.5 self-start rounded-full bg-[#f26a2e] px-5 py-2.5 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#dc561b] sm:self-auto"
            >
              Open Stories Section
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <button
              onClick={() => onNavigate("stories", "book-001-lost-toy")}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#f2dfd0] bg-white p-4 text-left shadow-2xs transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative overflow-hidden rounded-2xl bg-[#fffdf7]">
                <img
                  src="/art/bennie-lost-toy-cover.jpg"
                  alt="Bennie and the Lost Toy cover"
                  className="aspect-[4/3] w-full object-contain transition duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute right-2 bottom-2 rounded-full bg-[#2d1e12]/85 px-2.5 py-0.5 text-[11px] font-extrabold text-white">
                  24 Pages
                </span>
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-[#2d1e12] group-hover:text-[#d9531e]">
                Bennie and the Lost Toy
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#5c4330]">
                Open the full 24-page interactive book — Main Story, Bennie&apos;s Paws Pages, 3
                Mini Tales, and 5 Whiskerly Woods Trail Maps.
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-extrabold text-[#f26a2e]">
                Open 24-Page Book <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>

            <button
              onClick={() => onNavigate("stories", "book-002-surprise-party")}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#f2dfd0] bg-white p-4 text-left shadow-2xs transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative overflow-hidden rounded-2xl bg-[#fffdf7]">
                <img
                  src="/art/bennie-surprise-party.jpg"
                  alt="Bennie and the Surprise Party watercolor art"
                  className="aspect-[4/3] w-full object-contain transition duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute right-2 bottom-2 rounded-full bg-[#2d1e12]/85 px-2.5 py-0.5 text-[11px] font-extrabold text-white">
                  24 Pages
                </span>
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-[#2d1e12] group-hover:text-[#d9531e]">
                Bennie and the Surprise Party
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#5c4330]">
                Read all 24 text-over-art pages with Bennie&apos;s siblings, woodland friends,
                interactive sight words, and route maps.
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-extrabold text-[#f26a2e]">
                Open 24-Page Book <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>

            <button
              onClick={() => onNavigate("phonics")}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#f2dfd0] bg-white p-4 text-left shadow-2xs transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="overflow-hidden rounded-2xl bg-[#fffdf7]">
                <img
                  src="/art/bennie-hello-friend.jpg"
                  alt="Bennie Phonics and Sight Words"
                  className="aspect-[4/3] w-full object-contain transition duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-[#2d1e12] group-hover:text-[#d9531e]">
                Phonics &amp; Sight-Word Wall
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#5c4330]">
                Tap sound tiles, blend early-reader words, and collect reading stars.
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-extrabold text-[#f26a2e]">
                Play Phonics <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 2 — KIDS PLAY, MUSIC & CRAFTS */}
      <section
        id="section-play"
        className="scroll-mt-20 border-t border-[#dff0fc] bg-gradient-to-b from-[#f3faff] to-[#ffffff] py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e3f3ff] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#1e78c8]">
                <Heart className="h-3.5 w-3.5" />
                Section 2 · Kids Play, Music &amp; Crafts
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#2d1e12] sm:text-4xl">
                Feelings, Games, Music &amp; Printables
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-[#5c4330]">
                A gentle interactive playroom for emotional learning, coloring, singing, and
                printable keepsakes.
              </p>
            </div>
            <button
              onClick={() => onNavigate("play")}
              className="inline-flex items-center gap-1.5 self-start rounded-full bg-[#2f96eb] px-5 py-2.5 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#1f80d4] sm:self-auto"
            >
              Open Play Section
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <button
              onClick={() => onNavigate("play")}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#dcecfc] bg-white p-4 text-left shadow-2xs transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="overflow-hidden rounded-2xl bg-[#fffdf7]">
                <img
                  src="/art/bennie-rainbow-mural.jpg"
                  alt="Bennie painting a rainbow"
                  className="aspect-[4/3] w-full object-contain transition duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4 flex items-center gap-2 text-[#1e78c8]">
                <Heart className="h-4 w-4" />
                <span className="text-[11px] font-extrabold uppercase">Feelings &amp; Games</span>
              </div>
              <h3 className="mt-1 font-display text-xl font-bold text-[#2d1e12]">
                Play &amp; Feelings Playground
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#5c4330]">
                Blue Bow feelings check-in, calm breathing bubble, watercolor painting pad, memory
                match, and sticker book.
              </p>
            </button>

            <button
              onClick={() => onNavigate("sing")}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#dcecfc] bg-white p-4 text-left shadow-2xs transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="overflow-hidden rounded-2xl bg-[#fffdf7]">
                <img
                  src="/art/bennie-campfire-party.jpg"
                  alt="Sing With Bennie campfire party"
                  className="aspect-[4/3] w-full object-contain transition duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4 flex items-center gap-2 text-[#6d3fc0]">
                <Music className="h-4 w-4" />
                <span className="text-[11px] font-extrabold uppercase">Music House</span>
              </div>
              <h3 className="mt-1 font-display text-xl font-bold text-[#2d1e12]">
                Sing With Bennie
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#5c4330]">
                Play cheerful melodies, tap rhythm pads, and sing along with Maestro Melody.
              </p>
            </button>

            <button
              onClick={() => onNavigate("printables", undefined, "bookplate")}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#dcecfc] bg-white p-4 text-left shadow-2xs transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="overflow-hidden rounded-2xl bg-[#fffdf7]">
                <img
                  src="/art/bennie-rainbow-crayons.jpg"
                  alt="Free Printables Studio"
                  className="aspect-[4/3] w-full object-contain transition duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4 flex items-center gap-2 text-[#287d43]">
                <Printer className="h-4 w-4" />
                <span className="text-[11px] font-extrabold uppercase">Free Printables</span>
              </div>
              <h3 className="mt-1 font-display text-xl font-bold text-[#2d1e12]">
                Printables &amp; Coloring Studio
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#5c4330]">
                Print Whiskerly Woods maps, sight-word flashcards, bookplates, and Young Reader
                Passports.
              </p>
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 3 — EXPLORE WHISKERLY WOODS */}
      <section
        id="section-world"
        className="scroll-mt-20 border-t border-[#d8efe0] bg-gradient-to-b from-[#f3fbf6] to-[#ffffff] py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e5f7eb] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#287d43]">
                <Compass className="h-3.5 w-3.5" />
                Section 3 · Whiskerly Woods World
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#2d1e12] sm:text-4xl">
                4-Season World Atlas &amp; Character Bible
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-[#5c4330]">
                Switch between Spring, Summer, Autumn, and Snuggle Season, visit character homes,
                and meet all 37 woodland friends.
              </p>
            </div>
            <button
              onClick={() => onNavigate("atlas")}
              className="inline-flex items-center gap-1.5 self-start rounded-full bg-[#2f9d57] px-5 py-2.5 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#258347] sm:self-auto"
            >
              Explore World Section
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <button
              onClick={() => onNavigate("atlas")}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#d6ecd9] bg-white p-5 text-left shadow-2xs transition hover:-translate-y-1 hover:shadow-md sm:flex-row sm:items-center sm:gap-5"
            >
              <img
                src="/art/bennie-woodland-tree-friends.jpg"
                alt="Whiskerly Woods 4-Season World Atlas"
                className="aspect-[4/3] w-full rounded-2xl object-cover sm:w-44"
              />
              <div className="mt-4 sm:mt-0">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#287d43]">
                  <Compass className="h-4 w-4" />
                  52 LANDMARKS · 4 SEASONS
                </div>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#2d1e12]">
                  Interactive 4-Season Atlas
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5c4330]">
                  Visit Bennie&apos;s Blue Bow Cottage, Moonlight Lake, and character homes in
                  Spring, Summer, Autumn, and snowy Snuggle Season.
                </p>
              </div>
            </button>

            <button
              onClick={() => onNavigate("bible")}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#d6ecd9] bg-white p-5 text-left shadow-2xs transition hover:-translate-y-1 hover:shadow-md sm:flex-row sm:items-center sm:gap-5"
            >
              <img
                src="/art/bennie-big-feelings.jpg"
                alt="Bennie World Bible and Characters"
                className="aspect-[4/3] w-full rounded-2xl object-cover sm:w-44"
              />
              <div className="mt-4 sm:mt-0">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1e78c8]">
                  <Library className="h-4 w-4" />
                  37 CHARACTERS · BLUE BOW SYSTEM
                </div>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#2d1e12]">
                  Meet the Characters &amp; World Bible
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5c4330]">
                  Discover Bennie&apos;s 4 siblings, 18 animal friends, and all 25 gentle emotional
                  learning themes.
                </p>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 4 — OFFICIAL BENNIE BOOKSHOP */}
      <section
        id="section-shop"
        className="scroll-mt-20 border-t border-[#f5e3b8] bg-gradient-to-b from-[#fffbf0] to-[#ffffff] py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff1c2] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#9b5b00]">
                <ShoppingBag className="h-3.5 w-3.5" />
                Section 4 · Official Bennie Bookshop
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#2d1e12] sm:text-4xl">
                Instant-Download Digital Packs ($9.99)
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-[#5c4330]">
                Add any pack to your unified cart for one easy Stripe Checkout and instant PDF
                download right after payment.
              </p>
            </div>
            <button
              onClick={() => onNavigate("shop")}
              className="inline-flex items-center gap-1.5 self-start rounded-full bg-[#f26a2e] px-5 py-2.5 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#dc561b] sm:self-auto"
            >
              Open Full Bookshop
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {SHOP_DIGITAL_PRODUCTS.map((product) => (
              <div
                key={product.id}
                className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#f0e2c6] bg-white shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  <div className="h-40 w-full overflow-hidden border-b border-[#f5ebd6] bg-[#fffdf7] p-2">
                    <img
                      src={product.art}
                      alt={product.title}
                      className="h-full w-full rounded-2xl object-contain"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-xl font-bold text-[#2d1e12]">
                      {product.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5c4330]">
                      {product.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-[#f5ebd6] bg-[#fffdf7] px-5 py-3.5">
                  <span className="font-display text-xl font-extrabold text-[#2d1e12]">
                    {product.priceLabel}
                  </span>
                  <button
                    onClick={() => {
                      addToCart(product.stripeProductId, 1);
                      onOpenCart?.();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#f26a2e] px-4 py-2 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#dc561b]"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — BENNIE'S LITTLE PAWS CLUB */}
      <section
        id="section-club"
        className="scroll-mt-20 border-t border-[#e8dff8] bg-gradient-to-b from-[#f8f5ff] to-[#ffffff] py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[2rem] border border-[#dfd2f7] bg-white p-6 shadow-xs sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-8">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f3ebff] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#6d3fc0]">
                  <Crown className="h-3.5 w-3.5" />
                  Section 5 · Bennie&apos;s Little Paws Club
                </span>
                <h2 className="font-display text-3xl font-bold text-[#2d1e12]">
                  Your Family Hub for Downloads, Stars &amp; Book Tracking
                </h2>
                <p className="text-sm leading-relaxed text-[#5c4330]">
                  Join the Free membership or Premium early-access list, access your verified PDF
                  downloads anytime, track your family&apos;s 250-book Whiskerly Woods collection,
                  and save favorites to your wish list.
                </p>
              </div>
              <div className="flex lg:col-span-4 lg:justify-end">
                <button
                  onClick={() => onNavigate("club")}
                  className="inline-flex items-center gap-2 rounded-full bg-[#6d3fc0] px-6 py-3.5 text-sm font-extrabold text-white shadow-xs transition hover:bg-[#582ea6]"
                >
                  <Crown className="h-4 w-4" />
                  Open Little Paws Club
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 — ABOUT CREATOR JOSIE M. MORRIS */}
      <section
        id="section-about"
        className="scroll-mt-20 border-t border-[#d8efe0] bg-gradient-to-b from-[#f4fcf7] to-[#ffffff] py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] border border-[#c9ead5] bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-2xl space-y-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e9f8ee] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#287d43]">
                <UserRound className="h-3.5 w-3.5" />
                Section 6 · About the Creator
              </span>
              <h2 className="font-display text-2xl font-bold text-[#2d1e12] sm:text-3xl">
                Created With Heart by Josie M. Morris
              </h2>
              <p className="text-sm leading-relaxed text-[#5c4330]">
                Learn the story behind Bennie the Cat Media Co., the Magical Blue Bow emotional
                learning system, and our kid-safe, ad-free promise.
              </p>
            </div>
            <button
              onClick={() => onNavigate("about")}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#2f9d57] px-6 py-3 text-sm font-extrabold text-white shadow-xs transition hover:bg-[#258347]"
            >
              Read Josie&apos;s Story
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
