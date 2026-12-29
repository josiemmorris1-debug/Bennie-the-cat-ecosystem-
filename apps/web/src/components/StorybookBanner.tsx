interface StorybookBannerProps {
  imageSrc: string;
  imageAlt: string;
  badge: string;
  title: string;
  subtitle: string;
  tone?: "honey" | "sage" | "sky" | "terracotta";
}

const TONE_CLASSES: Record<NonNullable<StorybookBannerProps["tone"]>, string> = {
  honey: "from-[#fff6cc] via-[#fffdf4] to-[#eef8ff] border-[#f5dd9d]",
  sage: "from-[#e6faee] via-[#ffffff] to-[#fff8d6] border-[#bae5cb]",
  sky: "from-[#e5f4ff] via-[#ffffff] to-[#fff7d1] border-[#bde0fc]",
  terracotta: "from-[#ffefe6] via-[#ffffff] to-[#fff7d1] border-[#f6cbb3]",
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
      className={`no-print mb-7 overflow-hidden rounded-[2rem] border bg-gradient-to-r p-5 shadow-[0_12px_30px_-20px_rgba(45,30,18,0.18)] sm:p-6 ${TONE_CLASSES[tone]}`}
    >
      <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#1e78c8] shadow-2xs">
            {badge}
          </span>
          <h1 className="mt-2.5 font-display text-2xl font-bold text-[#2d1e12] sm:text-3xl">
            {title}
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-[#5c4330]">{subtitle}</p>
        </div>

        <div className="art-plate w-full shrink-0 overflow-hidden rounded-2xl border-2 border-white bg-white p-1 sm:w-52">
          <img
            src={imageSrc}
            alt={imageAlt}
            className="h-32 w-full rounded-xl object-contain sm:h-28"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}
