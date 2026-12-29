import { useState, type FormEvent } from "react";
import { BOOK_REGISTRY_250, ECOSYSTEM_META } from "@bennie/canon";
import {
  BookOpen,
  CreditCard,
  ExternalLink,
  Gift,
  Heart,
  Mail,
  Printer,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { subscribeParentNewsletter } from "../lib/supabase";

interface BookshopAndAuthorProps {
  onReadBook001: () => void;
  onReadBook002: () => void;
  onOpenBookplate: () => void;
  onOpenPlayground: () => void;
}

const BOOK_001_AMAZON_URL = import.meta.env.VITE_BOOK_001_AMAZON_URL as string | undefined;
const STRIPE_PRINTABLES_URL = import.meta.env.VITE_STRIPE_PRINTABLES_URL as string | undefined;
const STRIPE_DIGITAL_BOOK_URL = import.meta.env.VITE_STRIPE_DIGITAL_BOOK_URL as string | undefined;
const STRIPE_LEARNING_PACK_URL = import.meta.env.VITE_STRIPE_LEARNING_PACK_URL as
  | string
  | undefined;

interface DigitalProductCard {
  id: string;
  badge: string;
  title: string;
  price: string;
  description: string;
  art: string;
  checkoutUrl?: string;
}

const DIGITAL_PRODUCTS: DigitalProductCard[] = [
  {
    id: "printable-bundle",
    badge: "DIGITAL PRINTABLES · PDF PACK",
    title: "Bennie Digital Printable Activity Bundle",
    price: "$9.99",
    description:
      "Instant-download Whiskerly Woods story maps, sight-word flashcards, This Book Belongs To bookplate, and reading passport PDFs.",
    art: "/art/bennie-bookplate-rainbow.jpg",
    checkoutUrl: STRIPE_PRINTABLES_URL,
  },
  {
    id: "digital-book",
    badge: "DIGITAL BOOK · E-BOOK & COLORING",
    title: "Bennie Digital Coloring & Story Book",
    price: "$9.99",
    description:
      "Downloadable Bennie the Cat illustrated digital storybook and watercolor coloring edition with permanent family printing rights.",
    art: "/art/bennie-rainbow-crayons.jpg",
    checkoutUrl: STRIPE_DIGITAL_BOOK_URL,
  },
  {
    id: "learning-pack",
    badge: "INTERACTIVE LEARNING · FAMILY PACK",
    title: "Bennie Interactive Learning Pack",
    price: "$9.99",
    description:
      "Downloadable phonics, Magical Blue Bow emotional learning, and Whiskerly Woods family activity pack for home or classroom.",
    art: "/art/bennie-big-feelings.jpg",
    checkoutUrl: STRIPE_LEARNING_PACK_URL,
  },
];

export function BookshopAndAuthor({
  onReadBook001,
  onReadBook002,
  onOpenBookplate,
  onOpenPlayground,
}: BookshopAndAuthorProps) {
  const launchBooks = BOOK_REGISTRY_250.slice(0, 10);
  const [familyName, setFamilyName] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [newsletterMsg, setNewsletterMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const handleNewsletterSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const res = await subscribeParentNewsletter(email, familyName);
    setSubmitting(false);
    setNewsletterMsg({ ok: res.ok, text: res.message });
    if (res.ok) {
      setEmail("");
      setFamilyName("");
    }
  };

  return (
    <div className="space-y-8">
      {/* Featured Book 001 Spotlight */}
      <section className="storybook-card overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#fff5d6] via-[#fffaf0] to-[#eaf4ec] p-6 sm:p-8">
        <div className="grid items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="art-plate overflow-hidden rounded-3xl bg-[#fff9ec]">
              <img
                src="/art/bennie-lost-toy-cover.jpg"
                alt="Bennie and the Lost Toy Book 001 watercolor cover by Josie M. Morris"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
          <div className="space-y-3 lg:col-span-7">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf6fd] px-3 py-1 text-xs font-extrabold text-[#236a99]">
              <ShoppingBag className="h-3.5 w-3.5" />
              OFFICIAL BENNIE BOOKSHOP · VOLUME 1 LAUNCH SERIES
            </div>
            <h1 className="font-display text-3xl font-bold text-[#3d2817] sm:text-4xl">
              Book 001: Bennie and the Lost Toy
            </h1>
            <p className="text-sm leading-relaxed text-[#5c3d24] sm:text-base">
              When Sparkle Bear goes missing, Bennie&apos;s sparkly blue bow droops with big
              feelings — until Sandy the Dog, Hazel the Rabbit, and Ollie the Owl help her discover
              that being calm, kind, and asking for help brings hope right back.
            </p>
            <div className="flex flex-wrap gap-2 text-xs font-bold text-[#5c3d24]">
              <span className="rounded-full border border-[#dfd0b4] bg-white px-3 py-1">
                24 Full-Color Watercolor Pages
              </span>
              <span className="rounded-full border border-[#dfd0b4] bg-white px-3 py-1">
                Ages 4–8 · Early Reader &amp; Emotional Learning
              </span>
              <span className="rounded-full border border-[#dfd0b4] bg-white px-3 py-1">
                Amazon KDP &amp; Lulu Direct Editions
              </span>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={onReadBook001}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#e0723e] to-[#c65524] px-6 py-3 text-sm font-extrabold text-white shadow-md transition hover:brightness-105"
              >
                <BookOpen className="h-4 w-4" />
                Read Book 001 Preview Now
              </button>
              {BOOK_001_AMAZON_URL ? (
                <a
                  href={BOOK_001_AMAZON_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#232f3e] px-5 py-3 text-sm font-extrabold text-[#ff9900] shadow-sm transition hover:brightness-110"
                >
                  <ExternalLink className="h-4 w-4" />
                  Buy on Amazon KDP
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#dfd0b4] bg-[#fbf2dc] px-4 py-3 text-xs font-extrabold text-[#6c4f37]">
                  Amazon KDP Link Ready to Connect
                </span>
              )}
              <button
                onClick={onOpenBookplate}
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#3f9cd8] bg-white px-5 py-3 text-sm font-extrabold text-[#236a99] transition hover:bg-[#eaf6fd]"
              >
                <Printer className="h-4 w-4" />
                Free Bookplate
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Launch Catalog — Books 001–010 */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#3d2817]">
              Volume 1 Launch Collection (Books 001–010)
            </h2>
            <p className="text-sm text-[#6c4f37]">
              The first 10 approved titles in the 250-book Bennie the Cat series — launching on
              Amazon KDP, followed by direct personalized editions via Lulu Direct.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {launchBooks.map((book) => {
            const bookCode = `BOOK-${String(book.bookNumber).padStart(3, "0")}`;
            return (
              <div
                key={bookCode}
                className="flex flex-col justify-between rounded-3xl border border-[#e3cba0] bg-[#fffdf7] p-5 shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#eaf6fd] px-3 py-0.5 text-xs font-extrabold text-[#236a99]">
                      {bookCode}
                    </span>
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-800">
                      Approved Launch Title
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#3d2817]">
                    {book.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#6c4f37]">Theme: {book.theme}</p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#efe2c9] pt-3">
                  <span className="text-xs font-extrabold text-[#8c4b23]">
                    Paperback · Ebook · Audio
                  </span>
                  {book.bookNumber === 1 ? (
                    <button
                      onClick={onReadBook001}
                      className="rounded-full bg-[#3f9cd8] px-3.5 py-1.5 text-xs font-extrabold text-white hover:bg-[#2e85be]"
                    >
                      Read Preview
                    </button>
                  ) : book.bookNumber === 2 ? (
                    <button
                      onClick={onReadBook002}
                      className="rounded-full bg-[#d86838] px-3.5 py-1.5 text-xs font-extrabold text-white hover:bg-[#c05427]"
                    >
                      Read Book 002
                    </button>
                  ) : (
                    <span className="rounded-full bg-[#f6ead3] px-3 py-1 text-[11px] font-extrabold text-[#6c4f37]">
                      Amazon KDP Soon
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Direct Digital Storefront — 3 Live Stripe Products */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#fdebe0] px-3 py-1 text-xs font-extrabold text-[#9b441d]">
              <CreditCard className="h-3.5 w-3.5" />
              OFFICIAL DIGITAL STOREFRONT · STRIPE CHECKOUT
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#3d2817]">
              Instant-Download Digital Packs ($9.99 Each)
            </h2>
            <p className="text-sm text-[#6c4f37]">
              Secure checkout powered by Stripe with automatic sales tax support for families and
              classrooms.
            </p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {DIGITAL_PRODUCTS.map((product) => (
            <div
              key={product.id}
              className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#e3cba0] bg-gradient-to-br from-[#fff7e2] to-[#fffdf7] shadow-2xs"
            >
              <div>
                <div className="h-36 w-full overflow-hidden border-b border-[#efe2c9] bg-[#fff9ec]">
                  <img
                    src={product.art}
                    alt={product.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[#fdebe0] px-2.5 py-0.5 text-[11px] font-extrabold text-[#9b441d]">
                    {product.badge}
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#3d2817]">
                    {product.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5c3d24]">
                    {product.description}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-[#efe2c9] px-5 py-4">
                <span className="font-display text-lg font-extrabold text-[#3d2817]">
                  {product.price}
                </span>
                {product.checkoutUrl ? (
                  <a
                    href={product.checkoutUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#635bff] px-4 py-2 text-xs font-extrabold text-white shadow-xs transition hover:brightness-110"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Buy With Stripe
                  </a>
                ) : (
                  <span className="rounded-full border border-[#d9c096] bg-white px-3.5 py-1.5 text-[11px] font-extrabold text-[#6c4f37]">
                    Stripe Ready
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Personalized Books (Lulu Direct POD) */}
      <section className="rounded-3xl border border-[#e3cba0] bg-gradient-to-br from-[#fff7e2] to-[#fffdf7] p-6 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#fdebe0] px-3 py-1 text-xs font-extrabold text-[#9b441d]">
              <Gift className="h-3.5 w-3.5" />
              LULU DIRECT POD · PERSONALIZED EDITIONS
            </div>
            <h3 className="mt-2 font-display text-2xl font-bold text-[#3d2817]">
              Personalized Bennie Books
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#5c3d24]">
              Put your child&apos;s own name inside a Whiskerly Woods adventure alongside Bennie,
              her 4 siblings, and 18 animal friends — printed on demand and shipped straight to
              your door.
            </p>
          </div>
          <button
            onClick={onOpenBookplate}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#d86838] bg-white px-5 py-2.5 text-xs font-extrabold text-[#c85628] hover:bg-[#fff2ea]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Try Name Personalization on Our Free Bookplate
          </button>
        </div>
      </section>

      {/* Parent Newsletter Free Printable Club + About Josie M. Morris */}
      <section className="grid gap-5 md:grid-cols-2">
        <div className="rounded-3xl border border-[#b5daf0] bg-gradient-to-br from-[#eaf6fd] to-[#fffdf7] p-6 shadow-2xs">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#236a99]">
            <Mail className="h-3.5 w-3.5" />
            GROWN-UPS · FREE PRINTABLE FAMILY CLUB
          </div>
          <h3 className="mt-2 font-display text-2xl font-bold text-[#3d2817]">
            Get Free Bennie Coloring Pages &amp; Launch Alerts
          </h3>
          <p className="mt-1 text-sm text-[#4f3d2e]">
            Join Josie&apos;s parent &amp; teacher list for Book 001–010 Amazon KDP launch alerts
            and monthly Whiskerly Woods printables.
          </p>
          <form onSubmit={handleNewsletterSubmit} className="mt-4 space-y-2.5">
            <div className="grid gap-2 sm:grid-cols-2">
              <input
                type="text"
                value={familyName}
                onChange={(e) => setFamilyName(e.target.value)}
                placeholder="Parent or teacher name (optional)"
                className="rounded-2xl border border-[#c7ddf0] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#3d2817] focus:border-[#3f9cd8] focus:outline-none"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="parent@example.com"
                className="rounded-2xl border border-[#c7ddf0] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#3d2817] focus:border-[#3f9cd8] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#49a7e0] to-[#2e85be] px-5 py-2.5 text-xs font-extrabold text-white shadow-sm hover:brightness-105 disabled:opacity-60"
            >
              <Mail className="h-3.5 w-3.5" />
              {submitting ? "Joining..." : "Join Free Printable Club"}
            </button>
            {newsletterMsg && (
              <p
                className={`text-xs font-extrabold ${
                  newsletterMsg.ok ? "text-emerald-800" : "text-rose-700"
                }`}
              >
                {newsletterMsg.text}
              </p>
            )}
          </form>
        </div>

        {/* About the Author — Josie M. Morris */}
        <div className="rounded-3xl border border-[#c5dccb] bg-gradient-to-br from-[#eef7f1] to-[#fffdf7] p-6 shadow-2xs">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#2f5b4e]">
            <Heart className="h-3.5 w-3.5 text-[#d86838]" />
            ABOUT THE CREATOR &amp; AUTHOR
          </div>
          <h3 className="mt-2 font-display text-2xl font-bold text-[#3d2817]">
            Josie M. Morris
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#4f3d2e]">
            Creator of <strong>Bennie the Cat</strong> and Founder &amp; CEO of{" "}
            <strong>{ECOSYSTEM_META.mediaCompany}</strong>. Josie created Whiskerly Woods so every
            child has a warm, gentle place to practice reading, name big feelings with Bennie&apos;s
            Magical Blue Bow, and know that being calm and kind helps feelings grow.
          </p>
          <button
            onClick={onOpenPlayground}
            className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#3f9cd8] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#2e85be]"
          >
            Visit Bennie&apos;s Kids Interactive Playground →
          </button>
        </div>
      </section>
    </div>
  );
}
