import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, ShieldCheck, Sparkles, SwatchBook } from "lucide-react";

import { ProductCard } from "@/components/product-card";
import { ProductListTracker } from "@/components/product-list-tracker";
import { Reveal } from "@/components/reveal";
import { products } from "@/data/site";

export const metadata: Metadata = {
  title: "Shop Slab Protectors for PSA, BGS, TAG & CGC",
  description:
    "Browse CardSurvive slab protectors for PSA, BGS, TAG, and CGC cards with launch pricing in AUD, precision fit, and premium clear presentation.",
  keywords: [
    "shop slab protectors",
    "PSA slab protector",
    "BGS slab protector",
    "TAG protector",
    "CGC slab protector",
  ],
  openGraph: {
    title: "Shop Slab Protectors for PSA, BGS, TAG & CGC",
    description:
      "Compare CardSurvive fit profiles and choose the right premium protector for your graded card collection.",
  },
};

const valuePoints = [
  {
    title: "Precision fit profiles",
    body: "Each version is tailored to the slab shape it is built for so the fit feels secure, not loose.",
    icon: ShieldCheck,
  },
  {
    title: "Display-first clarity",
    body: "Crystal-clear presentation with premium finish so your slab still looks like the hero.",
    icon: Sparkles,
  },
  {
    title: "Built for handling",
    body: "Durable everyday protection for desk, shelf, storage, and shipping preparation.",
    icon: SwatchBook,
  },
];

const compareRows = [
  {
    label: "Primary fit",
    values: ["PSA slabs", "BGS slabs", "TAG & CGC slabs"],
  },
  {
    label: "Protection profile",
    values: ["Impact + UV defence", "Impact + UV defence", "Impact + UV defence"],
  },
  {
    label: "Display quality",
    values: ["Premium clear finish", "Premium clear finish", "Premium clear finish"],
  },
  {
    label: "Launch price",
    values: ["AUD $34.99", "AUD $34.99", "AUD $34.99"],
  },
];

export default function ProductsPage() {
  return (
    <>
      <ProductListTracker products={products} listName="Products page" />
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,var(--brand-primary),#1d4f7f)] py-18 md:py-24">
        <div className="absolute -top-20 right-[-8rem] h-72 w-72 rounded-full bg-[rgba(201,163,77,0.25)] blur-3xl" />
        <div className="absolute -bottom-24 left-[-7rem] h-72 w-72 rounded-full bg-[rgba(255,255,255,0.12)] blur-3xl" />
        <div className="page-shell relative z-10">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[rgba(201,163,77,0.92)]">
              Products
            </p>
            <h1 className="display-title mt-5 max-w-4xl text-4xl text-white md:text-6xl">
              Choose the exact protector for your slab and keep every card display-ready.
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-8 text-white/75 md:text-lg">
              Three fit profiles, one premium standard: secure fit, clean clarity, and collector-first finish.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="#products-grid"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[var(--brand-primary)] transition hover:-translate-y-0.5"
              >
                Shop the lineup
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/checkout"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/18"
              >
                Go to checkout
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="page-shell py-14 md:py-18">
        <div className="grid gap-4 md:grid-cols-3">
          {valuePoints.map((point, index) => {
            const Icon = point.icon;

            return (
              <Reveal key={point.title} delay={index * 0.06}>
                <div className="glass-panel h-full p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[rgba(255,248,236,0.9)] text-[var(--gold-strong)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-4 text-xl font-semibold text-black">{point.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-black/62">{point.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section id="products-grid" className="page-shell pb-14 md:pb-20">
        <Reveal>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-kicker">Launch lineup</p>
              <h2 className="display-title mt-3 text-3xl text-black md:text-4xl">
                Built for PSA, BGS, and TAG & CGC collections.
              </h2>
            </div>
            <Link href="/checkout" className="text-sm font-medium text-black/62 transition hover:text-black">
              Review cart and checkout
            </Link>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-6 xl:grid-cols-3">
          {products.map((product, index) => (
            <Reveal key={product.id} delay={index * 0.08}>
              <div id={product.id} className="scroll-mt-28">
                <ProductCard product={product} />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="page-shell pb-20 md:pb-24">
        <Reveal>
          <div className="hidden overflow-hidden rounded-[2rem] border border-black/10 bg-white/72 md:block">
            <div className="grid grid-cols-4 border-b border-black/8 bg-[rgba(250,245,235,0.85)] text-sm font-semibold text-black">
              <p className="px-4 py-4 md:px-6">Comparison</p>
              <p className="px-4 py-4">PSA</p>
              <p className="px-4 py-4">BGS</p>
              <p className="px-4 py-4">TAG & CGC</p>
            </div>
            {compareRows.map((row) => (
              <div key={row.label} className="grid grid-cols-4 border-b border-black/6 text-sm text-black/68 last:border-b-0">
                <p className="px-4 py-4 font-medium text-black md:px-6">{row.label}</p>
                {row.values.map((value) => (
                  <p key={value} className="flex items-center gap-2 px-4 py-4">
                    <Check className="h-4 w-4 text-[var(--gold-strong)]" />
                    <span>{value}</span>
                  </p>
                ))}
              </div>
            ))}
          </div>

          <div className="space-y-4 md:hidden">
            <div className="rounded-[1.4rem] border border-black/10 bg-white/80 px-4 py-3 text-sm font-semibold text-black">
              Comparison
            </div>
            {compareRows.map((row) => (
              <div key={row.label} className="rounded-[1.4rem] border border-black/10 bg-white/80 p-4">
                <p className="text-sm font-semibold text-black">{row.label}</p>
                <div className="mt-3 space-y-2 text-sm text-black/68">
                  <p className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--gold-strong)]" />
                    <span><span className="font-medium text-black">PSA:</span> {row.values[0]}</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--gold-strong)]" />
                    <span><span className="font-medium text-black">BGS:</span> {row.values[1]}</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--gold-strong)]" />
                    <span><span className="font-medium text-black">TAG & CGC:</span> {row.values[2]}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="relative overflow-hidden bg-[linear-gradient(130deg,var(--brand-primary),var(--brand-primary-strong))] py-20">
        <div className="page-shell">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[rgba(201,163,77,0.92)]">
              Collector-ready
            </p>
            <h2 className="display-title mt-4 max-w-3xl text-4xl text-white md:text-5xl">
              Protect the cards you actually care about.
            </h2>
            <p className="mt-5 max-w-3xl text-base leading-8 text-white/76">
              Choose your fit profile now and move to checkout in minutes.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#products-grid"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[var(--brand-primary)] transition hover:-translate-y-0.5"
              >
                Shop products
              </Link>
              <Link
                href="/checkout"
                className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                Go to checkout
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}