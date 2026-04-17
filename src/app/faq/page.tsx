import type { Metadata } from "next";
import Link from "next/link";

import { Reveal } from "@/components/reveal";
import { faqs } from "@/data/site";

export const metadata: Metadata = {
  title: "Researcher FAQ — Purity, Storage, Shipping and Checkout",
  description:
    "Read PepLabs answers on peptide purity, certificates of analysis, storage, shipping, payment security, bulk research enquiries, and support response times.",
  keywords: [
    "PepLabs FAQ",
    "research peptide FAQ",
    "peptide shipping Australia",
    "secure checkout FAQ",
  ],
  openGraph: {
    title: "Researcher FAQ — Purity, Storage, Shipping and Checkout",
    description:
      "Find clear answers about PepLabs purity, storage, shipping, and checkout before you order.",
  },
};

export default function FaqPage() {
  return (
    <>
      <section className="page-shell pt-12 pb-8 md:pt-24 md:pb-14">
        <Reveal>
          <p className="section-kicker">FAQ</p>
          <h1 className="display-title mt-4 max-w-4xl text-3xl text-black md:text-6xl">
            Clear answers for researchers before they reach checkout.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-black/65 md:text-lg">
            Everything researchers usually ask before ordering: purity, storage, certificates of analysis, shipping scope, checkout security, and support response times.
          </p>
        </Reveal>
      </section>

      <section className="page-shell pb-16 md:pb-20">
        <div className="overflow-hidden rounded-[1.75rem] border border-black/10 bg-[rgba(255,252,246,0.72)]">
          {faqs.map((item, index) => (
            <Reveal key={item.question} delay={index * 0.05}>
              <div className="border-b border-black/8 p-6 last:border-b-0 md:p-7">
                <h2 className="text-xl font-semibold text-black md:text-2xl">{item.question}</h2>
                <p className="mt-3 max-w-4xl text-sm leading-7 text-black/62 md:text-base">{item.answer}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-[linear-gradient(130deg,var(--brand-primary),var(--brand-primary-strong))] py-16 md:py-24">
        <div className="page-shell">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[rgba(201,163,77,0.92)]">
              Need more detail?
            </p>
            <h2 className="display-title mt-4 max-w-3xl text-4xl text-white md:text-5xl">
              Still deciding on a vial or planning a larger research order?
            </h2>
            <p className="mt-5 max-w-3xl text-base leading-8 text-white/76">
              Reach out and we can help you review CoAs or discuss bulk institutional options.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center justify-center rounded-[10px] bg-white px-5 py-3 text-sm font-semibold text-[var(--brand-primary)] transition hover:-translate-y-0.5"
              >
                Contact PepLabs
              </Link>
              <Link
                href="/products"
                className="inline-flex min-h-12 items-center justify-center rounded-[10px] border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                Review products
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}