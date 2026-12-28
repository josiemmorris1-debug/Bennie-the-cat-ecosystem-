interface StorybookBannerProps {
  imageSrc: string;
  imageAlt: string;
  badge: string;
  title: string;
  subtitle: string;
  tone?: "honey" | "sage" | "sky" | "terracotta";
}

const TONE_CLASSES: Record<NonNullable<StorybookBannerProps["tone"]>, string> = {
  honey: "from-[#fff6d6] via-[#fff9ec] to-[#f2f6e8] border-[#e2c68f]",
  sage: "from-[#e6f1eb] via-[#fff9ec] to-[#fdf3d7] border-[#b8d1c5]",
  sky: "from-[#e5f4fc] via-[#fff9ec] to-[#fff4d6] border-[#b7d9ec]",
  terracotta: "from-[#fdece0] via-[#fff9ec] to-[#fff5d8] border-[#e8bfa0]",
};

export function StorybookBanner({
  imageSrc,
  imageAlt,
  badge,
  title,
  subtitle,
  tone = "honey",
}: StorybookBannerProps) {
  return (
    <div
      className={`no-print mb-6 overflow-hidden rounded-[1.75rem] border bg-gradient-to-r p-4 shadow-xs sm:p-5 ${TONE_CLASSES[tone]}`}
    >
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d8be8f] bg-[#fff9ec]/90 px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#8c4b23]">
            {badge}
          </span>
          <h1 className="mt-2 font-display text-2xl font-bold text-[#3d2817] sm:text-3xl">
            {title}
          </h1>
          <p className="mt-1 text-sm leading-relaxed text-[#6c4f37]">{subtitle}</p>
        </div>

        <div className="art-plate w-full shrink-0 overflow-hidden rounded-2xl sm:w-52">
          <img
            src={imageSrc}
            alt={imageAlt}
            className="h-32 w-full object-cover sm:h-28"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}
