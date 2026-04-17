import { siteConfig } from "@/data/site";

export function BrandLogo({
  showAnnouncement = true,
  iconSize = "md",
}: {
  showAnnouncement?: boolean;
  iconSize?: "sm" | "md";
}) {
  const markSizeClass = iconSize === "sm" ? "h-10 w-10" : "h-11 w-11 md:h-12 md:w-12";
  const wordmarkTextClass =
    iconSize === "sm"
      ? "text-xl md:text-2xl"
      : "text-2xl md:text-3xl";

  return (
    <div className="flex items-center gap-3 md:gap-4">
      <div className={`relative shrink-0 ${markSizeClass}`} aria-hidden="true">
        <PeplabsMark />
      </div>
      <div className="min-w-0">
        <p
          className={`font-semibold tracking-tight text-[var(--brand-primary)] ${wordmarkTextClass}`}
          aria-label="PepLabs"
        >
          Pep<span className="text-[var(--gold-strong)]">Labs</span>
        </p>
        {showAnnouncement ? (
          <p className="mt-1 text-sm text-black/55">{siteConfig.announcement}</p>
        ) : null}
      </div>
    </div>
  );
}

function PeplabsMark() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
    >
      <defs>
        <linearGradient id="peplabs-node" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e6c15c" />
          <stop offset="100%" stopColor="#a77920" />
        </linearGradient>
      </defs>
      {/* Triangle connecting lines */}
      <g stroke="url(#peplabs-node)" strokeWidth="2.4" strokeLinecap="round">
        <line x1="32" y1="14" x2="14" y2="46" />
        <line x1="32" y1="14" x2="50" y2="46" />
        <line x1="14" y1="46" x2="50" y2="46" />
      </g>
      {/* Three nodes */}
      <circle cx="32" cy="14" r="6" fill="url(#peplabs-node)" />
      <circle cx="14" cy="46" r="6" fill="url(#peplabs-node)" />
      <circle cx="50" cy="46" r="6" fill="url(#peplabs-node)" />
    </svg>
  );
}
