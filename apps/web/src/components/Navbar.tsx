import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  ChevronDown,
  Compass,
  Heart,
  Home,
  Library,
  Lock,
  Menu,
  Music,
  Printer,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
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
  | "printables"
  | "studio";

interface NavbarProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  onOpenStickers: () => void;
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
];

export function Navbar({ activeTab, onSelectTab, onOpenStickers }: NavbarProps) {
  const rewards = useKidRewards();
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
    <header className="no-print sticky top-0 z-30 border-b border-[#eadbc2]/80 bg-[#faf4e6]/90 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <button
          onClick={() => chooseTab("home")}
          className="flex shrink-0 items-center gap-2.5 text-left transition hover:opacity-85"
        >
          <span className="h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-[#3f9cd8]/80 bg-[#fdf3d7] shadow-xs">
            <img
              src="/art/bennie-meadow-rainbow.jpg"
              alt="Bennie the Cat with her sparkly blue bow"
              className="h-full w-full scale-125 object-cover object-center"
            />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-[#3d2817] sm:text-xl">
            Bennie the Cat
          </span>
        </button>

        {/* Desktop Single-Row Navigation */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {PRIMARY_NAV.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => chooseTab(item.id)}
                className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                  active
                    ? "bg-[#3f9cd8] text-white shadow-xs"
                    : "text-[#5c3d24] hover:bg-[#efe3ca]/80 hover:text-[#3d2817]"
                }`}
              >
                {item.label}
              </button>
            );
          })}

          {/* Explore Dropdown for Secondary Rooms */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setExploreOpen((o) => !o)}
              aria-expanded={exploreOpen}
              className={`inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-bold transition ${
                isExploreActive || exploreOpen
                  ? "bg-[#3f9cd8] text-white shadow-xs"
                  : "text-[#5c3d24] hover:bg-[#efe3ca]/80 hover:text-[#3d2817]"
              }`}
            >
              <span>Explore</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${exploreOpen ? "rotate-180" : ""}`}
              />
            </button>

            {exploreOpen && (
              <div className="absolute right-0 mt-2 w-72 overflow-hidden rounded-2xl border border-[#e5d3b3] bg-[#fffdf7] p-2 shadow-xl">
                {EXPLORE_NAV.map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => chooseTab(item.id)}
                      className={`flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                        active ? "bg-[#eaf6fd] text-[#1e608a]" : "hover:bg-[#f7eedb]"
                      }`}
                    >
                      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#3f9cd8]" />
                      <div>
                        <div className="text-sm font-bold text-[#3d2817]">{item.label}</div>
                        <div className="text-xs text-[#7c5f43]">{item.desc}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        {/* Right Utility Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setExploreOpen(false);
              setMobileOpen(false);
              onOpenStickers();
            }}
            title="Your Bennie Star & Sticker Book"
            className="inline-flex items-center gap-1 rounded-full bg-[#fff5d6] px-3 py-1.5 text-xs font-extrabold text-[#7d4910] ring-1 ring-[#e8cf8a] transition hover:bg-[#fceab8]"
          >
            <span>⭐</span>
            <span>{rewards.stars}</span>
          </button>

          <button
            onClick={() => chooseTab("studio")}
            className={`hidden items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition sm:inline-flex ${
              activeTab === "studio"
                ? "bg-[#2f5b4e] text-white"
                : "text-[#6c4f37] ring-1 ring-[#dfcfb4] hover:bg-[#efe3ca]/70"
            }`}
          >
            <Lock className="h-3 w-3" />
            <span>Grown-Ups</span>
          </button>

          <button
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#5c3d24] hover:bg-[#efe3ca] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Clean Drawer */}
      {mobileOpen && (
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-[#eadbc2] bg-[#fffdf7] px-4 py-4 md:hidden">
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
                      ? "bg-[#3f9cd8] text-white"
                      : "bg-[#faf4e6] text-[#4c331e] hover:bg-[#f2e4c7]"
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
            className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#dfcfb4] py-2 text-xs font-bold text-[#6c4f37]"
          >
            <Lock className="h-3.5 w-3.5" />
            <span>Grown-Ups / Master Studio</span>
          </button>
        </div>
      )}
    </header>
  );
}
