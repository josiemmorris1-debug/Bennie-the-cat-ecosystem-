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
import type { SiteStyle } from "./StyleSwitcherBar";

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
  siteStyle?: SiteStyle;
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

export function Navbar({
  activeTab,
  siteStyle = "petethecat",
  onSelectTab,
  onOpenStickers,
  onOpenCart,
}: NavbarProps) {
  const rewards = useKidRewards();
  const { cartCount } = useCommerceStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const chooseTab = (tab: AppTab) => {
    setMobileOpen(false);
    onSelectTab(tab);
  };

  const renderUtilities = (darkSurface = false) => (
    <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
      {onOpenCart && (
        <button
          onClick={() => {
            setMobileOpen(false);
            onOpenCart();
          }}
          aria-label={`Open shopping cart (${cartCount} items)`}
          className={`relative inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-extrabold transition ${
            darkSurface
              ? "border-white/30 bg-white/15 text-white hover:bg-white/25"
              : "border-[#f0d8a8] bg-white text-[#2d1e12] hover:bg-[#fff6cf]"
          }`}
        >
          <ShoppingCart className={`h-4 w-4 ${darkSurface ? "text-[#ffd84d]" : "text-[#f26a2e]"}`} />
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
            : darkSurface
              ? "border-white/30 bg-white/15 text-white hover:bg-white/25"
              : "border-[#e6d7ba] bg-white text-[#5c4330] hover:bg-[#fff6cf]"
        }`}
      >
        <Lock className="h-3.5 w-3.5" />
        <span>Grown-Ups</span>
      </button>

      <button
        onClick={() => setMobileOpen((o) => !o)}
        aria-label={mobileOpen ? "Close menu" : "Open menu"}
        className={`inline-flex h-10 w-10 items-center justify-center rounded-full border lg:hidden ${
          darkSurface
            ? "border-white/30 bg-white/15 text-white"
            : "border-[#e6d7ba] bg-white text-[#2d1e12]"
        }`}
      >
        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>
    </div>
  );

  const renderMobileDrawer = () =>
    mobileOpen && (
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
    );

  // STYLE 3: PETE THE CAT — Sky-blue banner + solid vibrant grass-green menu bar
  if (siteStyle === "petethecat") {
    return (
      <header className="no-print sticky top-0 z-30 shadow-md">
        <div className="bg-gradient-to-b from-[#25b2e8] to-[#5cccf5] px-4 py-2.5">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
            <button
              onClick={() => chooseTab("home")}
              className="group flex items-center gap-3 text-left"
            >
              <img
                src="/art/bennie-meadow-rainbow.jpg"
                alt="Bennie the Cat"
                className="h-11 w-11 rounded-full object-cover ring-4 ring-white shadow-sm transition group-hover:scale-105"
              />
              <div>
                <span className="block font-display text-2xl leading-none font-extrabold tracking-tight text-white drop-shadow-[0_2px_0_rgba(20,76,120,0.45)] sm:text-3xl">
                  Bennie <span className="text-[#ffe45e]">the</span> Cat
                </span>
                <span className="hidden text-xs font-extrabold text-white/95 sm:block">
                  Whiskerly Woods 24-Page Storybooks
                </span>
              </div>
            </button>
            {renderUtilities(true)}
          </div>
        </div>
        <div className="bg-[#5aa81c]">
          <nav
            aria-label="Main website sections"
            className="mx-auto hidden max-w-6xl items-center justify-center gap-1 px-4 lg:flex"
          >
            {TOP_SECTIONS.map((item) => {
              const active = item.matches.includes(activeTab);
              return (
                <button
                  key={item.id}
                  onClick={() => chooseTab(item.id)}
                  className={`px-4 py-2.5 text-xs font-extrabold tracking-wider uppercase transition xl:text-sm ${
                    active
                      ? "bg-[#1959b8] text-white"
                      : "text-white hover:bg-[#498f13]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
        {renderMobileDrawer()}
      </header>
    );
  }

  // STYLE 2: PBS KIDS — Royal-blue curved header with round badge logo
  if (siteStyle === "pbskids") {
    return (
      <header className="no-print sticky top-0 z-30 bg-[#142582] py-2.5 text-white shadow-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => chooseTab("home")}
            className="group flex items-center gap-2.5 text-left"
          >
            <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-[#2f96eb] ring-4 ring-[#8ce02c] transition group-hover:scale-105">
              <img
                src="/art/bennie-meadow-rainbow.jpg"
                alt="Bennie the Cat"
                className="h-full w-full object-cover"
              />
            </span>
            <div className="leading-tight">
              <span className="block font-display text-lg font-extrabold tracking-tight text-[#8ce02c] sm:text-xl">
                BENNIE
              </span>
              <span className="block text-[11px] font-extrabold tracking-widest text-white uppercase">
                THE CAT KIDS
              </span>
            </div>
          </button>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main website sections">
            {TOP_SECTIONS.map((item) => {
              const Icon = item.icon;
              const active = item.matches.includes(activeTab);
              return (
                <button
                  key={item.id}
                  onClick={() => chooseTab(item.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-extrabold transition xl:text-sm ${
                    active
                      ? "bg-[#ffd84d] text-[#142582]"
                      : "text-white hover:bg-white/15"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {renderUtilities(true)}
        </div>
        {renderMobileDrawer()}
      </header>
    );
  }

  // STYLE 4: DR. SEUSS — Vibrant tangerine-coral bar with centered logo (no red!)
  if (siteStyle === "drseuss") {
    const leftTabs = TOP_SECTIONS.slice(0, 3);
    const rightTabs = TOP_SECTIONS.slice(3);
    return (
      <header className="no-print sticky top-0 z-30 bg-[#f26a2e] py-2.5 text-white shadow-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary left navigation">
            {leftTabs.map((item) => {
              const active = item.matches.includes(activeTab);
              return (
                <button
                  key={item.id}
                  onClick={() => chooseTab(item.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold transition xl:text-sm ${
                    active ? "bg-white text-[#c84d18]" : "text-white hover:bg-white/15"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <button
            onClick={() => chooseTab("home")}
            className="flex items-center gap-2 text-center"
          >
            <img
              src="/art/bennie-meadow-rainbow.jpg"
              alt="Bennie the Cat"
              className="h-9 w-9 rounded-full object-cover ring-2 ring-white"
            />
            <span className="font-display text-xl font-extrabold tracking-tight text-white sm:text-2xl">
              Bennie the Cat
            </span>
          </button>

          <div className="flex items-center gap-2">
            <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary right navigation">
              {rightTabs.map((item) => {
                const active = item.matches.includes(activeTab);
                return (
                  <button
                    key={item.id}
                    onClick={() => chooseTab(item.id)}
                    className={`rounded-full px-3 py-1.5 text-xs font-extrabold transition xl:text-sm ${
                      active ? "bg-white text-[#c84d18]" : "text-white hover:bg-white/15"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
            {renderUtilities(true)}
          </div>
        </div>
        {renderMobileDrawer()}
      </header>
    );
  }

  // STYLE 5: STORYLINE ONLINE — Crisp white library header with warm gold emblem
  if (siteStyle === "storyline") {
    return (
      <header className="no-print sticky top-0 z-30 border-b border-[#ece5d8] bg-white shadow-2xs">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => chooseTab("home")}
            className="flex items-center gap-2.5 rounded-xl bg-[#2f96eb] px-3.5 py-2 text-left text-white shadow-xs transition hover:bg-[#1e7fd1]"
          >
            <img
              src="/art/bennie-meadow-rainbow.jpg"
              alt="Bennie the Cat"
              className="h-8 w-8 rounded-full object-cover ring-2 ring-white"
            />
            <span className="font-display text-base font-bold tracking-tight sm:text-lg">
              Bennie Library
            </span>
          </button>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main website sections">
            {TOP_SECTIONS.map((item) => {
              const active = item.matches.includes(activeTab);
              return (
                <button
                  key={item.id}
                  onClick={() => chooseTab(item.id)}
                  className={`rounded-lg px-3 py-2 text-xs font-extrabold transition xl:text-sm ${
                    active
                      ? "bg-[#e8f5ff] text-[#1768b5]"
                      : "text-[#3d2817] hover:bg-[#f7f4ee]"
                  }`}
                >
                  {item.label === "Books" ? "All Books" : item.label}
                </button>
              );
            })}
          </nav>

          {renderUtilities(false)}
        </div>
        {renderMobileDrawer()}
      </header>
    );
  }

  // STYLE 1: BLUEY — Floating white rounded pill bar over sky-blue header
  return (
    <header className="no-print sticky top-0 z-30 bg-[#52b6f5] py-2.5 shadow-[0_8px_24px_-14px_rgba(24,84,140,0.45)]">
      <div className="mx-auto max-w-6xl px-3 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between gap-2 rounded-full bg-white px-3 shadow-[0_8px_20px_-8px_rgba(24,84,140,0.3)] sm:gap-3 sm:px-4">
          <button
            onClick={() => chooseTab("home")}
            className="group flex min-w-0 items-center gap-2 text-left sm:gap-2.5"
          >
            <img
              src="/art/bennie-meadow-rainbow.jpg"
              alt="Bennie the Cat"
              className="h-9 w-9 shrink-0 rounded-full object-cover ring-2 ring-[#52b6f5] transition group-hover:scale-105 sm:h-10 sm:w-10"
            />
            <span className="truncate font-display text-lg font-extrabold tracking-tight text-[#2f96eb] sm:text-xl">
              BENNIE
            </span>
          </button>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main website sections">
            {TOP_SECTIONS.map((item) => {
              const active = item.matches.includes(activeTab);
              return (
                <button
                  key={item.id}
                  onClick={() => chooseTab(item.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold tracking-wide uppercase transition xl:text-sm ${
                    active
                      ? "bg-[#2f96eb] text-white"
                      : "text-[#364156] hover:bg-[#eaf6ff] hover:text-[#1e78c8]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {renderUtilities(false)}
        </div>
      </div>
      {renderMobileDrawer()}
    </header>
  );
}
