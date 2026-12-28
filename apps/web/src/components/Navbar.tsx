import {
  BookOpen,
  Compass,
  Crown,
  Home,
  Library,
  Music,
  Printer,
  Sparkles,
} from "lucide-react";

export type AppTab =
  | "home"
  | "atlas"
  | "stories"
  | "phonics"
  | "sing"
  | "bible"
  | "studio"
  | "printables";

interface NavbarProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
}

const NAV_ITEMS: Array<{ id: AppTab; label: string; icon: typeof Home }> = [
  { id: "home", label: "Home", icon: Home },
  { id: "atlas", label: "World Atlas", icon: Compass },
  { id: "stories", label: "Read-Along", icon: BookOpen },
  { id: "phonics", label: "Phonics Games", icon: Sparkles },
  { id: "sing", label: "Sing With Bennie", icon: Music },
  { id: "bible", label: "World Bible", icon: Library },
  { id: "studio", label: "Master Studio", icon: Crown },
  { id: "printables", label: "Printables", icon: Printer },
];

export function Navbar({ activeTab, onSelectTab }: NavbarProps) {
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

        <nav className="flex flex-wrap items-center gap-1.5" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-bold transition ${
                  active
                    ? "bg-gradient-to-b from-[#49a7e0] to-[#2e85be] text-white shadow-sm ring-2 ring-[#f5ce63]/70"
                    : "text-[#5c3d24] hover:bg-[#f6e6c2] hover:text-[#3d2817]"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
