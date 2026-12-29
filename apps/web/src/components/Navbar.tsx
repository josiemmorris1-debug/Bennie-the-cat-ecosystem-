import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  ChevronDown,
  Compass,
  Crown,
  Heart,
  Home,
  Library,
  Lock,
  Menu,
  Music,
  Printer,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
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
  | "studio";

interface NavbarProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  onOpenStickers?: () => void;
  onOpenCart?: () => void;
}

const PRIMARY_NAV: Array<{ id: AppTab; label: string; icon: typeof Home }> = [
  { id: "home", label: "Home", icon: Home },
  { id: "stories", label: "Read-Along", icon: BookOpen },
  { id: "play", label: "Play & Feelings", icon: Heart },
  { id: "shop", label: "Bookshop", icon: ShoppingBag },
];

const EXPLORE_NAV: Array<{ id: AppTab; label: string; desc: string; icon: typeof Compass }> = [
  { id: "atlas", label: "World Atlas", desc: "Explore all 52 Whiskerly Woods places", icon: Compass },
  { id: "phonics", label: "Phonics Games", desc: "Sound tiles & sight-word wall", icon: Sparkles },
  { id: "sing", label: "Sing With Bennie", desc: "Music House songs & rhythm pads", icon: Music },
  { id: "bible", label: "World Bible", desc: "Characters, Blue Bow & feelings", icon: Library },
  { id: "printables", label: "Printables", desc: "Maps, flashcards & coloring sheets", icon: Printer },
  { id: "club", label: "Little Paws Club", desc: "Family account, downloads & wish list", icon: Crown },
];

export function Navbar({ activeTab, onSelectTab, onOpenStickers, onOpenCart }: NavbarProps) {
  const rewards = useKidRewards();
  const { cartCount } = useCommerceStore();
  const [exploreOpen, setExploreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isExploreActive = EXPLORE_NAV.some((item) => item.id === activeTab);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setExploreOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const chooseTab = (tab: AppTab) => {
    setExploreOpen(false);
    setMobileOpen(false);
    onSelectTab(tab);
  };

  return (
    <header className="no-print sticky top-0 z-30 border-b border-[#f0e2c6] bg-white/95 shadow-[0_6px_24px_-16px_rgba(45,30,18,0.18)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <button
          onClick={() => chooseTab("home")}
          className="group flex items-center gap-3 text-left"
        >
          <img
            src="/art/bennie-meadow-rainbow.jpg"
            alt="Bennie the Cat"
            className="h-10 w-10 rounded-full object-cover ring-2 ring-[#ffd24c] transition group-hover:scale-105"
          />
          <div className="leading-tight">
            <span className="block font-display text-lg font-bold tracking-tight text-[#2d1e12]">
              Bennie the Cat
            </span>
            <span className="hidden text-[11px] font-bold text-[#2f96eb] sm:block">
              Whiskerly Woods Storybook World
            </span>
          </div>
        </button>

        {/* Desktop Primary Navigation (ordered flow) */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {PRIMARY_NAV.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => chooseTab(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-bold transition ${
                  active
                    ? "bg-[#2f96eb] text-white shadow-xs"
                    : "text-[#3d2817] hover:bg-[#fff6cf] hover:text-[#2d1e12]"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </button>
            );
          })}

          {/* Explore Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setExploreOpen((o) => !o)}
              aria-expanded={exploreOpen}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-bold transition ${
                isExploreActive || exploreOpen
                  ? "bg-[#fff2b2] text-[#2d1e12]"
                  : "text-[#3d2817] hover:bg-[#fff6cf] hover:text-[#2d1e12]"
              }`}
            >
              <span>Explore</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${exploreOpen ? "rotate-180" : ""}`}
              />
            </button>

            {exploreOpen && (
              <div className="absolute right-0 mt-2 w-72 overflow-hidden rounded-2xl border border-[#f0e2c6] bg-white p-2 shadow-xl">
                {EXPLORE_NAV.map((item, idx) => {
                  const Icon = item.icon;
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => chooseTab(item.id)}
                      className={`flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                        active ? "bg-[#e9f5ff]" : "hover:bg-[#fff9e3]"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                          active
                            ? "bg-[#2f96eb] text-white"
                            : "bg-[#fff6cf] text-[#c85a17]"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span>
                        <span className="block text-sm font-extrabold text-[#2d1e12]">
                          {idx + 1}. {item.label}
                        </span>
                        <span className="block text-xs text-[#6c4f37]">{item.desc}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        {/* Right Utilities */}
        <div className="flex items-center gap-2">
          {onOpenCart && (
            <button
              onClick={() => {
                setExploreOpen(false);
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
              setExploreOpen(false);
              setMobileOpen(false);
              if (onOpenStickers) {
                onOpenStickers();
              } else {
                onSelectTab("play");
              }
            }}
            title="View your Stars & Sticker Book"
            className="inline-flex items-center gap-1 rounded-full border border-[#ffd24c] bg-[#fff7cc] px-3 py-1.5 text-xs font-extrabold text-[#8a4d09] transition hover:bg-[#ffef9e]"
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
            aria-label="Toggle menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#3d2817] hover:bg-[#fff6cf] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Clean Drawer */}
      {mobileOpen && (
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-[#f0e2c6] bg-white px-4 py-4 shadow-lg md:hidden">
          <div className="grid grid-cols-2 gap-2">
            {[...PRIMARY_NAV, ...EXPLORE_NAV].map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => chooseTab(item.id)}
                  className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold transition ${
                    active
                      ? "bg-[#2f96eb] text-white"
                      : "bg-[#fffaf0] text-[#3d2817] hover:bg-[#fff2b2]"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
          <button
            onClick={() => chooseTab("studio")}
            className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#e6d7ba] bg-[#fffaf0] py-2.5 text-xs font-bold text-[#5c4330]"
          >
            <Lock className="h-3.5 w-3.5" />
            <span>Grown-Ups / Master Studio</span>
          </button>
        </div>
      )}
    </header>
  );
}
