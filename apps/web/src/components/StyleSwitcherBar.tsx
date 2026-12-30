export type SiteStyle = "bluey" | "pbskids" | "petethecat" | "drseuss" | "storyline";

export interface SiteStyleOption {
  id: SiteStyle;
  num: string;
  label: string;
  tagline: string;
}

export const SITE_STYLES: SiteStyleOption[] = [
  {
    id: "bluey",
    num: "1",
    label: "Bluey Style",
    tagline: "Full-bleed Whiskerly Woods scene + floating white welcome card",
  },
  {
    id: "pbskids",
    num: "2",
    label: "PBS KIDS Style",
    tagline: "Giant circular kid buttons + colorful character & book strip",
  },
  {
    id: "petethecat",
    num: "3",
    label: "Pete the Cat Style",
    tagline: "Sky banner + green menu bar + sunny yellow Featured Book hero",
  },
  {
    id: "drseuss",
    num: "4",
    label: "Dr. Seuss Style",
    tagline: "Centered-logo header + full-bleed hero + bold 3-column tiles",
  },
  {
    id: "storyline",
    num: "5",
    label: "Storyline Online Style",
    tagline: "Clean white library + searchable horizontal book-cover rows",
  },
];

interface StyleSwitcherBarProps {
  activeStyle: SiteStyle;
  onSelectStyle: (style: SiteStyle) => void;
}

export function StyleSwitcherBar({ activeStyle, onSelectStyle }: StyleSwitcherBarProps) {
  return (
    <div
      role="region"
      aria-label="Compare 5 children's website styles"
      className="no-print border-b border-[#253245] bg-[#182230] px-3 py-2 text-white"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-extrabold tracking-wide text-[#ffd84d] uppercase">
          Compare 5 Styles:
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          {SITE_STYLES.map((opt) => {
            const active = activeStyle === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSelectStyle(opt.id)}
                title={opt.tagline}
                aria-pressed={active}
                className={`rounded-full px-3 py-1 text-xs font-extrabold transition ${
                  active
                    ? "bg-[#ffd84d] text-[#182230] shadow-xs"
                    : "bg-white/10 text-white/90 hover:bg-white/20"
                }`}
              >
                {opt.num}. {opt.label.replace(" Style", "")}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
