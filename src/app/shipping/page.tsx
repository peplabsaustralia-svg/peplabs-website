import type { Metadata } from "next";

import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Shipping Policy | CardSurvive",
  description:
    "Shipping timeframes, dispatch expectations, and delivery information for CardSurvive orders.",
};

export default function ShippingPage() {
  return (
    <>
      <section className="page-shell pt-12 pb-8 md:pt-20 md:pb-10">
        <p className="section-kicker">Legal</p>
        <h1 className="display-title mt-4 max-w-4xl text-3xl text-black md:text-5xl">
          Shipping Policy
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-8 text-black/65">
          This policy outlines dispatch timing, delivery expectations, and shipping responsibilities
          for CardSurvive orders.
        </p>
      </section>

      <section className="page-shell pb-16 md:pb-24">
        <div className="space-y-4 rounded-[1.75rem] border border-black/10 bg-white/75 p-6 md:p-8">
          <p className="text-sm leading-7 text-black/60">Effective date: 2 April 2026</p>

          <div>
            <h2 className="text-xl font-semibold text-black">1. Shipping region</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              Launch shipping is currently focused on {siteConfig.shippingRegion}. If international
              shipping opens, this page will be updated.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">2. Processing and dispatch</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              Orders are generally processed within 1 to 3 business days after payment confirmation.
              Processing time may be longer during peak periods, promotional events, and public holidays.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">3. Delivery estimates</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              Typical delivery targets after dispatch are:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-black/62 md:text-base">
              <li>Metro areas: 2 to 6 business days</li>
              <li>Regional areas: 3 to 10 business days</li>
              <li>Remote areas: longer transit windows may apply</li>
            </ul>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              Delivery windows are estimates only and are not guaranteed. Carrier delays may occur due
              to weather, logistics constraints, or other factors outside our control.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">4. Shipping costs</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              Shipping fees are displayed at checkout before payment and may vary by destination,
              shipping method, and order size.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">5. Delivery details and failed delivery</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              Customers are responsible for providing accurate shipping details at checkout. If an
              incorrect address is supplied, redelivery fees or re-shipping charges may apply.
            </p>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              Where authority to leave is selected or applied by the carrier, delivery may be completed
              without signature in accordance with carrier terms.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">6. Lost, delayed, or damaged parcels</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              If your parcel is lost or arrives damaged, contact us at{" "}
              <a className="underline decoration-black/25 underline-offset-4" href={`mailto:${siteConfig.supportEmail}`}>
                {siteConfig.supportEmail}
              </a>
              within 7 days of expected delivery (or as soon as practicable). We will work with you and
              the carrier to investigate and resolve the issue.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">7. Consumer rights</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              This policy operates alongside rights you may have under the Australian Consumer Law,
              including rights relating to goods that are not of acceptable quality.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">8. Policy updates</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              We may update this Shipping Policy from time to time. The latest version will always be
              published on this page.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
