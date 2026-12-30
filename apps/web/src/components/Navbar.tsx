import { useState } from "react";
import {
  BookOpen,
  Compass,
  Crown,
  Heart,
  Home,
  Lock,
  Menu,
  ShoppingBag,
  ShoppingCart,
  UserRound,
  X,
} from "lucide-react";
import { useCommerceStore } from "../utils/commerceStore";
import { useKidRewards } from "../utils/kidRewards";

export type AppTab =
  | "home"
  | "play"
  | "atlas"
  | "stories"
  | "phonics"
  | "sing"
  | "bible"
  | "shop"
  | "club"
  | "printables"
  | "about"
  | "studio";

interface NavbarProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  onOpenStickers?: () => void;
  onOpenCart?: () => void;
}

interface TopSection {
  id: AppTab;
  label: string;
  desc: string;
  icon: typeof Home;
  matches: AppTab[];
}

const TOP_SECTIONS: TopSection[] = [
  {
    id: "home",
    label: "Home",
    desc: "Welcome to Whiskerly Woods",
    icon: Home,
    matches: ["home"],
  },
  {
    id: "stories",
    label: "Books",
    desc: "24-Page Books & Phonics",
    icon: BookOpen,
    matches: ["stories", "phonics"],
  },
  {
    id: "play",
    label: "Play",
    desc: "Feelings, Games, Music & Printables",
    icon: Heart,
    matches: ["play", "sing", "printables"],
  },
  {
    id: "atlas",
    label: "World",
    desc: "4-Season Atlas & Characters",
    icon: Compass,
    matches: ["atlas", "bible"],
  },
  {
    id: "shop",
    label: "Shop",
    desc: "Books & Digital Packs",
    icon: ShoppingBag,
    matches: ["shop"],
  },
  {
    id: "club",
    label: "Club",
    desc: "Little Paws Family Hub",
    icon: Crown,
    matches: ["club"],
  },
  {
    id: "about",
    label: "About",
    desc: "Creator Josie M. Morris",
    icon: UserRound,
    matches: ["about"],
  },
];

export function Navbar({ activeTab, onSelectTab, onOpenStickers, onOpenCart }: NavbarProps) {
  const rewards = useKidRewards();
  const { cartCount } = useCommerceStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const chooseTab = (tab: AppTab) => {
    setMobileOpen(false);
    onSelectTab(tab);
  };

  return (
    <header className="no-print sticky top-0 z-30 bg-gradient-to-r from-[#4eb4f7] via-[#349ce9] to-[#288ad9] py-2.5 shadow-[0_8px_24px_-14px_rgba(24,84,140,0.45)]">
      <div className="mx-auto max-w-6xl px-3 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between gap-2 rounded-full bg-white/98 px-3 shadow-[0_6px_18px_-8px_rgba(24,84,140,0.28)] ring-2 ring-white/70 sm:gap-3 sm:px-4">
        {/* Brand */}
        <button
          onClick={() => chooseTab("home")}
          className="group flex min-w-0 items-center gap-2 text-left sm:gap-2.5"
        >
          <img
            src="/art/bennie-meadow-rainbow.jpg"
            alt="Bennie the Cat"
            className="h-9 w-9 shrink-0 rounded-full object-cover ring-2 ring-[#ffd24c] transition group-hover:scale-105 sm:h-10 sm:w-10"
          />
          <div className="min-w-0 leading-tight">
            <span className="block truncate font-display text-base font-bold tracking-tight text-[#2d1e12] sm:text-lg">
              Bennie the Cat
            </span>
            <span className="hidden text-[11px] font-bold text-[#2f96eb] xl:block">
              Whiskerly Woods
            </span>
          </div>
        </button>

        {/* Desktop Direct Top-Level Sections — every area visible in one clean row */}
        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main website sections">
          {TOP_SECTIONS.map((item) => {
            const Icon = item.icon;
            const active = item.matches.includes(activeTab);
            return (
              <button
                key={item.id}
                onClick={() => chooseTab(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-extrabold transition xl:text-sm ${
                  active
                    ? "bg-[#2f9e5b] text-white shadow-xs"
                    : "text-[#3d2817] hover:bg-[#fff6cf] hover:text-[#2d1e12]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Utilities */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {onOpenCart && (
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenCart();
              }}
              aria-label={`Open shopping cart (${cartCount} items)`}
              className="relative inline-flex items-center gap-1.5 rounded-full border border-[#f0d8a8] bg-white px-3 py-1.5 text-xs font-extrabold text-[#2d1e12] transition hover:bg-[#fff6cf]"
            >
              <ShoppingCart className="h-4 w-4 text-[#f26a2e]" />
              <span className="hidden sm:inline">Cart</span>
              {cartCount > 0 && (
                <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#f26a2e] px-1 text-[11px] font-extrabold text-white">
                  {cartCount}
                </span>
              )}
            </button>
          )}

          <button
            onClick={() => {
              setMobileOpen(false);
              if (onOpenStickers) {
                onOpenStickers();
              } else {
                onSelectTab("play");
              }
            }}
            title="View your Stars & Sticker Book"
            className="inline-flex items-center gap-1 rounded-full border border-[#ffd24c] bg-[#fff7cc] px-2.5 py-1.5 text-xs font-extrabold text-[#8a4d09] transition hover:bg-[#ffef9e]"
          >
            <span>⭐</span>
            <span>{rewards.stars}</span>
          </button>

          <button
            onClick={() => chooseTab("studio")}
            className={`hidden items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition sm:inline-flex ${
              activeTab === "studio"
                ? "border-[#2f96eb] bg-[#2f96eb] text-white"
                : "border-[#e6d7ba] bg-white text-[#5c4330] hover:bg-[#fff6cf]"
            }`}
          >
            <Lock className="h-3.5 w-3.5" />
            <span>Grown-Ups</span>
          </button>

          <button
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e6d7ba] bg-white text-[#2d1e12] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        </div>
      </div>

      {/* Mobile / Tablet Section Menu */}
      {mobileOpen && (
        <div className="mx-3 mt-2 max-h-[calc(100vh-5rem)] overflow-y-auto rounded-3xl border border-[#f0e2c6] bg-white px-4 py-4 shadow-lg sm:mx-6 lg:hidden">
          <div className="grid gap-1.5">
            {TOP_SECTIONS.map((item) => {
              const Icon = item.icon;
              const active = item.matches.includes(activeTab);
              return (
                <button
                  key={item.id}
                  onClick={() => chooseTab(item.id)}
                  className={`flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-left transition ${
                    active ? "bg-[#2f96eb] text-white" : "text-[#2d1e12] hover:bg-[#fff6cf]"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <div>
                    <div className="text-sm font-extrabold">{item.label}</div>
                    <div className={`text-[11px] ${active ? "text-white/90" : "text-[#6b4f39]"}`}>
                      {item.desc}
                    </div>
                  </div>
                </button>
              );
            })}
            <button
              onClick={() => chooseTab("studio")}
              className={`mt-1 flex items-center gap-3 rounded-2xl border px-3.5 py-2.5 text-left text-sm font-bold ${
                activeTab === "studio"
                  ? "border-[#2f96eb] bg-[#2f96eb] text-white"
                  : "border-[#e6d7ba] bg-[#fffdf7] text-[#5c4330]"
              }`}
            >
              <Lock className="h-4 w-4" />
              <span>Grown-Ups · Master Studio</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
