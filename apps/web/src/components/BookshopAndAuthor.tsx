import { useRef, useState, type FormEvent } from "react";
import { BOOK_REGISTRY_250, ECOSYSTEM_META } from "@bennie/canon";
import {
  Bell,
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
import { addToCart, SHOP_DIGITAL_PRODUCTS } from "../utils/commerceStore";

interface BookshopAndAuthorProps {
  onReadBook001: () => void;
  onReadBook002: () => void;
  onOpenBookplate: () => void;
  onOpenPlayground: () => void;
  onOpenCart?: () => void;
  onOpenClub?: () => void;
}

const BOOK_001_AMAZON_URL = import.meta.env.VITE_BOOK_001_AMAZON_URL as string | undefined;

export function BookshopAndAuthor({
  onReadBook001,
  onReadBook002,
  onOpenBookplate,
  onOpenPlayground,
  onOpenCart,
  onOpenClub,
}: BookshopAndAuthorProps) {
  const launchBooks = BOOK_REGISTRY_250.slice(0, 10);
  const [familyName, setFamilyName] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [newsletterMsg, setNewsletterMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [alertBookTitle, setAlertBookTitle] = useState<string | null>(null);
  const newsletterRef = useRef<HTMLDivElement | null>(null);
  const emailInputRef = useRef<HTMLInputElement | null>(null);

  const jumpToLaunchAlert = (bookTitle: string) => {
    setAlertBookTitle(bookTitle);
    newsletterRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => {
      emailInputRef.current?.focus();
    }, 350);
  };

  const handleNewsletterSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const requestedRelease = alertBookTitle;
    const source = requestedRelease
      ? `launch-alert:${requestedRelease}`
      : "bookshop-free-printable-club";
    const res = await subscribeParentNewsletter(email, familyName, source);
    setSubmitting(false);
    setNewsletterMsg({
      ok: res.ok,
      text:
        res.ok && res.savedToSupabase && requestedRelease
          ? `Got it! You're on the launch alert list for ${requestedRelease}.`
          : res.message,
    });
    if (res.ok) {
      setEmail("");
      setFamilyName("");
      setAlertBookTitle(null);
    }
  };

  return (
    <div className="space-y-10">
      {/* 1. Featured Book 001 Spotlight */}
      <section className="overflow-hidden rounded-[2rem] border border-[#f5dd9d] bg-gradient-to-br from-[#fff6cc] via-[#ffffff] to-[#eef8ff] p-6 shadow-[0_14px_34px_-22px_rgba(45,30,18,0.2)] sm:p-8">
        <div className="grid items-center gap-7 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="art-plate overflow-hidden rounded-3xl border-4 border-white bg-white p-1.5">
              <img
                src="/art/bennie-lost-toy-cover.jpg"
                alt="Bennie and the Lost Toy Book 001 watercolor cover by Josie M. Morris"
                className="aspect-[4/3] w-full rounded-2xl object-contain"
              />
            </div>
          </div>
          <div className="space-y-3.5 lg:col-span-7">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#e5f4ff] px-3.5 py-1 text-xs font-extrabold text-[#1e78c8]">
              <ShoppingBag className="h-3.5 w-3.5" />
              STEP 1 · FEATURED STORYBOOK · VOLUME 1 LAUNCH
            </div>
            <h1 className="font-display text-3xl font-bold text-[#2d1e12] sm:text-4xl">
              Bennie and the Lost Toy
            </h1>
            <p className="text-sm leading-relaxed text-[#5c4330] sm:text-base">
              When Sparkle Bear goes missing, Bennie&apos;s sparkly blue bow droops with big
              feelings — until Sandy the Dog, Hazel the Rabbit, and Ollie the Owl help her discover
              that being calm, kind, and asking for help brings hope right back.
            </p>
            <div className="flex flex-wrap gap-2 text-xs font-bold text-[#5c4330]">
              <span className="rounded-full border border-[#f0e2c6] bg-white px-3 py-1">
                24 Full-Color Watercolor Pages
              </span>
              <span className="rounded-full border border-[#f0e2c6] bg-white px-3 py-1">
                Ages 4–8 · Early Reader &amp; Emotional Learning
              </span>
              <span className="rounded-full border border-[#f0e2c6] bg-white px-3 py-1">
                Instant Digital &amp; Paperback Editions
              </span>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={onReadBook001}
                className="inline-flex items-center gap-2 rounded-full bg-[#f26a2e] px-6 py-3 text-sm font-extrabold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#df591e]"
              >
                <BookOpen className="h-4 w-4" />
                Read Story Preview
              </button>
              {BOOK_001_AMAZON_URL ? (
                <a
                  href={BOOK_001_AMAZON_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#232f3e] px-5 py-3 text-sm font-extrabold text-[#ff9900] shadow-sm transition hover:brightness-110"
                >
                  <ExternalLink className="h-4 w-4" />
                  Buy Paperback on Amazon
                </a>
              ) : (
                <button
                  onClick={() => jumpToLaunchAlert("Bennie and the Lost Toy (Paperback)")}
                  className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#f5c75d] bg-[#fff7d1] px-5 py-3 text-sm font-extrabold text-[#8a4d09] transition hover:bg-[#ffefaa]"
                >
                  <Bell className="h-4 w-4" />
                  Get Paperback Launch Alert
                </button>
              )}
              <button
                onClick={onOpenBookplate}
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#2f96eb] bg-white px-5 py-3 text-sm font-extrabold text-[#1e78c8] transition hover:bg-[#eef7ff]"
              >
                <Printer className="h-4 w-4" />
                Free Bookplate
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Instant-Download Digital Packs — 3 Live Stripe Products */}
      <section className="space-y-4">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#ffefe6] px-3.5 py-1 text-xs font-extrabold text-[#d9531e]">
            <CreditCard className="h-3.5 w-3.5" />
            STEP 2 · INSTANT-DOWNLOAD DIGITAL STOREFRONT
          </div>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#2d1e12] sm:text-3xl">
            Digital Packs — $9.99 Each (Instant PDF Download)
          </h2>
          <p className="mt-1 text-sm text-[#5c4330]">
            Pay securely with Stripe Checkout and unlock your downloadable watercolor PDFs
            immediately on the confirmation screen.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {SHOP_DIGITAL_PRODUCTS.map((product) => (
            <div
              key={product.id}
              className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#f0e2c6] bg-white shadow-[0_10px_28px_-18px_rgba(45,30,18,0.18)] transition hover:-translate-y-0.5 hover:shadow-md"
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
                  <div className="inline-flex items-center rounded-full bg-[#e9f5ff] px-2.5 py-0.5 text-[11px] font-extrabold text-[#1e78c8]">
                    {product.badge}
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#2d1e12]">
                    {product.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5c4330]">
                    {product.description}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#f5ebd6] bg-[#fffdf7] px-5 py-4">
                <span className="font-display text-xl font-extrabold text-[#2d1e12]">
                  {product.priceLabel}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => {
                      addToCart(product.stripeProductId, 1);
                      onOpenCart?.();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#f26a2e] px-3.5 py-2 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#dc561b]"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    Add to Cart
                  </button>
                  <a
                    href={product.checkoutUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-[#2f96eb] bg-white px-3 py-2 text-xs font-extrabold text-[#1e78c8] transition hover:bg-[#eef7ff]"
                  >
                    <ExternalLink className="h-3 w-3" />
                    Buy Now
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
        {onOpenClub && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#f0e2c6] bg-gradient-to-r from-[#fff8de] via-white to-[#eaf6ff] px-5 py-4">
            <div className="text-sm font-bold text-[#2d1e12]">
              Want a family digital library, order history, and book wish list? Join{" "}
              <span className="text-[#1f80d4]">Bennie&apos;s Little Paws Club</span> (Free).
            </div>
            <button
              onClick={onOpenClub}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#2f96eb] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#1f80d4]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Open Little Paws Club
            </button>
          </div>
        )}
      </section>

      {/* 3. Storybook Launch Collection */}
      <section className="space-y-4">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#e9f8ee] px-3.5 py-1 text-xs font-extrabold text-[#287d43]">
            <BookOpen className="h-3.5 w-3.5" />
            STEP 3 · VOLUME 1 STORYBOOK COLLECTION
          </div>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#2d1e12] sm:text-3xl">
            Read Two Illustrated Stories Now, or Get Alerts for Upcoming Books
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {launchBooks.map((book) => {
            const bookLabel = `Story ${book.bookNumber}`;
            return (
              <div
                key={book.bookNumber}
                className="flex flex-col justify-between rounded-3xl border border-[#f0e2c6] bg-white p-5 shadow-[0_8px_22px_-18px_rgba(45,30,18,0.16)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#e9f5ff] px-3 py-0.5 text-xs font-extrabold text-[#1e78c8]">
                      {bookLabel}
                    </span>
                    <span className="rounded-full bg-[#e9f8ee] px-2.5 py-0.5 text-[11px] font-extrabold text-[#287d43]">
                      {book.bookNumber <= 2 ? "Read-Along Live" : "Upcoming Release"}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#2d1e12]">
                    {book.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#5c4330]">Theme: {book.theme}</p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#f5ebd6] pt-3">
                  <span className="text-xs font-bold text-[#7c5a3c]">
                    Paperback · Ebook · Audio
                  </span>
                  {book.bookNumber === 1 ? (
                    <button
                      onClick={onReadBook001}
                      className="rounded-full bg-[#2f96eb] px-3.5 py-1.5 text-xs font-extrabold text-white transition hover:bg-[#1f83d6]"
                    >
                      Read Now
                    </button>
                  ) : book.bookNumber === 2 ? (
                    <button
                      onClick={onReadBook002}
                      className="rounded-full bg-[#f26a2e] px-3.5 py-1.5 text-xs font-extrabold text-white transition hover:bg-[#df591e]"
                    >
                      Read Now
                    </button>
                  ) : (
                    <button
                      onClick={() => jumpToLaunchAlert(book.title)}
                      className="inline-flex items-center gap-1 rounded-full bg-[#fff5c8] px-3.5 py-1.5 text-xs font-extrabold text-[#8a4d09] transition hover:bg-[#ffeb99]"
                    >
                      <Bell className="h-3 w-3" />
                      Notify Me
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Personalized Books + Parent Club + About Author */}
      <section className="rounded-3xl border border-[#f5dd9d] bg-gradient-to-r from-[#fff7d1] to-[#ffffff] p-6 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#d9531e]">
              <Gift className="h-3.5 w-3.5" />
              PERSONALIZED EDITIONS · FREE PREVIEW
            </div>
            <h3 className="mt-2 font-display text-2xl font-bold text-[#2d1e12]">
              Personalized Bennie Books &amp; Bookplates
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#5c4330]">
              Put your child&apos;s own name inside Whiskerly Woods alongside Bennie, her 4
              siblings, and 18 animal friends. Try it right now on our free printable bookplate!
            </p>
          </div>
          <button
            onClick={onOpenBookplate}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#f26a2e] px-5 py-3 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#df591e]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Personalize Your Free Bookplate
          </button>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div
          ref={newsletterRef}
          className="rounded-3xl border border-[#bde0fc] bg-gradient-to-br from-[#eef7ff] to-[#ffffff] p-6 shadow-2xs"
        >
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#1e78c8]">
            <Mail className="h-3.5 w-3.5" />
            STEP 4 · FREE PRINTABLE FAMILY CLUB
          </div>
          <h3 className="mt-2 font-display text-2xl font-bold text-[#2d1e12]">
            Get Free Coloring Pages &amp; Launch Alerts
          </h3>
          {alertBookTitle ? (
            <p className="mt-1.5 rounded-xl bg-[#fff7d1] px-3 py-2 text-xs font-extrabold text-[#8a4d09]">
              🔔 Enter your email below and we&apos;ll notify you as soon as{" "}
              <span>{alertBookTitle}</span> goes live!
            </p>
          ) : (
            <p className="mt-1 text-sm text-[#5c4330]">
              Join Josie&apos;s parent &amp; teacher list for new book launch alerts and monthly
              Whiskerly Woods printables.
            </p>
          )}
          <form onSubmit={handleNewsletterSubmit} className="mt-4 space-y-2.5">
            <div className="grid gap-2 sm:grid-cols-2">
              <input
                type="text"
                value={familyName}
                onChange={(e) => setFamilyName(e.target.value)}
                placeholder="Parent or teacher name (optional)"
                className="rounded-2xl border border-[#c7ddf0] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#2d1e12] focus:border-[#2f96eb] focus:outline-none"
              />
              <input
                ref={emailInputRef}
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="parent@example.com"
                className="rounded-2xl border border-[#c7ddf0] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#2d1e12] focus:border-[#2f96eb] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-full bg-[#2f96eb] px-5 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#1f83d6] disabled:opacity-60"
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
        <div className="rounded-3xl border border-[#bae5cb] bg-gradient-to-br from-[#ecfaf1] to-[#ffffff] p-6 shadow-2xs">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#287d43]">
            <Heart className="h-3.5 w-3.5 text-[#f26a2e]" />
            ABOUT THE CREATOR &amp; AUTHOR
          </div>
          <h3 className="mt-2 font-display text-2xl font-bold text-[#2d1e12]">
            Josie M. Morris
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#4f3d2e]">
            Creator of <strong>Bennie the Cat</strong> and Founder &amp; CEO of{" "}
            <strong>{ECOSYSTEM_META.mediaCompany}</strong>. Josie created Whiskerly Woods so every
            child has a bright, gentle place to practice reading, name big feelings with
            Bennie&apos;s Magical Blue Bow, and know that being calm and kind helps feelings grow.
          </p>
          <button
            onClick={onOpenPlayground}
            className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#3ea357] px-5 py-2.5 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#318a47]"
          >
            Visit Play &amp; Feelings Playground →
          </button>
        </div>
      </section>
    </div>
  );
}
