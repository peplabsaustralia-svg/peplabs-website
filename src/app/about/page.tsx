import type { Metadata } from "next";
import Image from "next/image";
import { Check, Quote } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { aboutPrinciples } from "@/data/site";

const brandFacts = [
  { label: "Focus", value: "Research-grade peptides" },
  { label: "Built for", value: "Laboratory + research use" },
  { label: "Mission", value: "Purity you can verify" },
  { label: "Standard", value: "≥99% HPLC + CoA" },
];

const qualityStandards = [
  "Independent HPLC testing on every batch",
  "Certificate of analysis issued with every order",
  "Lyophilised and sealed under controlled conditions",
  "Cold-chain insulated packaging for Australian dispatch",
];

const trustNotes = [
  "Australian supplier with Australian dispatch",
  "Batch-traceable vials with printed batch numbers",
  "Research-only labelling — no human or veterinary use claims",
];

export const metadata: Metadata = {
  title: "About PepLabs | Research-Grade Peptides in Australia",
  description:
    "Learn how PepLabs supplies research-grade peptides in Australia with ≥99% HPLC verified purity, batch-traceable certificates of analysis, and cold-chain dispatch. For laboratory and research use only.",
  keywords: [
    "PepLabs",
    "research peptides",
    "peptide supplier Australia",
    "HPLC verified peptides",
    "certificate of analysis peptides",
  ],
};

export default function AboutPage() {
  return (
    <>
      <section className="relative min-h-[66vh] w-full overflow-hidden bg-[linear-gradient(135deg,#000000_0%,#141414_48%,#0a0a0a_100%)] md:min-h-[78vh]">
        <div className="absolute -top-32 left-[-10rem] h-[32rem] w-[32rem] rounded-full bg-[rgba(212,175,55,0.22)] blur-3xl" />
        <div className="absolute bottom-[-10rem] right-[-8rem] h-[28rem] w-[28rem] rounded-full bg-[rgba(212,175,55,0.16)] blur-3xl" />
        <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-[radial-gradient(circle_at_65%_50%,rgba(212,175,55,0.14),transparent_60%)] md:block" />

        <div className="relative z-10 flex min-h-[66vh] items-center md:min-h-[78vh]">
          <div className="page-shell grid gap-10 py-14 md:grid-cols-[1.1fr_0.9fr] md:items-center md:py-24">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[rgba(212,175,55,0.95)]">About</p>
              <h1 className="display-title mt-5 max-w-4xl text-4xl text-white md:text-6xl">
                PepLabs was built for researchers who refuse to compromise on purity or paperwork.
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-8 text-white/78 md:text-lg">
                From batch testing to sealed vial, the goal stays the same: supply research peptides that arrive verified, lyophilised, and ready to log into a clean research workflow.
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="relative mx-auto hidden h-[440px] w-[300px] md:block">
                <div className="absolute inset-0 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.28),transparent_68%)]" />
                <Image
                  src="/peplabs-nad-plus-1000mg.png"
                  alt="PepLabs NAD+ 1000mg research peptide vial"
                  fill
                  priority
                  sizes="300px"
                  className="relative object-contain drop-shadow-[0_40px_80px_rgba(212,175,55,0.3)]"
                />
              </div>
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
                Designed by a team who wanted a research peptide supplier that behaved like a lab.
              </h2>
              <div className="mt-6 space-y-4 text-base leading-8 text-black/62">
                <p>
                  PepLabs started with one frustration: most research peptide suppliers shipped unlabelled vials without clear batch data. For researchers trying to run clean in-vitro work, that lack of paperwork made reproducibility harder than it needed to be.
                </p>
                <p>
                  We built the PepLabs standard around one principle: if a vial leaves our facility, it leaves with verified purity data, a batch number, and a certificate of analysis. Products are labelled and sold strictly for laboratory and research use only.
                </p>
              </div>

              <div className="mt-6 rounded-[1.5rem] border border-black/10 bg-white/72 p-5">
                <p className="text-xs uppercase tracking-[0.26em] text-black/45">PepLabs Standard</p>
                <div className="mt-4 space-y-3 text-sm text-black/66">
                  {qualityStandards.map((item) => (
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
                  &ldquo;Researchers shouldn&rsquo;t have to chase CoAs or guess at purity. Every PepLabs vial ships with the paperwork already attached.&rdquo;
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
            <p className="section-kicker">Why researchers switch</p>
            <h2 className="display-title mt-4 max-w-3xl text-4xl text-black md:text-5xl">
              Confidence in the vial. Confidence in the paperwork.
            </h2>
            <p className="mt-5 max-w-3xl text-base leading-8 text-black/62">
              PepLabs is designed for Australian research teams who want verified peptides with clear batch records — not unlabelled vials from unverified sources.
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
