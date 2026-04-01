import Image from "next/image";

import { siteConfig } from "@/data/site";

export function BrandLogo({
  showAnnouncement = true,
  iconSize = "md",
}: {
  showAnnouncement?: boolean;
  iconSize?: "sm" | "md";
}) {
  const sizeClass = iconSize === "sm" ? "h-12 w-12" : "h-14 w-14 md:h-16 md:w-16";
  const wordmarkClass =
    iconSize === "sm"
      ? "text-[1.9rem] md:text-[2.2rem]"
      : "text-[2.2rem] md:text-[2.8rem]";

  return (
    <div className="flex items-center gap-3 md:gap-4">
      <div className={`relative shrink-0 ${sizeClass}`}>
        <Image
          src="/cardsurvive-shield.png"
          alt="CardSurvive shield"
          fill
          priority
          sizes="64px"
          className="object-contain drop-shadow-[0_18px_30px_rgba(10,39,66,0.12)]"
        />
      </div>
      <div className="min-w-0">
        <p
          className={`font-[family:var(--font-body)] font-extrabold lowercase leading-none tracking-[-0.09em] text-[var(--brand-primary)] ${wordmarkClass}`}
        >
          cardsurvive
        </p>
        {showAnnouncement ? (
          <p className="mt-1 text-sm text-black/55">{siteConfig.announcement}</p>
        ) : null}
      </div>
    </div>
  );
}