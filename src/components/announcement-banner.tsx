import { siteConfig } from "@/data/site";

export function AnnouncementBanner() {
  return (
    <div className="w-full bg-[var(--gold)] py-3 text-center shadow-sm">
      <p className="text-sm font-medium text-[var(--brand-primary)]">
        {siteConfig.announcement}
      </p>
    </div>
  );
}
