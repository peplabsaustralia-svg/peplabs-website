import type { Metadata } from "next";

import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy | CardSurvive",
  description:
    "How CardSurvive handles personal information in line with Australian privacy principles.",
};

export default function PrivacyPage() {
  return (
    <>
      <section className="page-shell pt-12 pb-8 md:pt-20 md:pb-10">
        <p className="section-kicker">Legal</p>
        <h1 className="display-title mt-4 max-w-4xl text-3xl text-black md:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-8 text-black/65">
          This policy explains how CardSurvive collects, uses, stores, and discloses personal
          information when you visit our website, place an order, contact support, or join our
          mailing list. We aim to manage personal information in line with the Privacy Act 1988
          (Cth) and the Australian Privacy Principles (APPs).
        </p>
      </section>

      <section className="page-shell pb-16 md:pb-24">
        <div className="space-y-4 rounded-[1.75rem] border border-black/10 bg-white/75 p-6 md:p-8">
          <p className="text-sm leading-7 text-black/60">Effective date: 2 April 2026</p>

          <div>
            <h2 className="text-xl font-semibold text-black">1. Who we are and scope</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              This Privacy Policy applies to CardSurvive and personal information collected through
              our website and customer support channels. It does not apply to third-party websites or
              services that we link to or integrate with.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">2. What personal information we collect</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              Depending on your interaction with us, we may collect your name, email address, delivery
              address, phone number (if provided), order details, support messages, and technical usage
              data (such as browser, device, and page interaction information).
            </p>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              Payment card data is handled by our payment processor, Stripe. We do not store full card
              numbers, CVV codes, or complete payment credentials on our servers.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">3. How we collect information</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              We collect information directly from you when you place orders, complete forms, subscribe
              to updates, or contact support. We also collect technical and usage data automatically
              through standard website technologies such as cookies and analytics tools.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">4. Why we collect and use information</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              We use personal information to operate our store, process and deliver orders, provide
              support, send essential transactional messages, improve product and website performance,
              and meet legal, accounting, and fraud-prevention obligations.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">5. Disclosure to service providers</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              We may disclose personal information to third parties who help us run the business,
              including payment processors, shipping/carrier providers, hosting/platform providers,
              and customer communications providers.
            </p>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              We take reasonable steps to ensure those providers handle personal information securely
              and only for legitimate business purposes.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">6. Overseas disclosure</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              Some service providers may store or process data outside Australia. Where this occurs,
              we take reasonable steps to ensure safeguards are in place that are consistent with
              privacy obligations.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">7. Cookies and analytics</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              We use cookies and similar technologies for website functionality, performance
              monitoring, and analytics. You can usually manage cookie settings in your browser,
              but disabling some cookies may affect site functionality.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">8. Storage, retention, and security</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              We take reasonable technical and organisational steps to protect personal information from
              misuse, interference, loss, and unauthorised access, modification, or disclosure. We keep
              information only as long as reasonably required for business and legal purposes.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">9. Direct marketing</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              If you opt in to marketing messages, you may unsubscribe at any time using the unsubscribe
              link in the message or by contacting us directly.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">10. Access and correction</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              You can request access to, or correction of, your personal information by contacting us at{" "}
              <a className="underline decoration-black/25 underline-offset-4" href={`mailto:${siteConfig.supportEmail}`}>
                {siteConfig.supportEmail}
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">11. Privacy complaints</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              If you believe we have not handled your personal information correctly, contact us first
              so we can investigate and respond. If unresolved, you may contact the Office of the
              Australian Information Commissioner (OAIC).
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">12. Changes to this policy</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              We may update this Privacy Policy from time to time. The latest version will be posted
              on this page with an updated effective date.
            </p>
          </div>

        </div>
      </section>
    </>
  );
}
