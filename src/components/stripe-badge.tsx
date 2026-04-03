import Image from "next/image";
import Link from "next/link";

type StripeBadgeProps = {
  size?: "sm" | "md";
  align?: "start" | "center" | "end";
};

const sizeClasses = {
  sm: "h-5",
  md: "h-6",
};

const alignClasses = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
};

export function StripeBadge({ size = "md", align = "center" }: StripeBadgeProps) {
  return (
    <div className={`flex ${alignClasses[align]}`}>
      <Link
        href="https://stripe.com"
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center rounded-full border border-black/8 bg-white px-3 py-2 shadow-[0_8px_20px_rgba(10,39,66,0.06)] transition hover:opacity-80"
        aria-label="Powered by Stripe"
      >
        <Image
          src="/stripe-logo.svg"
          alt="Powered by Stripe"
          width={150}
          height={34}
          className={`${sizeClasses[size]} w-auto`}
        />
      </Link>
    </div>
  );
}