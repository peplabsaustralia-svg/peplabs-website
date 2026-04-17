import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  FlaskConical,
  Layers3,
  ShieldCheck,
  Snowflake,
} from "lucide-react";

import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import {
  collectorHighlights,
  collectorPromises,
  launchStats,
  products,
  siteConfig,
} from "@/data/site";

const icons = [ShieldCheck, FlaskConical, Snowflake, Layers3];

export const metadata: Metadata = {
  title: "Research-Grade Peptides in Australia — Retatrutide, Tesamorelin, NAD+, TB-500, GHK-Cu",
  description:
    "Shop PepLabs research peptides in AUD with ≥99% HPLC verified purity, certificates of analysis, cold-chain dispatch, and Square-secured checkout. For laboratory and research use only.",
  keywords: [
    "PepLabs",
    "research peptides Australia",
    "Retatrutide Australia",
    "Tesamorelin Australia",
    "NAD+ Australia",
    "TB-500 Australia",
    "GHK-Cu Australia",
  ],
  openGraph: {
    title: "Research-Grade Peptides in Australia — PepLabs",
    description:
      "Explore PepLabs research peptides with HPLC-verified purity, batch-traceable CoAs, and cold-chain Australia-wide dispatch.",
  },
};

const heroBanner = {
  src: "/peplabs-hero-banner.webp",
  alt: "PepLabs Australia research peptide lineup — Retatrutide, BPC-157, TB-500, GHK-Cu, Tesamorelin, NAD+, MOTS-c, KPV, Klow",
};

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative w-full overflow-hidden">
        {/* Base gradient: dark (left) → gold (far right) */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, #030303 0%, #050403 40%, #0d0a05 62%, #1f1608 78%, #4a360f 90%, #a8791a 100%)",
          }}
        />

        {/* Banner image — full-bleed, right-anchored */}
        <div className="absolute inset-0">
          <Image
            src={heroBanner.src}
            alt={heroBanner.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[78%_center] md:object-[72%_center]"
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.2) 35%, rgba(0,0,0,0.75) 58%, #000 75%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.2) 35%, rgba(0,0,0,0.75) 58%, #000 75%)",
            }}
          />
        </div>

        {/* Readability overlay for left-side text */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.65) 42%, rgba(0,0,0,0.3) 62%, transparent 78%, rgba(212,175,55,0.12) 100%)",
          }}
        />

        {/* Subtle gold glow — pushed further right */}
        <div
          aria-hidden="true"
          className="absolute -right-48 top-1/2 h-[42rem] w-[42rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.28),transparent_68%)]"
        />

        <div className="page-shell relative z-10 flex min-h-[78vh] items-center py-20 md:min-h-[88vh] md:py-24">
          <div className="w-full max-w-2xl">
            <Reveal>
              <p className="section-kicker text-[rgba(212,175,55,0.95)]">{siteConfig.tagline}</p>
              <h1 className="display-title mt-5 text-[2.65rem] leading-[0.96] text-white md:text-6xl xl:text-7xl">
                Research-grade <span className="accent-word">peptides</span> with purity you can verify.
              </h1>
              <p className="mt-6 max-w-xl text-[0.98rem] leading-7 text-white/80 md:text-lg md:leading-8">
                {siteConfig.summary}
              </p>

              <div className="mt-6 inline-flex items-center gap-2 rounded-[10px] border border-[rgba(212,175,55,0.55)] bg-[rgba(212,175,55,0.14)] px-4 py-2 text-xs font-semibold text-[rgba(234,200,90,1)] md:px-5 md:py-2.5 md:text-sm">
                <span>🧪 Buy 3 or more vials · FREE shipping Australia-wide</span>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href="/products"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] bg-[var(--gold)] px-6 py-3 text-sm font-semibold text-black shadow-[0_14px_36px_rgba(0,0,0,0.5)] transition hover:-translate-y-0.5"
                >
                  Shop peptides
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] border border-white/20 bg-white/5 px-6 py-3 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/10"
                >
                  About PepLabs
                </Link>
              </div>

              <div className="mt-10 hidden grid-cols-2 gap-5 md:grid xl:grid-cols-4">
                {launchStats.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-lg font-semibold text-white">{stat.value}</p>
                    <p className="mt-0.5 text-xs uppercase tracking-[0.24em] text-white/45">{stat.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="page-shell pt-20 pb-20 md:pt-28 md:pb-28">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center md:mx-0 md:text-left">
            <p className="section-kicker">Why PepLabs</p>
            <h2 className="display-title mt-4 text-4xl text-black md:text-5xl">
              Peptides that arrive with the paperwork researchers expect.
            </h2>
          </div>
        </Reveal>

        {/* Mobile: compact rows */}
        <div className="mt-6 divide-y divide-black/8 md:hidden">
          {collectorPromises.map((promise, index) => {
            const Icon = icons[index % icons.length];
            return (
              <div key={promise.title} className="flex items-start gap-4 py-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[rgba(212,175,55,0.14)] text-[var(--gold-strong)]">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-black">{promise.title}</p>
                  <p className="mt-1 text-sm leading-6 text-black/58">{promise.body}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop: card grid */}
        <div className="mt-8 hidden gap-4 md:grid md:grid-cols-2 xl:grid-cols-4">
          {collectorPromises.map((promise, index) => {
            const Icon = icons[index % icons.length];

            return (
              <Reveal key={promise.title} delay={index * 0.06}>
                <div className="glass-panel h-full p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(212,175,55,0.14)] text-[var(--gold-strong)] shadow-[0_14px_36px_rgba(0,0,0,0.08)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-black">{promise.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-black/60">{promise.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="page-shell pb-20 md:pb-28">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="text-center md:text-left">
              <p className="section-kicker">Research lineup</p>
              <h2 className="display-title mt-4 text-4xl text-black md:text-5xl">
                Choose your research peptide
              </h2>
            </div>
            <Link href="/products" className="mx-auto text-sm font-medium text-black/65 transition hover:text-black md:mx-0">
              View the full catalogue
            </Link>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product, index) => (
            <Reveal key={product.id} delay={index * 0.06} className="h-full">
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="page-shell pb-24 md:pb-32">
        <Reveal>
          <div className="glass-panel p-8 md:p-10">
            <p className="section-kicker">Researcher priorities</p>
            <h2 className="display-title mt-4 text-4xl text-black md:text-5xl">
              Built around what serious research workflows actually need.
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {collectorHighlights.map((item) => (
                <div key={item.title} className="rounded-[1.5rem] border border-black/8 bg-white/70 p-5">
                  <p className="text-lg font-semibold text-black">{item.title}</p>
                  <p className="mt-3 text-sm leading-7 text-black/60">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <section className="relative overflow-hidden bg-[linear-gradient(130deg,#000000,#141414)] py-20 md:py-24">
        <div className="absolute -top-24 right-[-8rem] h-72 w-72 rounded-full bg-[rgba(212,175,55,0.22)] blur-3xl" />
        <div className="page-shell relative z-10">
          <Reveal>
            <p className="text-center text-xs font-semibold uppercase tracking-[0.32em] text-[rgba(212,175,55,0.95)] md:text-left">
              Ready to stock your bench?
            </p>
            <h2 className="display-title mx-auto mt-4 max-w-3xl text-center text-4xl text-white md:mx-0 md:text-left md:text-5xl">
              Verified purity. Zero guesswork.
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-center text-base leading-8 text-white/78 md:mx-0 md:text-left">
              Pick your research peptide, add to cart, and order with confidence from an Australian supplier that ships every vial with a certificate of analysis.
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center md:items-start md:justify-start">
              <Link
                href="/products"
                className="inline-flex items-center justify-center rounded-[10px] bg-[var(--gold)] px-6 py-3 text-sm font-semibold text-black transition hover:-translate-y-0.5"
              >
                Browse peptides
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-[10px] border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Contact us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
