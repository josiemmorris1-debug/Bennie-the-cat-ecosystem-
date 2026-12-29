import { useState, type FormEvent } from "react";
import { BOOK_REGISTRY_250 } from "@bennie/canon";
import {
  Award,
  BookCheck,
  BookOpen,
  CheckCircle2,
  Crown,
  Download,
  Heart,
  Mail,
  ShoppingBag,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { subscribeParentNewsletter } from "../lib/supabase";
import {
  saveFamilyClubProfile,
  toggleOwnedBook,
  toggleWishlistBook,
  useCommerceStore,
} from "../utils/commerceStore";
import { useKidRewards } from "../utils/kidRewards";

interface LittlePawsClubProps {
  onOpenShop: () => void;
  onOpenReadAlong: () => void;
  onOpenAtlas: () => void;
}

export function LittlePawsClub({
  onOpenShop,
  onOpenReadAlong,
  onOpenAtlas,
}: LittlePawsClubProps) {
  const store = useCommerceStore();
  const rewards = useKidRewards();
  const [nameInput, setNameInput] = useState(store.parentName);
  const [emailInput, setEmailInput] = useState(store.parentEmail);
  const [selectedTier, setSelectedTier] = useState<"free" | "premium_waitlist">(
    store.membershipTier === "premium_waitlist" ? "premium_waitlist" : "free"
  );
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const [activeVolume, setActiveVolume] = useState<number>(1);

  const volumeBooks = BOOK_REGISTRY_250.filter((b) => b.volumeNumber === activeVolume);
  const wishlistBookDetails = BOOK_REGISTRY_250.filter((b) =>
    store.wishlistBooks.includes(b.bookNumber)
  );

  const handleJoinClub = async (e: FormEvent) => {
    e.preventDefault();
    const cleanEmail = emailInput.trim();
    if (!cleanEmail) return;
    setSubmitting(true);
    setNotice(null);
    const source =
      selectedTier === "premium_waitlist"
        ? "little-paws-club-premium-waitlist"
        : "little-paws-club-free";
    const res = await subscribeParentNewsletter(cleanEmail, nameInput, source);
    saveFamilyClubProfile(nameInput || "Bennie Family", cleanEmail, selectedTier);
    setNotice({
      ok: res.ok,
      text:
        selectedTier === "premium_waitlist"
          ? res.savedToSupabase && !res.alreadyRegistered
            ? "Welcome to Bennie's Little Paws Club! You're on the Premium Early-Access list and your Free family profile is active."
            : res.alreadyRegistered
              ? "Your email is already registered with Bennie's Parent Club! We saved your Premium Early-Access preference on this device and will announce Premium launch to all club members."
              : "Your family profile is saved on this device for Little Paws Club Premium early access."
          : res.savedToSupabase
            ? "Welcome to Bennie's Little Paws Club (Free Membership)! Your parent profile is saved."
            : "Your Free Little Paws Club family profile is saved on this device.",
    });
    setSubmitting(false);
  };

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="overflow-hidden rounded-[2rem] border border-[#f0e2c6] bg-gradient-to-br from-[#fff8de] via-white to-[#eaf6ff] p-6 shadow-xs sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#fff1b8] px-3.5 py-1 text-xs font-extrabold text-[#9a4b12]">
              <Crown className="h-3.5 w-3.5" />
              BENNIE&apos;S LITTLE PAWS CLUB &amp; FAMILY HUB
            </div>
            <h1 className="mt-3 font-display text-3xl font-bold text-[#2d1e12] sm:text-4xl">
              Your Family Hub for Stories, Downloads &amp; Rewards
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#5c3d24] sm:text-base">
              Managed by parents and grown-ups so kids can enjoy stories, games, and stickers
              safely. Keep your verified PDF downloads, book collection tracker, and wish list right
              here on this device while joining Bennie&apos;s Parent Club.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="rounded-2xl border border-[#f0e2c6] bg-white px-4 py-3">
              <div className="font-display text-2xl font-bold text-[#f26a2e]">
                {rewards.stars}
              </div>
              <div className="text-[11px] font-bold text-[#6b4f39]">Loyalty Stars</div>
            </div>
            <div className="rounded-2xl border border-[#f0e2c6] bg-white px-4 py-3">
              <div className="font-display text-2xl font-bold text-[#2f96eb]">
                {store.ownedBooks.length}
              </div>
              <div className="text-[11px] font-bold text-[#6b4f39]">Books Owned</div>
            </div>
            <div className="rounded-2xl border border-[#f0e2c6] bg-white px-4 py-3">
              <div className="font-display text-2xl font-bold text-[#22965c]">
                {store.savedOrders.length}
              </div>
              <div className="text-[11px] font-bold text-[#6b4f39]">Downloads</div>
            </div>
          </div>
        </div>
      </section>

      {/* Step 1: Membership Tiers + Parent Signup */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-[#f0e2c6] bg-white p-6 shadow-2xs lg:col-span-7">
          <h2 className="font-display text-2xl font-bold text-[#2d1e12]">
            1. Bennie&apos;s Little Paws Club Tiers
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div
              className={`rounded-2xl border-2 p-5 transition ${
                selectedTier === "free"
                  ? "border-[#2f96eb] bg-[#f4faff]"
                  : "border-[#f0e2c6] bg-[#fffdf8]"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#e3f2ff] px-3 py-1 text-xs font-extrabold text-[#1f80d4]">
                  FREE MEMBERSHIP
                </span>
                <span className="font-display text-lg font-bold text-[#2d1e12]">$0</span>
              </div>
              <ul className="mt-4 space-y-2 text-xs font-semibold text-[#5c3d24]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#22965c]" />
                  Free illustrated Read-Alongs &amp; feelings activities
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#22965c]" />
                  Full 52-landmark Whiskerly Woods World Atlas
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#22965c]" />
                  Family newsletter &amp; seasonal printable freebies
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#22965c]" />
                  Book collection tracker &amp; wish list
                </li>
              </ul>
              <button
                type="button"
                onClick={() => setSelectedTier("free")}
                className="mt-4 w-full rounded-full border border-[#2f96eb] bg-white py-2 text-xs font-extrabold text-[#1f80d4] hover:bg-[#eaf6ff]"
              >
                {selectedTier === "free" ? "Selected · Free Club" : "Choose Free Club"}
              </button>
            </div>

            <div
              className={`rounded-2xl border-2 p-5 transition ${
                selectedTier === "premium_waitlist"
                  ? "border-[#f26a2e] bg-[#fff8f0]"
                  : "border-[#f0e2c6] bg-[#fffdf8]"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#ffe8cc] px-3 py-1 text-xs font-extrabold text-[#b84b14]">
                  PREMIUM · COMING SOON
                </span>
                <Crown className="h-4 w-4 text-[#f26a2e]" />
              </div>
              <ul className="mt-4 space-y-2 text-xs font-semibold text-[#5c3d24]">
                <li className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 shrink-0 text-[#f26a2e]" />
                  Exclusive monthly Bennie stories &amp; audio library
                </li>
                <li className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 shrink-0 text-[#f26a2e]" />
                  Extra phonics &amp; emotional-learning games
                </li>
                <li className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 shrink-0 text-[#f26a2e]" />
                  Monthly printable Paws Pages &amp; coloring packs
                </li>
                <li className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 shrink-0 text-[#f26a2e]" />
                  Member-only discounts on books &amp; plushies
                </li>
              </ul>
              <button
                type="button"
                onClick={() => setSelectedTier("premium_waitlist")}
                className="mt-4 w-full rounded-full bg-[#f26a2e] py-2 text-xs font-extrabold text-white hover:bg-[#dc561b]"
              >
                {selectedTier === "premium_waitlist"
                  ? "Selected · Join Premium Waitlist"
                  : "Join Premium Waitlist"}
              </button>
            </div>
          </div>
        </div>

        {/* Parent Profile Form */}
        <div className="rounded-3xl border border-[#f0e2c6] bg-white p-6 shadow-2xs lg:col-span-5">
          <div className="flex items-center gap-2">
            <UserCheck className="h-5 w-5 text-[#2f96eb]" />
            <h2 className="font-display text-xl font-bold text-[#2d1e12]">
              Parent Family Profile
            </h2>
          </div>
          {store.membershipTier !== "guest" && store.parentEmail && (
            <div className="mt-3 rounded-2xl bg-emerald-50 px-3.5 py-2.5 text-xs font-bold text-emerald-800">
              Active Member: {store.parentName || "Bennie Family"} ({store.parentEmail}) ·{" "}
              {store.membershipTier === "premium_waitlist"
                ? "Free Club + Premium Early Access"
                : "Free Little Paws Club"}
            </div>
          )}
          <form onSubmit={(e) => void handleJoinClub(e)} className="mt-4 space-y-3">
            <div>
              <label className="text-xs font-extrabold text-[#5c3d24]">
                Parent / Family Name
              </label>
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="e.g. The Morris Family"
                className="mt-1 w-full rounded-xl border border-[#e3d2b0] bg-[#fffdf8] px-3.5 py-2.5 text-sm text-[#2d1e12] focus:border-[#2f96eb] focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-extrabold text-[#5c3d24]">Parent Email</label>
              <input
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="parent@example.com"
                className="mt-1 w-full rounded-xl border border-[#e3d2b0] bg-[#fffdf8] px-3.5 py-2.5 text-sm text-[#2d1e12] focus:border-[#2f96eb] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2f96eb] px-5 py-3 text-sm font-extrabold text-white shadow-xs transition hover:bg-[#1f80d4] disabled:opacity-60"
            >
              <Mail className="h-4 w-4" />
              {submitting
                ? "Saving..."
                : selectedTier === "premium_waitlist"
                  ? "Join Free Club + Premium Early Access"
                  : "Save Free Little Paws Club Profile"}
            </button>
          </form>
          {notice && (
            <p
              className={`mt-3 rounded-xl px-3 py-2 text-xs font-bold ${
                notice.ok ? "bg-emerald-50 text-emerald-800" : "bg-amber-50 text-amber-900"
              }`}
            >
              {notice.text}
            </p>
          )}
          <div className="mt-4 flex flex-wrap gap-2 border-t border-[#f3e6cc] pt-4">
            <button
              onClick={onOpenReadAlong}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#fff3c4] px-3.5 py-1.5 text-xs font-extrabold text-[#7a3c0e] hover:bg-[#ffe899]"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Read-Along
            </button>
            <button
              onClick={onOpenAtlas}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#e6f6ec] px-3.5 py-1.5 text-xs font-extrabold text-[#1c6b42] hover:bg-[#d2f0dc]"
            >
              <Award className="h-3.5 w-3.5" />
              World Atlas
            </button>
            <button
              onClick={onOpenShop}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf6ff] px-3.5 py-1.5 text-xs font-extrabold text-[#1f80d4] hover:bg-[#d6ecff]"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              Bookshop
            </button>
          </div>
        </div>
      </section>

      {/* Step 2: Purchased Digital Library & Order History */}
      <section className="rounded-3xl border border-[#f0e2c6] bg-white p-6 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#2d1e12]">
              2. Purchased Digital Library &amp; Order History
            </h2>
            <p className="mt-1 text-sm text-[#6b4f39]">
              Every verified Stripe digital order completed in this browser appears here for easy
              re-download anytime.
            </p>
          </div>
          <button
            onClick={onOpenShop}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#f26a2e] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#dc561b]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Visit Bookshop
          </button>
        </div>

        {store.savedOrders.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-dashed border-[#e3d2b0] bg-[#fffdf8] p-6 text-center text-sm text-[#6b4f39]">
            No digital orders recorded on this device yet. When you complete a Stripe checkout in
            Bennie&apos;s Bookshop, your instant PDF downloads are saved right here!
          </div>
        ) : (
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {store.savedOrders.map((order) => (
              <div
                key={order.sessionId}
                className="flex flex-col justify-between rounded-2xl border border-[#f0e2c6] bg-[#fffdf8] p-4"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-[#8c6a4a]">
                    <span>{new Date(order.purchasedAt).toLocaleDateString()}</span>
                    <span className="text-emerald-700">
                      Paid · ${(order.amountTotalCents / 100).toFixed(2)}
                    </span>
                  </div>
                  <ul className="mt-2 space-y-1 text-sm font-extrabold text-[#2d1e12]">
                    {order.titles.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
                <a
                  href={`/?purchase=success&session_id=${encodeURIComponent(order.sessionId)}`}
                  className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#2f96eb] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#1f80d4]"
                >
                  <Download className="h-3.5 w-3.5" />
                  Open Download Center
                </a>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Step 3: Book Collection Tracker & Favorites / Wish List */}
      <section className="rounded-3xl border border-[#f0e2c6] bg-white p-6 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#2d1e12]">
              3. Book Collection Tracker &amp; Wish List
            </h2>
            <p className="mt-1 text-sm text-[#6b4f39]">
              Track which of Bennie&apos;s 250 stories your family owns and heart upcoming favorites
              for your wish list.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-extrabold">
            <span className="rounded-full bg-[#e6f6ec] px-3 py-1 text-[#1c6b42]">
              Owned: {store.ownedBooks.length}/250
            </span>
            <span className="rounded-full bg-[#ffe8ef] px-3 py-1 text-[#c23b68]">
              Wish List: {store.wishlistBooks.length}
            </span>
          </div>
        </div>

        {/* Volume Tabs */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((v) => (
            <button
              key={v}
              onClick={() => setActiveVolume(v)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold transition ${
                activeVolume === v
                  ? "bg-[#2f96eb] text-white"
                  : "bg-[#fff8e6] text-[#5c3d24] hover:bg-[#ffefc2]"
              }`}
            >
              Volume {v}
            </button>
          ))}
        </div>

        <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {volumeBooks.map((book) => {
            const owned = store.ownedBooks.includes(book.bookNumber);
            const wished = store.wishlistBooks.includes(book.bookNumber);
            return (
              <div
                key={book.bookNumber}
                className="flex items-center justify-between gap-2 rounded-2xl border border-[#f0e2c6] bg-[#fffdf8] px-3.5 py-3"
              >
                <div className="min-w-0">
                  <div className="truncate text-xs font-extrabold text-[#2d1e12]">
                    {book.title}
                  </div>
                  <div className="text-[11px] font-semibold text-[#8c6a4a]">{book.theme}</div>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    onClick={() => toggleOwnedBook(book.bookNumber)}
                    title={owned ? "Owned" : "Mark as Owned"}
                    className={`rounded-full p-1.5 transition ${
                      owned
                        ? "bg-[#22965c] text-white"
                        : "bg-[#f3ede0] text-[#7a6450] hover:bg-[#dff4e8]"
                    }`}
                  >
                    <BookCheck className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => toggleWishlistBook(book.bookNumber)}
                    title={wished ? "In Wish List" : "Add to Wish List"}
                    className={`rounded-full p-1.5 transition ${
                      wished
                        ? "bg-rose-500 text-white"
                        : "bg-[#f3ede0] text-[#7a6450] hover:bg-rose-100"
                    }`}
                  >
                    <Heart className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {wishlistBookDetails.length > 0 && (
          <div className="mt-5 rounded-2xl bg-[#fff5f8] p-4">
            <div className="text-xs font-extrabold text-rose-700">
              Your Family Wish List ({wishlistBookDetails.length})
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {wishlistBookDetails.map((b) => (
                <span
                  key={b.bookNumber}
                  className="rounded-full bg-white px-3 py-1 text-xs font-bold text-[#2d1e12] shadow-2xs"
                >
                  {b.title}
                </span>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
