import type { Metadata } from "next";
import Link from "next/link";

import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms of Service | CardSurvive",
  description:
    "Terms that apply to purchases and use of the CardSurvive website and products.",
};

export default function TermsPage() {
  return (
    <>
      <section className="page-shell pt-12 pb-8 md:pt-20 md:pb-10">
        <p className="section-kicker">Legal</p>
        <h1 className="display-title mt-4 max-w-4xl text-3xl text-black md:text-5xl">
          Terms of Service
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-8 text-black/65">
          These terms govern your use of the CardSurvive website and the purchase of our products.
          By using this site or placing an order, you agree to these Terms of Service.
        </p>
      </section>

      <section className="page-shell pb-16 md:pb-24">
        <div className="space-y-4 rounded-[1.75rem] border border-black/10 bg-white/75 p-6 md:p-8">
          <p className="text-sm leading-7 text-black/60">Effective date: 2 April 2026</p>

          <div>
            <h2 className="text-xl font-semibold text-black">1. Acceptance of terms</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              These terms apply to your use of this website and purchases made through it. If you do
              not agree, you should not use the site or place orders.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">2. Website use</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              You agree to use this website lawfully and not attempt to interfere with security,
              platform integrity, or other users. You must not submit false, misleading, or fraudulent
              information.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">3. Product information and availability</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              We aim to keep product descriptions, pricing, imagery, and stock levels accurate.
              However, errors may occur and stock may change quickly. We may correct errors and update
              details without prior notice.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">4. Orders and pricing</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              Prices are listed in AUD unless otherwise stated. Submitting an order is an offer to
              purchase. We may accept or decline orders for reasons including stock unavailability,
              payment issues, or suspected fraud.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">5. Payments</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              Payments are processed through Stripe. By placing an order, you confirm you are authorised
              to use the selected payment method and that the billing details provided are accurate.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">6. Shipping, returns, and refunds</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              Shipping timelines, dispatch procedures, and delivery terms are detailed in our{" "}
              <Link href="/shipping" className="underline decoration-black/25 underline-offset-4">
                Shipping Policy
              </Link>
              . Return and refund conditions are detailed in our{" "}
              <Link href="/returns" className="underline decoration-black/25 underline-offset-4">
                Returns and Refunds Policy
              </Link>
              .
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">7. Australian Consumer Law</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              Nothing in these terms excludes, restricts, or modifies rights or remedies that cannot
              be excluded under the Australian Consumer Law (ACL) or other applicable laws.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">8. Intellectual property</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              Content on this website, including branding, text, graphics, and media, is owned by or
              licensed to CardSurvive and must not be copied or used without permission except where
              permitted by law.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">9. Limitation of liability</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              To the extent permitted by law, we are not liable for indirect or consequential losses.
              Where liability cannot be excluded, it is limited as permitted by law.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">10. Privacy</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              Our handling of personal information is set out in our{" "}
              <Link href="/privacy" className="underline decoration-black/25 underline-offset-4">
                Privacy Policy
              </Link>
              .
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">11. Governing law and changes</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              These terms are governed by the laws of Australia. We may update these terms from time
              to time by publishing a revised version on this page. Questions can be sent to{" "}
              <a className="underline decoration-black/25 underline-offset-4" href={`mailto:${siteConfig.supportEmail}`}>
                {siteConfig.supportEmail}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
