import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Layers3,
  ShieldCheck,
  Sparkles,
  SunMedium,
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

const icons = [ShieldCheck, SunMedium, Sparkles, Layers3];

export const metadata: Metadata = {
  title: "Premium Slab Protectors for PSA, BGS, TAG & CGC",
  description:
    "Shop CardSurvive slab protectors in AUD for PSA, BGS, TAG, and CGC collections with premium clarity, secure fit, and display-first protection.",
  keywords: [
    "CardSurvive",
    "graded card slab protectors",
    "PSA protector Australia",
    "BGS protector",
    "TAG CGC protector",
  ],
  openGraph: {
    title: "Premium Slab Protectors for PSA, BGS, TAG & CGC",
    description:
      "Explore CardSurvive slab protection built for collectors who want secure fit, premium presentation, and straightforward checkout.",
  },
};

export default function Home() {
  return (
    <>
      <section className="overflow-hidden bg-[var(--brand-primary)] md:hidden">
        <div className="page-shell pt-[20px] pb-0 text-center">
          <div className="mx-auto max-w-sm">
            <Reveal>
              <p className="section-kicker text-[rgba(201,163,77,0.92)]">{siteConfig.tagline}</p>
              <h1 className="display-title mt-4 text-[2.65rem] leading-[0.94] text-white">
                Ultimate <span className="accent-word">protection</span> for the slabs worth protecting.
              </h1>
              <p className="mt-5 text-[0.98rem] leading-7 text-white/84">
                Premium slab protection for PSA, Beckett, TAG, and CGC collectors who want clarity without compromise.
              </p>

              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[rgba(201,163,77,0.5)] bg-[rgba(201,163,77,0.16)] px-4 py-2 text-xs font-semibold text-[rgba(201,163,77,0.95)]">
                <span>🚚 Buy 5+ · FREE shipping Australia-wide</span>
              </div>

              <div className="relative z-10 mt-5 flex flex-col gap-3">
                <Link
                  href="/products"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[var(--brand-primary)] shadow-[0_8px_24px_rgba(0,0,0,0.28)] transition hover:-translate-y-0.5"
                >
                  Shop now
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/20"
                >
                  Our story
                </Link>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="relative -mt-[7.5rem] min-h-[64vh] w-full overflow-hidden">
          <Image
            src="/hero-banner.png"
            alt=""
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            quality={75}
            className="object-cover object-[80%_20%]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,var(--brand-primary)_0%,rgba(15,51,88,0.78)_8%,rgba(15,51,88,0.34)_16%,rgba(15,51,88,0.08)_28%,rgba(15,51,88,0.04)_72%,rgba(15,51,88,0.32)_100%)]" />
        </div>
      </section>

      {/* Full-width hero banner */}
      <section className="relative hidden min-h-[92vh] w-full overflow-hidden md:block">
        <Image
          src="/hero-banner.png"
          alt=""
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          quality={75}
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,28,52,0.8)_0%,rgba(8,28,52,0.5)_48%,rgba(8,28,52,0.18)_100%)]" />

        <div className="relative z-10 flex h-full min-h-[92vh] items-start">
          <div className="page-shell pt-[4.5rem] pb-24 md:pt-20 lg:pt-24">
            <div className="max-w-2xl">
              <Reveal>
                <p className="section-kicker text-[rgba(201,163,77,0.92)]">{siteConfig.tagline}</p>
                <h1 className="display-title mt-5 text-4xl text-white md:text-6xl xl:text-7xl">
                  Ultimate <span className="accent-word">protection</span> for the slabs worth keeping pristine.
                </h1>
                <p className="mt-6 max-w-xl text-base leading-8 text-white/85 md:text-lg">
                  {siteConfig.summary}
                </p>

                <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[rgba(201,163,77,0.5)] bg-[rgba(201,163,77,0.16)] px-5 py-2.5 text-sm font-semibold text-[rgba(201,163,77,0.95)]">
                  <span>🚚 Buy 5 or more · FREE shipping Australia-wide</span>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[var(--brand-primary)] shadow-[0_8px_24px_rgba(0,0,0,0.28)] transition hover:-translate-y-0.5"
                  >
                    Shop now
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/20"
                  >
                    Our story
                  </Link>
                </div>

                <div className="mt-10 hidden md:grid md:grid-cols-2 md:gap-5 xl:flex xl:flex-wrap xl:gap-8">
                  {launchStats.map((stat) => (
                    <div key={stat.label}>
                      <p className="text-xl font-semibold text-white">{stat.value}</p>
                      <p className="mt-0.5 text-xs uppercase tracking-[0.24em] text-white/50">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="page-shell pt-20 pb-20 md:pt-28 md:pb-28">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center md:mx-0 md:text-left">
            <p className="section-kicker">Why CardSurvive</p>
            <h2 className="display-title mt-4 text-4xl text-black md:text-5xl">
              Protection engineered to feel as premium as the card inside it.
            </h2>
          </div>
        </Reveal>

        {/* Mobile: compact rows */}
        <div className="mt-6 divide-y divide-black/8 md:hidden">
          {collectorPromises.map((promise, index) => {
            const Icon = icons[index % icons.length];
            return (
              <div key={promise.title} className="flex items-start gap-4 py-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[rgba(255,248,236,0.9)] text-[var(--gold-strong)]">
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
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(255,248,236,0.9)] text-[var(--gold-strong)] shadow-[0_14px_36px_rgba(10,39,66,0.08)]">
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
              <p className="section-kicker">Products selection</p>
              <h2 className="display-title mt-4 text-4xl text-black md:text-5xl">
                Choose your slab protector
              </h2>
            </div>
            <Link href="/products" className="mx-auto text-sm font-medium text-black/65 transition hover:text-black md:mx-0">
              View the full products page
            </Link>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-6 xl:grid-cols-3">
          {products.map((product, index) => (
            <Reveal key={product.id} delay={index * 0.08}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="page-shell pb-24 md:pb-32">
        <Reveal>
          <div className="glass-panel p-8 md:p-10">
            <p className="section-kicker">Collector priorities</p>
            <h2 className="display-title mt-4 text-4xl text-black md:text-5xl">
              Built around what serious collectors actually care about.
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

      <section className="relative overflow-hidden bg-[linear-gradient(120deg,var(--brand-primary),var(--brand-primary-strong))] py-20 md:py-24">
        <div className="page-shell">
          <Reveal>
            <p className="text-center text-xs font-semibold uppercase tracking-[0.32em] text-[rgba(201,163,77,0.9)] md:text-left">
              Ready to lock in your slabs?
            </p>
            <h2 className="display-title mx-auto mt-4 max-w-3xl text-center text-4xl text-white md:mx-0 md:text-left md:text-5xl">
              Premium protection. Zero guesswork.
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-center text-base leading-8 text-white/85 md:mx-0 md:text-left">
              Pick your slab format, add to cart, and secure your collection with the same display-first finish trusted by serious collectors.
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center md:items-start md:justify-start">
              <Link
                href="/products"
                className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-[var(--brand-primary)] transition hover:-translate-y-0.5"
              >
                Browse products
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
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