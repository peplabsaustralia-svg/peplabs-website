export function AnnouncementBanner() {
  return (
    <div className="w-full bg-[var(--brand-primary)] py-3 text-center shadow-sm">
      <p className="text-sm font-medium tracking-wide">
        <span aria-hidden="true" className="mr-1">🧪</span>
        <span className="text-white">Buy 3 or more vials —</span>{" "}
        <span className="font-semibold text-[var(--gold)]">FREE shipping Australia-wide</span>
      </p>
    </div>
  );
}
