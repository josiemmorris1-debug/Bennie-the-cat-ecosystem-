import {
  BookOpen,
  Compass,
  Heart,
  Home,
  Library,
  Lock,
  Music,
  Printer,
  ShoppingBag,
  Sparkles,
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

const KID_NAV_ITEMS: Array<{ id: AppTab; label: string; icon: typeof Home }> = [
  { id: "home", label: "Home", icon: Home },
  { id: "play", label: "Play & Feelings", icon: Heart },
  { id: "atlas", label: "World Atlas", icon: Compass },
  { id: "stories", label: "Read-Along", icon: BookOpen },
  { id: "phonics", label: "Phonics", icon: Sparkles },
  { id: "sing", label: "Sing", icon: Music },
  { id: "bible", label: "World Bible", icon: Library },
  { id: "shop", label: "Bookshop", icon: ShoppingBag },
  { id: "printables", label: "Printables", icon: Printer },
];

export function Navbar({ activeTab, onSelectTab, onOpenStickers }: NavbarProps) {
  const rewards = useKidRewards();

  return (
    <header className="no-print sticky top-0 z-30 border-b border-[#e2c99e] bg-[#fff9ec]/95 shadow-[0_6px_20px_-14px_rgba(74,49,30,0.3)] backdrop-blur">
      <div className="watercolor-rainbow-bar h-1.5 w-full" />
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <button
          onClick={() => onSelectTab("home")}
          className="flex items-center gap-3 text-left transition hover:opacity-90"
        >
          <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border-2 border-[#3f9cd8] bg-[#fdf3d7] shadow-sm">
            <img
              src="/art/bennie-meadow-rainbow.jpg"
              alt="Bennie the Cat with her sparkly blue bow"
              className="h-full w-full scale-125 object-cover object-center"
            />
          </span>
          <div>
            <div className="font-display text-lg font-bold leading-tight text-[#3d2817]">
              Bennie the Cat
            </div>
            <div className="text-xs font-bold text-[#8c4b23]">
              Whiskerly Woods · Learning to read is fun
            </div>
          </div>
        </button>

        <nav className="flex flex-wrap items-center gap-1" aria-label="Main navigation">
          {KID_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition sm:text-sm ${
                  active
                    ? "bg-gradient-to-b from-[#49a7e0] to-[#2e85be] text-white shadow-sm ring-2 ring-[#f5ce63]/70"
                    : "text-[#5c3d24] hover:bg-[#f6e6c2] hover:text-[#3d2817]"
                }`}
              >
                <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span>{item.label}</span>
              </button>
            );
          })}

          <button
            onClick={onOpenStickers}
            title="Your Bennie Star & Sticker Book"
            className="ml-1 inline-flex items-center gap-1 rounded-full border border-[#e3c376] bg-[#fff5d6] px-2.5 py-1.5 text-xs font-extrabold text-[#7d4910] hover:bg-[#fce9b3]"
          >
            <span>⭐</span>
            <span>{rewards.stars}</span>
          </button>

          <button
            onClick={() => onSelectTab("studio")}
            className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-extrabold transition ${
              activeTab === "studio"
                ? "border-[#2f5b4e] bg-[#2f5b4e] text-white"
                : "border-[#d8c7ab] bg-[#fbf3e1] text-[#6c4f37] hover:bg-[#f2e2c2]"
            }`}
          >
            <Lock className="h-3 w-3" />
            <span>Grown-Ups</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
