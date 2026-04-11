import Link from "next/link";

import { BrandLogo } from "@/components/brand-logo";
import { navigation, siteConfig } from "@/data/site";
import { NewsletterForm } from "@/components/newsletter-form";
import { StripeBadge } from "@/components/stripe-badge";

const legalLinks = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/shipping", label: "Shipping" },
  { href: "/returns", label: "Returns" },
];

const externalLinks = [
  { href: "https://grading.cardrevive.com.au", label: "AI-Pregrading" },
  { href: "https://cardrevive.com.au", label: "Card Restoration" },
];

export function Footer() {
  return (
    <footer className="border-t border-black/5 pt-20 pb-10">
      <div className="page-shell">
        <div className="rounded-[2rem] border border-black/8 bg-[linear-gradient(180deg,rgba(255,251,244,0.94),rgba(244,239,229,0.9))] p-8 shadow-[0_24px_70px_rgba(10,39,66,0.1)] md:p-10">
          <div className="grid justify-items-center gap-10 text-center lg:grid-cols-[1.35fr_0.65fr_0.9fr] lg:justify-items-start lg:text-left">
            <div className="flex flex-col items-center lg:items-start">
              <BrandLogo showAnnouncement={false} iconSize="sm" />
              <h2 className="display-title mt-5 max-w-xl text-3xl text-black md:text-4xl">
                Premium slab protection with a cleaner display-first finish.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-black/62 md:text-lg">
                CardSurvive is built around simple fit, premium presentation, and straightforward checkout for collectors.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm text-black/60 lg:justify-start">
                <div className="rounded-full border border-black/8 bg-white/72 px-4 py-2.5">
                  <span className="font-medium text-black">Support:</span> {siteConfig.supportEmail}
                </div>
                <div className="rounded-full border border-black/8 bg-white/72 px-4 py-2.5">
                  <span className="font-medium text-black">Response:</span> {siteConfig.responseTime}
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center lg:items-start">
              <p className="section-kicker">Navigate</p>
              <div className="mt-5 flex flex-col items-center gap-3 text-sm text-black/62 lg:items-start">
                {navigation.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="inline-flex w-fit items-center border-b border-transparent pb-1 transition hover:border-black/20 hover:text-black"
                  >
                    {link.label}
                  </Link>
                ))}
                {externalLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center border-b border-transparent pb-1 transition hover:border-black/20 hover:text-black"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-center lg:items-start">
              <p className="section-kicker">Newsletter</p>
              <p className="mt-4 max-w-sm text-sm leading-7 text-black/62">
                Join for launch updates, new protector releases, and collector-focused fit notes.
              </p>
              <div className="mt-5 w-full max-w-sm lg:max-w-none">
                <NewsletterForm />
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center gap-4 border-t border-black/8 pt-6 text-center text-sm text-black/52 md:flex-row md:items-center md:justify-between md:text-left">
            <p className="md:min-w-[250px]">© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
            <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-black/62 md:flex-1 md:flex-nowrap md:justify-center md:gap-5">
              {legalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex w-fit items-center whitespace-nowrap border-b border-transparent pb-0.5 transition hover:border-black/20 hover:text-black"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="md:min-w-[250px]">
              <StripeBadge align="end" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}