import type { Metadata } from "next";
import { Suspense } from "react";

import { CheckoutContent } from "@/components/checkout-content";

export const metadata: Metadata = {
  title: "Secure Checkout",
  description:
    "Review your cart and continue to CardSurvive's secure Stripe checkout for Australian slab protector orders.",
  robots: {
    index: false,
    follow: false,
  },
};

function CheckoutFallback() {
  return (
    <>
      <section className="relative overflow-hidden bg-[linear-gradient(130deg,var(--brand-primary),var(--brand-primary-strong))] py-16 md:py-20">
        <div className="page-shell">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[rgba(201,163,77,0.92)]">Checkout</p>
          <h1 className="display-title mt-5 max-w-4xl text-4xl text-white md:text-6xl">
            Finalise your order with secure Stripe checkout.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/76 md:text-lg">Loading checkout state...</p>
        </div>
      </section>

      <section className="page-shell py-12 md:py-16">
        <div className="rounded-[1.5rem] border border-black/10 bg-white/80 p-8 text-sm text-black/60">Preparing checkout...</div>
      </section>
    </>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<CheckoutFallback />}>
      <CheckoutContent />
    </Suspense>
  );
}