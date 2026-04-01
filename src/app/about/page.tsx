import type { Metadata } from "next";
import Image from "next/image";
import { Check, Quote } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { aboutPrinciples } from "@/data/site";

const brandFacts = [
  { label: "Focus", value: "Premium slab protection" },
  { label: "Built for", value: "PSA, BGS, TAG & CGC" },
  { label: "Mission", value: "Protection without visual compromise" },
  { label: "Standard", value: "Collector-grade finish" },
];

const blackLabelStandards = [
  "Tight fit profile tuned by slab format",
  "Clarity-first shell that keeps labels readable",
  "Clean edges that suit shelf and cabinet display",
  "Durability designed for regular handling",
];

const trustNotes = [
  "Australia-based collector-focused brand",
  "Built around PSA, BGS, TAG & CGC compatibility",
  "Premium visual finish without adding bulky feel",
];

export const metadata: Metadata = {
  title: "About CardSurvive | Premium Slab Protectors for PSA, BGS, TAG & CGC",
  description:
    "Learn how CardSurvive creates premium graded card slab protectors for PSA, BGS, TAG, and CGC with a display-first finish, secure fit, and daily handling confidence.",
  keywords: [
    "CardSurvive",
    "slab protector",
    "graded card protection",
    "PSA slab protector",
    "BGS slab protector",
    "TAG CGC protector",
    "trading card protection Australia",
  ],
};

export default function AboutPage() {
  return (
    <>
      <section className="relative min-h-[66vh] w-full overflow-hidden md:min-h-[78vh]">
        <Image
          src="/cardsurvive-blacklabel-slab-with-action.png"
          alt="CardSurvive black label slab protector hero banner"
          fill
          priority
          sizes="100vw"
          className="object-cover object-left"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[rgba(8,28,52,0.8)] via-[rgba(8,28,52,0.58)] to-[rgba(8,28,52,0.2)]" />

        <div className="relative z-10 flex min-h-[66vh] items-center md:min-h-[78vh]">
          <div className="page-shell py-14 md:py-24">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[rgba(201,163,77,0.92)]">About</p>
              <h1 className="display-title mt-5 max-w-4xl text-4xl text-white md:text-6xl">
                CardSurvive was built for collectors who refuse to choose between protection and presentation.
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-8 text-white/78 md:text-lg">
                From first prototype to final finish, the goal has stayed the same: create premium slab protectors that feel secure in hand, clean on display, and reliable in everyday collector life.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="page-shell pt-10 pb-16 md:pt-14 md:pb-20">
        <div>
          <Reveal>
            <div className="glass-panel p-8 md:p-10">
              <p className="section-kicker">Brand story</p>
              <h2 className="display-title mt-4 text-4xl text-black md:text-5xl">
                Designed by collectors who wanted premium slab protection that still looks like a premium collection.
              </h2>
              <div className="mt-6 space-y-4 text-base leading-8 text-black/62">
                <p>
                  CardSurvive started with one frustration: most graded card protectors either looked cheap on display or felt unreliable in real handling. For collectors investing in PSA, BGS, TAG, and CGC slabs, that trade-off never made sense.
                </p>
                <p>
                  We built Black Label around a simple principle: protection should upgrade confidence without downgrading presentation. The slab should still feel like the hero, just safer in every setting from shelf to shipment prep.
                </p>
              </div>

              <div className="mt-6 rounded-[1.5rem] border border-black/10 bg-white/72 p-5">
                <p className="text-xs uppercase tracking-[0.26em] text-black/45">Black Label Standard</p>
                <div className="mt-4 space-y-3 text-sm text-black/66">
                  {blackLabelStandards.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--gold-strong)]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 rounded-[1.5rem] border border-black/8 bg-[rgba(255,251,244,0.85)] p-5 md:p-6">
                <Quote className="h-5 w-5 text-[var(--gold-strong)]" />
                <p className="mt-3 text-base leading-8 text-black/70">
                  &ldquo;Collectors spend years building cards worth protecting. We think their protectors should look and feel like they belong in that same collection.&rdquo;
                </p>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {brandFacts.map((stat) => (
                  <div key={stat.label} className="rounded-[1.5rem] bg-[var(--highlight)] px-4 py-4">
                    <p className="text-xs uppercase tracking-[0.28em] text-black/42">{stat.label}</p>
                    <p className="mt-3 text-base font-semibold text-black">{stat.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="page-shell pb-24 md:pb-32">
        <div className="grid gap-4 md:grid-cols-3">
          {aboutPrinciples.map((principle, index) => (
            <Reveal key={principle.title} delay={index * 0.08}>
              <div className="glass-panel h-full p-6 md:p-8">
                <p className="section-kicker">Principle {index + 1}</p>
                <h3 className="mt-4 text-2xl font-semibold text-black">{principle.title}</h3>
                <p className="mt-4 text-sm leading-7 text-black/62">{principle.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="page-shell pb-24 md:pb-32">
        <Reveal>
          <div className="rounded-[2rem] border border-black/10 bg-[linear-gradient(135deg,rgba(255,251,244,0.96),rgba(233,241,252,0.76))] p-8 md:p-10">
            <p className="section-kicker">Why collectors switch</p>
            <h2 className="display-title mt-4 max-w-3xl text-4xl text-black md:text-5xl">
              Confidence in hand. Confidence on display.
            </h2>
            <p className="mt-5 max-w-3xl text-base leading-8 text-black/62">
              CardSurvive is designed for collectors who want premium slab protection that feels intentional, looks clean, and performs through daily handling.
            </p>

            <div className="mt-7 grid gap-3 md:grid-cols-3">
              {trustNotes.map((item) => (
                <div key={item} className="rounded-[1.3rem] border border-black/8 bg-white/75 p-5 text-sm leading-7 text-black/66">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}