import Image from "next/image";

import { siteConfig } from "@/data/site";

export function BrandLogo({
  showAnnouncement = true,
  iconSize = "md",
}: {
  showAnnouncement?: boolean;
  iconSize?: "sm" | "md";
}) {
  const shieldSizeClass = iconSize === "sm" ? "h-12 w-12" : "h-14 w-14 md:h-16 md:w-16";
  const wordmarkHeightClass =
    iconSize === "sm" ? "h-7 md:h-8" : "h-8 md:h-10";

  return (
    <div className="flex items-center gap-3 md:gap-4">
      <div className={`relative shrink-0 ${shieldSizeClass}`}>
        <Image
          src="/cardsurvive-shield.png"
          alt=""
          fill
          priority
          sizes="64px"
          className="object-contain drop-shadow-[0_18px_30px_rgba(10,39,66,0.12)]"
        />
      </div>
      <div className="min-w-0">
        <Image
          src="/cardsurvive-logo-text-only-navy.png"
          alt="CardSurvive"
          width={600}
          height={120}
          priority
          className={`${wordmarkHeightClass} w-auto object-contain object-left`}
        />
        {showAnnouncement ? (
          <p className="mt-1 text-sm text-black/55">{siteConfig.announcement}</p>
        ) : null}
      </div>
    </div>
  );
}