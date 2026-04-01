import type { Metadata } from "next";

import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Returns and Refunds | CardSurvive",
  description:
    "Returns, refunds, and exchange policy with Australian Consumer Law rights for CardSurvive customers.",
};

export default function ReturnsPage() {
  return (
    <>
      <section className="page-shell pt-12 pb-8 md:pt-20 md:pb-10">
        <p className="section-kicker">Legal</p>
        <h1 className="display-title mt-4 max-w-4xl text-3xl text-black md:text-5xl">
          Returns and Refunds
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-8 text-black/65">
          This policy explains your return and refund options, including rights under the Australian
          Consumer Law (ACL).
        </p>
      </section>

      <section className="page-shell pb-16 md:pb-24">
        <div className="space-y-4 rounded-[1.75rem] border border-black/10 bg-white/75 p-6 md:p-8">
          <p className="text-sm leading-7 text-black/60">Effective date: 2 April 2026</p>

          <div>
            <h2 className="text-xl font-semibold text-black">1. ACL rights</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              Our goods come with guarantees that cannot be excluded under Australian Consumer Law. You
              are entitled to a replacement or refund for a major failure and compensation for any other
              reasonably foreseeable loss or damage. You are also entitled to have goods repaired or
              replaced if goods fail to be of acceptable quality and the failure does not amount to a
              major failure.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">2. Change-of-mind returns</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              We may accept change-of-mind returns within 14 days of delivery where items are unused,
              in original condition, and returned with all original packaging and accessories.
            </p>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              Change-of-mind return shipping is generally paid by the customer unless otherwise stated.
              Original shipping charges are usually non-refundable for change-of-mind requests.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">3. Non-returnable situations</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              To the extent permitted by law, we may decline change-of-mind returns where items show
              signs of use, are damaged after delivery by misuse, or are returned without required
              components and packaging.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">4. Faulty, damaged, or incorrect items</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              If an item is faulty, damaged on arrival, or incorrect, contact us promptly with your
              order number and clear photos where applicable. We may request additional information to
              assess the issue and determine the correct remedy under ACL.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">5. Return approval process</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              Email {siteConfig.supportEmail} with your order number, reason for return, and relevant
              supporting details. We will provide return instructions once your request is assessed.
            </p>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              Items returned without prior approval may delay processing.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">6. Inspection and outcomes</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              Once we receive returned goods, we inspect them and confirm the outcome. Depending on the
              circumstances and your ACL rights, outcomes may include repair, replacement, store credit,
              or refund.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">7. Refund timing</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              Approved refunds are generally processed to the original payment method within 5 to 10
              business days, depending on your payment provider.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-black">8. Contact</h2>
            <p className="mt-3 text-sm leading-7 text-black/62 md:text-base">
              For return and refund queries, contact{" "}
              <a className="underline decoration-black/25 underline-offset-4" href={`mailto:${siteConfig.supportEmail}`}>
                {siteConfig.supportEmail}
              </a>
              .
            </p>
          </div>

          <p className="rounded-[1.2rem] border border-dashed border-black/14 bg-[rgba(255,251,244,0.7)] px-4 py-3 text-xs leading-6 text-black/55">
            This policy is a practical ecommerce template and is not legal advice. Obtain independent
            legal review before production use.
          </p>
        </div>
      </section>
    </>
  );
}
