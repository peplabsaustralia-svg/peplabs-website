import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";

import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";

export default function NotFound() {
  return (
    <>
      <PageHero
        eyebrow="404"
        title="This page could not be found."
        body="The page you are looking for may have been moved or no longer exists. Head back to the home page or browse the product lineup."
      />

      <section className="page-shell pb-16 md:pb-24">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-[var(--brand-primary)] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
            >
              <Home className="h-4 w-4" />
              Back to home
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-black/15 bg-white/75 px-6 py-3 text-sm font-semibold text-black transition hover:-translate-y-0.5 hover:bg-white"
            >
              Browse products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
