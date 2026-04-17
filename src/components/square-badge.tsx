import Link from "next/link";
import { Lock } from "lucide-react";

type SquareBadgeProps = {
  size?: "sm" | "md";
  align?: "start" | "center" | "end";
};

const sizeClasses = {
  sm: "text-xs px-2.5 py-1.5 gap-1.5",
  md: "text-sm px-3 py-2 gap-2",
};

const iconSizes = {
  sm: "h-3 w-3",
  md: "h-3.5 w-3.5",
};

const alignClasses = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
};

export function SquareBadge({ size = "md", align = "center" }: SquareBadgeProps) {
  return (
    <div className={`flex ${alignClasses[align]}`}>
      <Link
        href="https://squareup.com"
        target="_blank"
        rel="noreferrer"
        className={`inline-flex items-center rounded-[10px] border border-black/10 bg-white font-semibold text-black/75 shadow-[0_8px_20px_rgba(10,39,66,0.06)] transition hover:opacity-80 ${sizeClasses[size]}`}
        aria-label="Payments powered by Square"
      >
        <Lock className={iconSizes[size]} aria-hidden="true" />
        <span>Powered by Square</span>
      </Link>
    </div>
  );
}
