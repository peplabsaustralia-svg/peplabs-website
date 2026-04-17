import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock3, Mail, MapPin, PhoneCall } from "lucide-react";

import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Support — CoA, Orders and Bulk Research",
  description:
    "Contact PepLabs for certificate of analysis questions, order support, or bulk research enquiries with Australian-based email support.",
  keywords: [
    "contact PepLabs",
    "research peptide support",
    "peptide certificate of analysis",
    "bulk research peptides Australia",
  ],
  openGraph: {
    title: "Contact Support — CoA, Orders and Bulk Research",
    description:
      "Reach PepLabs for CoA questions, order support, and bulk research peptide enquiries.",
  },
};

const contactCards = [
  {
    icon: Mail,
    label: "Support email",
    value: siteConfig.supportEmail,
  },
  {
    icon: Clock3,
    label: "Response window",
    value: siteConfig.responseTime,
  },
  {
    icon: MapPin,
    label: "Shipping scope",
    value: `${siteConfig.shippingRegion}-wide dispatch`,
  },
  {
    icon: PhoneCall,
    label: "Support channel",
    value: siteConfig.supportChannel,
  },
  {
    icon: Mail,
    label: "Best contact method",
    value: "Email is fastest for CoA, purity, and order support.",
  },
  {
    icon: Clock3,
    label: "Bulk research enquiries",
    value: "Accepted for larger institutional and research-group orders.",
  },
];

const contactGuides = [
  "For product questions, include the peptide name and vial size you are reviewing.",
  "For order support, include your order number so we can help faster.",
  "For bulk research enquiries, include expected quantity and delivery region.",
];

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[linear-gradient(130deg,var(--brand-primary),var(--brand-primary-strong))] py-16 md:py-20">
        <div className="absolute -top-24 right-[-8rem] h-72 w-72 rounded-full bg-[rgba(201,163,77,0.22)] blur-3xl" />
        <div className="page-shell relative z-10">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[rgba(201,163,77,0.9)]">Contact</p>
              <h1 className="display-title mt-5 max-w-4xl text-4xl text-white md:text-6xl">
                Get support built for research workflows.
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-8 text-white/76 md:text-lg">
                Need help with certificates of analysis, order support, or bulk research supply? Send us a message and we will point you in the right direction.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="mailto:support@peplabsaus.com.au"
                  className="inline-flex items-center gap-2 rounded-[10px] bg-white px-6 py-3 text-sm font-semibold text-[var(--brand-primary)] transition hover:-translate-y-0.5"
                >
                  Email support
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-[10px] border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  Browse products
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="hidden lg:flex justify-end">
                <div className="relative h-[220px] w-[220px] rounded-[2rem] border border-white/20 bg-white/10 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.22)]">
                  <Image
                    src="/peplabs-mark.png"
                    alt="PepLabs mark"
                    fill
                    sizes="220px"
                    className="object-contain p-6 drop-shadow-[0_20px_40px_rgba(0,0,0,0.32)]"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="page-shell py-10 md:py-12">
        <Reveal>
          <div className="rounded-[1.9rem] border border-black/12 bg-[linear-gradient(180deg,rgba(255,251,244,0.98),rgba(233,241,252,0.86))] p-6 md:p-8">
            <p className="section-kicker">Before you send</p>
            <h2 className="display-title mt-4 text-3xl text-black md:text-4xl">
              Send the details that get faster answers.
            </h2>
            <div className="mt-6 space-y-3 text-sm leading-7 text-black/76">
              {contactGuides.map((item) => (
                <div key={item} className="rounded-[1.2rem] border border-black/10 bg-white/90 px-4 py-3">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <section className="page-shell pb-16 md:pb-24">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-start">
          <div className="max-w-3xl">
            <Reveal>
              <ContactForm />
            </Reveal>
          </div>

          <div className="grid w-full max-w-sm gap-4 lg:justify-self-end">
            {contactCards.map((item, index) => (
              <Reveal key={item.label} delay={index * 0.06}>
                <div className="rounded-[1.7rem] border border-black/10 bg-white/75 p-6 shadow-[0_20px_56px_rgba(10,39,66,0.08)]">
                  <item.icon className="h-5 w-5 text-[var(--gold-strong)]" />
                  <p className="section-kicker">{item.label}</p>
                  <p className="mt-4 text-base leading-7 text-black/68">{item.value}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}