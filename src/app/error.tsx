"use client";

import Link from "next/link";
import { Home, RotateCcw } from "lucide-react";
import { useEffect } from "react";

import { Reveal } from "@/components/reveal";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[PepLabs error boundary]", error.message);
  }, [error]);

  return (
    <>
      <section className="page-shell pt-16 pb-10 md:pt-24 md:pb-14">
        <Reveal>
          <div className="glass-panel p-8 md:p-10">
            <p className="section-kicker">Error</p>
            <h1 className="display-title mt-5 max-w-4xl text-4xl text-black md:text-6xl">
              Something went wrong.
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-8 text-black/65 md:text-lg">
              An unexpected error occurred. You can try again or return to the home page.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="page-shell pb-16 md:pb-24">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-[var(--brand-primary)] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
            >
              <RotateCcw className="h-4 w-4" />
              Try again
            </button>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-black/15 bg-white/75 px-6 py-3 text-sm font-semibold text-black transition hover:-translate-y-0.5 hover:bg-white"
            >
              <Home className="h-4 w-4" />
              Back to home
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
