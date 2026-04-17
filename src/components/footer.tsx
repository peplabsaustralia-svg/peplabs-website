import Link from "next/link";

import { BrandLogo } from "@/components/brand-logo";
import { navigation, siteConfig } from "@/data/site";
import { NewsletterForm } from "@/components/newsletter-form";
import { SquareBadge } from "@/components/square-badge";

const legalLinks = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/shipping", label: "Shipping" },
  { href: "/returns", label: "Returns" },
];

const externalLinks: { href: string; label: string }[] = [];

export function Footer() {
  return (
    <footer className="w-full border-t border-black/10 bg-[linear-gradient(180deg,rgba(255,251,244,0.95),rgba(240,233,218,0.95))] pt-16 pb-10 md:pt-20">
      <div className="page-shell">
        <div className="grid justify-items-center gap-10 text-center lg:grid-cols-[1.35fr_0.65fr_0.9fr] lg:justify-items-start lg:text-left">
          <div className="flex flex-col items-center lg:items-start">
            <BrandLogo showAnnouncement={false} iconSize="sm" />
            <h2 className="display-title mt-6 max-w-xl text-3xl text-black md:text-4xl">
              Research-grade peptides with verified purity and transparent batch records.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-black/62 md:text-lg">
              PepLabs is built around HPLC-verified purity, certificates of analysis, and cold-chain dispatch for Australian researchers.
            </p>
            <div className="mt-6 flex flex-col items-center gap-1.5 text-sm text-black/65 lg:items-start">
              <p>
                <span className="font-medium text-black">Support:</span>{" "}
                <a
                  href={`mailto:${siteConfig.supportEmail}`}
                  className="underline-offset-4 transition hover:text-black hover:underline"
                >
                  {siteConfig.supportEmail}
                </a>
              </p>
              <p>
                <span className="font-medium text-black">Response:</span> {siteConfig.responseTime}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center lg:items-start">
            <p className="section-kicker">Navigate</p>
            <div className="mt-5 flex flex-col items-center gap-3 text-sm text-black/65 lg:items-start">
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
            <p className="mt-4 max-w-sm text-sm leading-7 text-black/65">
              New peptide additions, fresh-batch notifications, and CoA updates — no more than one email a week.
            </p>
            <div className="mt-5 w-full max-w-sm lg:max-w-none">
              <NewsletterForm />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center gap-4 border-t border-black/10 pt-6 text-center text-sm text-black/55 md:flex-row md:items-center md:justify-between md:text-left">
          <p className="md:min-w-[250px]">© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-black/65 md:flex-1 md:flex-nowrap md:justify-center md:gap-5">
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
            <SquareBadge align="end" />
          </div>
        </div>
      </div>
    </footer>
  );
}