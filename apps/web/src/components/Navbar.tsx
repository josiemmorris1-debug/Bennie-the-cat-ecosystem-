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
    <header className="no-print sticky top-0 z-30 border-b border-[#e8dcc8] bg-[#fffdf8]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <button
          onClick={() => onSelectTab("home")}
          className="flex items-center gap-2.5 text-left transition hover:opacity-85"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-600 text-xl shadow-sm">
            🎀
          </span>
          <div>
            <div className="font-display text-lg font-bold leading-tight text-[#2b241d]">
              Bennie the Cat
            </div>
            <div className="text-xs font-semibold text-blue-700">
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
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-[#574a3c] hover:bg-[#f3eadb]"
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
