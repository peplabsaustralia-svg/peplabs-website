"use client";

import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, Lock, Minus, Plus, ShieldCheck } from "lucide-react";
import { Suspense, useState } from "react";

import { useCart } from "@/components/cart-provider";
import { Reveal } from "@/components/reveal";
import { formatPrice } from "@/data/site";

const checkoutTrustPoints = [
  "Secure Stripe payment flow",
  "Australia-first shipping at launch",
  "Cart stays intact if checkout is cancelled",
];

function CheckoutContent() {
  const searchParams = useSearchParams();
  const { items, subtotal, removeItem, updateQuantity } = useCart();
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  const handleCheckout = async () => {
    try {
      setStatus("loading");
      setError(null);

      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          items: items.map((item) => ({
            productId: item.id,
            quantity: item.quantity,
          })),
        }),
      });

      const data = (await response.json()) as { error?: string; url?: string };

      if (!response.ok || !data.url) {
        throw new Error(data.error ?? "Unable to start checkout.");
      }

      window.location.href = data.url;
    } catch (checkoutError) {
      setStatus("error");
      setError(
        checkoutError instanceof Error
          ? checkoutError.message
          : "Unable to start checkout.",
      );
    }
  };

  const checkoutState = searchParams.get("checkout");

  return (
    <>
      <section className="relative overflow-hidden bg-[linear-gradient(130deg,var(--brand-primary),var(--brand-primary-strong))] py-16 md:py-20">
        <div className="absolute -top-20 right-[-8rem] h-64 w-64 rounded-full bg-[rgba(201,163,77,0.22)] blur-3xl" />
        <div className="page-shell relative z-10">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[rgba(201,163,77,0.92)]">Checkout</p>
            <h1 className="display-title mt-5 max-w-4xl text-4xl text-white md:text-6xl">
              Finalise your order with secure Stripe checkout.
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-8 text-white/76 md:text-lg">
              Review quantities, confirm your subtotal, and continue to a secure payment session.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="page-shell py-12 md:py-16">
        {checkoutState === "success" ? (
          <div className="mb-6 flex items-start gap-3 rounded-[1.3rem] border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm text-emerald-900">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            <p>Payment was completed successfully. You can now add a dedicated order confirmation page if required.</p>
          </div>
        ) : null}

        {checkoutState === "cancelled" ? (
          <div className="mb-6 rounded-[1.3rem] border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-900">
            Checkout was cancelled. Your cart is still here.
          </div>
        ) : null}

        <div className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
          <div className="rounded-[2rem] border border-black/10 bg-white/80 p-6 shadow-[0_24px_64px_rgba(10,39,66,0.08)] md:p-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="section-kicker">Cart review</p>
                <h2 className="mt-4 text-3xl font-semibold text-black">Your lineup</h2>
              </div>
              <Link href="/products" className="text-sm font-medium text-black/65 transition hover:text-black">
                Continue shopping
              </Link>
            </div>

            {items.length === 0 ? (
              <div className="mt-8 rounded-[1.75rem] border border-dashed border-black/12 bg-white/70 p-8 text-center">
                <p className="text-lg font-semibold text-black">Your cart is empty.</p>
                <p className="mt-3 text-sm leading-7 text-black/60">
                  Add a protector from the products page to continue to checkout.
                </p>
                <Link
                  href="/products"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--brand-primary)] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
                >
                  Browse products
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ) : (
              <div className="mt-8 space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="rounded-[1.5rem] border border-black/8 bg-white/85 p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-lg font-semibold text-black">{item.name}</p>
                        <p className="mt-1 text-sm text-black/55">{item.fit}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="text-sm text-black/45 transition hover:text-black"
                      >
                        Remove
                      </button>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                      <div className="inline-flex items-center rounded-full border border-black/10 bg-[var(--highlight)] px-2 py-1">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="rounded-full p-2 text-black/65 transition hover:bg-white"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="min-w-10 text-center text-sm font-medium text-black">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="rounded-full p-2 text-black/65 transition hover:bg-white"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="text-base font-semibold text-black">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-[2rem] border border-black/10 bg-white/82 p-6 shadow-[0_24px_64px_rgba(10,39,66,0.08)] md:p-8">
            <p className="section-kicker">Order summary</p>
            <h2 className="mt-4 text-3xl font-semibold text-black">Ready to pay</h2>

            <div className="mt-8 rounded-[1.5rem] border border-black/8 bg-white/85 p-5">
              <div className="flex items-center justify-between border-b border-black/8 pb-3 text-sm text-black/58">
                <span>Items</span>
                <span className="font-semibold text-black">{items.reduce((sum, item) => sum + item.quantity, 0)}</span>
              </div>
              <div className="mt-3 flex items-center justify-between text-sm text-black/58">
                <span>Subtotal</span>
                <span className="font-semibold text-black">{formatPrice(subtotal)}</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-sm text-black/58">
                <span>Shipping</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-sm text-black/58">
                <span>Taxes</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-black/8 pt-4">
                <span className="text-sm text-black/58">Estimated total</span>
                <span className="text-2xl font-semibold text-black">{formatPrice(subtotal)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              disabled={items.length === 0 || status === "loading"}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--brand-primary)] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:bg-black/30"
            >
              {status === "loading" ? "Starting secure checkout..." : "Continue to secure checkout"}
              {status !== "loading" ? <Lock className="h-4 w-4" /> : null}
            </button>

            <div className="mt-3 flex items-center justify-center gap-2 text-xs text-black/55">
              <Image
                src="/stripe-logo.svg"
                alt="Powered by Stripe"
                width={150}
                height={34}
                className="h-5 w-auto opacity-90 [filter:hue-rotate(186deg)_saturate(0.55)_brightness(0.72)]"
              />
            </div>

            {error ? (
              <p className="mt-4 rounded-[1.5rem] border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-950">
                {error}
              </p>
            ) : null}

            <div className="mt-6 rounded-[1.5rem] border border-black/8 bg-[rgba(255,251,244,0.85)] p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-black/45">Checkout assurance</p>
              <div className="mt-3 space-y-2 text-sm leading-7 text-black/62">
                {checkoutTrustPoints.map((point) => (
                  <div key={point} className="flex items-start gap-2">
                    <ShieldCheck className="mt-1 h-4 w-4 shrink-0 text-[var(--gold-strong)]" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 rounded-[1.3rem] border border-dashed border-black/12 bg-white/75 px-4 py-3 text-xs leading-6 text-black/58">
              Live Stripe redirects require STRIPE_SECRET_KEY and NEXT_PUBLIC_SITE_URL in your environment.
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-black/58">
              <Link href="/privacy" className="border-b border-transparent pb-0.5 transition hover:border-black/20 hover:text-black">
                Privacy
              </Link>
              <Link href="/terms" className="border-b border-transparent pb-0.5 transition hover:border-black/20 hover:text-black">
                Terms
              </Link>
              <Link href="/shipping" className="border-b border-transparent pb-0.5 transition hover:border-black/20 hover:text-black">
                Shipping
              </Link>
              <Link href="/returns" className="border-b border-transparent pb-0.5 transition hover:border-black/20 hover:text-black">
                Returns
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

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