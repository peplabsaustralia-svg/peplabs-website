type MediaPlaceholderProps = {
  label: string;
  prompt: string;
  className?: string;
  tone?: string;
};

export function MediaPlaceholder({
  label,
  prompt,
  className,
  tone = "rgba(203, 218, 232, 0.7)",
}: MediaPlaceholderProps) {
  return (
    <div
      className={`placeholder-panel ${className ?? ""}`.trim()}
      style={{
        backgroundImage: `radial-gradient(circle at 20% 20%, ${tone}, transparent 36%), linear-gradient(135deg, rgba(255,250,241,0.96), rgba(232,239,248,0.76))`,
      }}
    >
      <div className="pointer-events-none absolute inset-6 rounded-[1.5rem] border border-white/70 bg-white/35 shadow-inner shadow-white/50" />
      <div className="relative flex h-full flex-col justify-between p-6 md:p-8">
        <div className="inline-flex w-fit rounded-[10px] border border-black/8 bg-white/75 px-3 py-1 text-xs font-medium uppercase tracking-[0.28em] text-black/55">
          {label}
        </div>
        <div className="max-w-md rounded-[1.5rem] border border-dashed border-black/12 bg-white/70 p-5 shadow-[0_24px_40px_rgba(15,23,42,0.06)]">
          <p className="text-xs uppercase tracking-[0.28em] text-black/45">Asset prompt</p>
          <p className="mt-3 text-sm leading-6 text-black/70">{prompt}</p>
        </div>
      </div>
    </div>
  );
}