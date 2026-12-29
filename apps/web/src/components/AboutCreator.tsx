import { BookOpen, Compass, Crown, Heart, ShoppingBag, Sparkles } from "lucide-react";
import { ECOSYSTEM_META } from "@bennie/canon";
import type { AppTab } from "./Navbar";

interface AboutCreatorProps {
  onNavigate: (tab: AppTab, storyId?: string) => void;
}

export function AboutCreator({ onNavigate }: AboutCreatorProps) {
  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-[2rem] border border-[#f0e2c6] bg-gradient-to-br from-[#fff8de] via-white to-[#ecfaf1] p-6 shadow-xs sm:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="art-plate overflow-hidden rounded-3xl border-4 border-white bg-white p-2">
              <img
                src="/art/bennie-meadow-rainbow.jpg"
                alt="Bennie the Cat beneath a hand-painted watercolor rainbow"
                className="w-full rounded-2xl object-cover"
              />
            </div>
          </div>

          <div className="space-y-4 lg:col-span-7">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#e9f8ee] px-3.5 py-1 text-xs font-extrabold text-[#287d43]">
              <Heart className="h-3.5 w-3.5 text-[#f26a2e]" />
              ABOUT THE CREATOR &amp; AUTHOR
            </div>
            <h1 className="font-display text-3xl font-bold text-[#2d1e12] sm:text-4xl">
              Josie M. Morris
            </h1>
            <p className="text-sm leading-relaxed text-[#4f3d2e] sm:text-base">
              Creator of <strong>Bennie the Cat</strong> and Founder &amp; CEO of{" "}
              <strong>{ECOSYSTEM_META.mediaCompany}</strong>. Josie created{" "}
              <strong>Whiskerly Woods</strong> so every child has a bright, gentle, ad-free place to
              practice early reading, name big feelings with Bennie&apos;s Magical Blue Bow, and
              discover that being calm and kind helps feelings grow.
            </p>
            <p className="text-sm leading-relaxed text-[#5c4330]">
              Every storybook, song, printable, and landmark in Whiskerly Woods is designed around
              protected canon continuity — keeping Bennie&apos;s family, 18 woodland animal friends,
              and 52 cozy locations warm, consistent, and reassuring for ages 4–8.
            </p>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <button
                onClick={() => onNavigate("stories", "book-001-lost-toy")}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#f26a2e] px-5 py-2.5 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#dc561b]"
              >
                <BookOpen className="h-3.5 w-3.5" />
                Read Bennie&apos;s First Story
              </button>
              <button
                onClick={() => onNavigate("shop")}
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#2f96eb] bg-white px-5 py-2.5 text-xs font-extrabold text-[#1e78c8] transition hover:bg-[#eef7ff]"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                Visit Bookshop
              </button>
              <button
                onClick={() => onNavigate("club")}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#f5c75d] bg-[#fff7d1] px-5 py-2.5 text-xs font-extrabold text-[#8a4d09] transition hover:bg-[#ffefaa]"
              >
                <Crown className="h-3.5 w-3.5" />
                Join Little Paws Club
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-3">
        <div className="rounded-3xl border border-[#e7eef5] bg-white p-6 shadow-2xs">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e7f4ff] text-[#1e78c8]">
            <Sparkles className="h-5 w-5" />
          </div>
          <h2 className="mt-3 font-display text-xl font-bold text-[#2d1e12]">
            Emotional Learning First
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[#5c4330]">
            Bennie&apos;s Magical Blue Bow helps young readers recognize feelings — happy, worried,
            frustrated, brave, or calm — and practice gentle breathing together.
          </p>
        </div>

        <div className="rounded-3xl border border-[#e7eef5] bg-white p-6 shadow-2xs">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e9f8ee] text-[#287d43]">
            <Compass className="h-5 w-5" />
          </div>
          <h2 className="mt-3 font-display text-xl font-bold text-[#2d1e12]">
            One Connected World
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[#5c4330]">
            Every cottage, trail, and character home stays fixed across all 250 planned storybooks,
            so children feel right at home in Whiskerly Woods.
          </p>
        </div>

        <div className="rounded-3xl border border-[#e7eef5] bg-white p-6 shadow-2xs">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#fff3cc] text-[#9b6000]">
            <Heart className="h-5 w-5" />
          </div>
          <h2 className="mt-3 font-display text-xl font-bold text-[#2d1e12]">
            100% Kid-Safe &amp; Ad-Free
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[#5c4330]">
            No third-party ads or cluttered popups. Parents stay in control of shopping and club
            settings while children read, sing, paint, and play safely.
          </p>
        </div>
      </section>
    </div>
  );
}
