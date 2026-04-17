"use client";

import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, FileText, Lock, LockKeyhole, Mail, Minus, Plus, ShieldCheck } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { useCart } from "@/components/cart-provider";
import { Reveal } from "@/components/reveal";
import { SquareBadge } from "@/components/square-badge";
import { formatPrice, products, shippingMethods, siteConfig } from "@/data/site";
import { trackBeginCheckout, trackPurchase } from "@/lib/analytics";
import {
  type ShippingMethodId,
  calculateShippingAud,
  itemsUntilFreeShipping,
  qualifiesForFreeShipping,
} from "@/lib/shipping";

const checkoutTrustPoints = [
  {
    icon: LockKeyhole,
    title: "Encrypted payment via Square",
    body: "PCI-DSS compliant checkout. Your card details never touch PepLabs.",
  },
  {
    icon: ShieldCheck,
    title: "Covered by Australian Consumer Law",
    body: "Statutory guarantees apply. Faulty goods are replaced, repaired or refunded.",
  },
  {
    icon: FileText,
    title: "Tax invoice emailed automatically",
    body: `Full GST breakdown and ABN on every order (${siteConfig.abn}).`,
  },
  {
    icon: Mail,
    title: "Real support, within 1 business day",
    body: "Any question, any order — reply goes straight to a human.",
  },
];

const productImageMap = new Map(products.map((p) => [p.id, p.image]));

function formatCountdown(ms: number): string {
  if (ms <= 0) return "";
  const totalSeconds = Math.floor(ms / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const parts: string[] = [];
  if (days > 0) parts.push(`${days}d`);
  if (hours > 0) parts.push(`${hours}h`);
  if (minutes > 0) parts.push(`${minutes}m`);
  parts.push(`${seconds}s`);
  return parts.join(" ");
}

export function CheckoutContent() {
  const searchParams = useSearchParams();
  const { items, subtotal, totalItems, removeItem, updateQuantity, clearCart } = useCart();
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [shippingMethodId, setShippingMethodId] = useState<ShippingMethodId>("normal");
  const [now, setNow] = useState(() => Date.now());
  const hasCleared = useRef(false);

  // Tick every second so countdown timers stay live.
  const hasLockedMethods = shippingMethods.some(
    (m) => m.unlocksAt && new Date(m.unlocksAt).getTime() > now,
  );
  useEffect(() => {
    if (!hasLockedMethods) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [hasLockedMethods]);

  const isMethodLocked = useCallback(
    (unlocksAt: string | null) => {
      if (!unlocksAt) return false;
      return new Date(unlocksAt).getTime() > now;
    },
    [now],
  );

  const shippingAmount = calculateShippingAud(totalItems, shippingMethodId);
  const isFreeShipping = qualifiesForFreeShipping(totalItems, shippingMethodId);
  const itemsToUnlock = itemsUntilFreeShipping(totalItems, shippingMethodId);

  const handleCheckout = async () => {
    try {
      setStatus("loading");
      setError(null);

      trackBeginCheckout(items, subtotal + shippingAmount);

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
          shippingMethod: shippingMethodId,
        }),
      });

      const data = (await response.json()) as { error?: string; url?: string };

      if (!response.ok || !data.url) {
        throw new Error(data.error ?? "Unable to start checkout.");
      }

      window.location.href = data.url;
    } catch (checkoutError) {
      setStatus("error");
      setError(checkoutError instanceof Error ? checkoutError.message : "Unable to start checkout.");
    }
  };

  const checkoutState = searchParams.get("checkout");
  const sessionId = searchParams.get("session_id");

  useEffect(() => {
    if (checkoutState !== "success" || hasCleared.current) {
      return;
    }

    // Snapshot totals before clearing — GA needs the cart data for the purchase event.
    if (items.length > 0 && sessionId) {
      const gstRate = siteConfig.gstRate;
      const exGstTotal = subtotal + shippingAmount;
      const tax = exGstTotal * gstRate; // GST added on top of ex-GST prices
      const totalIncGst = exGstTotal + tax;

      trackPurchase({
        transactionId: sessionId,
        value: totalIncGst,
        shipping: shippingAmount,
        tax,
        items,
      });
    }

    hasCleared.current = true;
    clearCart();
  }, [checkoutState, clearCart, items, sessionId, shippingAmount, subtotal]);

  return (
    <>
      <section className="relative overflow-hidden bg-[linear-gradient(130deg,var(--brand-primary),var(--brand-primary-strong))] py-16 md:py-20">
        <div className="absolute -top-20 right-[-8rem] h-64 w-64 rounded-full bg-[rgba(201,163,77,0.22)] blur-3xl" />
        <div className="page-shell relative z-10">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[rgba(201,163,77,0.92)]">Checkout</p>
            <h1 className="display-title mt-5 max-w-4xl text-4xl text-white md:text-6xl">
              Finalise your order with secure Square checkout.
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
            <div>
              <p className="font-semibold">Payment completed successfully.</p>
              <p className="mt-1 text-emerald-800/80">
                A confirmation email with your order reference has been sent to the email address provided at checkout.
              </p>
              {sessionId ? (
                <p className="mt-2 font-mono text-xs text-emerald-700/70">
                  Session ref: {sessionId.slice(-8).toUpperCase()}
                </p>
              ) : null}
            </div>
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
                  Add a research peptide from the products page to continue to checkout.
                </p>
                <Link
                  href="/products"
                  className="mt-6 inline-flex items-center gap-2 rounded-[10px] bg-[var(--brand-primary)] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
                >
                  Browse products
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ) : (
              <div className="mt-8 space-y-4">
                {items.map((item) => {
                  const imageSrc = productImageMap.get(item.id);

                  return (
                    <div key={item.id} className="rounded-[1.5rem] border border-black/8 bg-white/85 p-5">
                      <div className="flex items-start gap-4">
                        {imageSrc ? (
                          <Link
                            href={`/products/${item.id}`}
                            className="relative h-24 w-24 shrink-0 overflow-hidden rounded-[1.2rem] bg-[#f7f5f2]"
                          >
                            <Image
                              src={imageSrc}
                              alt={item.name}
                              fill
                              sizes="96px"
                              className="object-contain object-center p-2"
                            />
                          </Link>
                        ) : null}

                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <Link href={`/products/${item.id}`} className="text-lg font-semibold text-black transition-colors hover:text-[var(--brand-primary)]">
                                {item.name}
                              </Link>
                              <p className="mt-1 text-sm text-black/55">{item.fit}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(item.id)}
                              className="shrink-0 text-sm text-black/45 transition hover:text-black"
                            >
                              Remove
                            </button>
                          </div>

                          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                            <div className="inline-flex items-center rounded-[10px] border border-black/10 bg-[var(--highlight)] px-2 py-1">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                aria-label={`Decrease ${item.name} quantity`}
                                className="rounded-[10px] p-1.5 text-black/65 transition hover:bg-white"
                              >
                                <Minus className="h-4 w-4" aria-hidden="true" />
                              </button>
                              <span className="min-w-8 text-center text-sm font-medium text-black" aria-label={`Quantity: ${item.quantity}`}>{item.quantity}</span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                aria-label={`Increase ${item.name} quantity`}
                                className="rounded-[10px] p-1.5 text-black/65 transition hover:bg-white"
                              >
                                <Plus className="h-4 w-4" aria-hidden="true" />
                              </button>
                            </div>
                            <p className="text-base font-semibold text-black">{formatPrice(item.price * item.quantity)}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="rounded-[2rem] border border-black/10 bg-white/82 p-6 shadow-[0_24px_64px_rgba(10,39,66,0.08)] md:p-8">
            <p className="section-kicker">Order summary</p>
            <h2 className="mt-4 text-3xl font-semibold text-black">Ready to pay</h2>

            {items.length > 0 ? (
              <div className="mt-6">
                <p className="text-xs uppercase tracking-[0.2em] text-black/45">Delivery method</p>
                <div className="mt-3 space-y-2">
                  {shippingMethods.map((method) => {
                    const locked = isMethodLocked(method.unlocksAt);
                    const isSelected = shippingMethodId === method.id;
                    const methodFree = qualifiesForFreeShipping(totalItems, method.id);
                    const methodRate = calculateShippingAud(totalItems, method.id);
                    const remaining = method.unlocksAt
                      ? new Date(method.unlocksAt).getTime() - now
                      : 0;

                    return (
                      <label
                        key={method.id}
                        className={`flex items-start gap-3 rounded-[1.3rem] border p-4 transition ${
                          locked
                            ? "cursor-not-allowed border-black/6 bg-black/[0.02] opacity-65"
                            : isSelected
                              ? "cursor-pointer border-[var(--brand-primary)] bg-[rgba(201,163,77,0.08)]"
                              : "cursor-pointer border-black/8 bg-white/60 hover:border-black/16"
                        }`}
                      >
                        <input
                          type="radio"
                          name="shipping-method"
                          value={method.id}
                          checked={isSelected}
                          disabled={locked}
                          onChange={() => setShippingMethodId(method.id)}
                          className="mt-0.5 accent-[var(--brand-primary)]"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-black">{method.label}</span>
                            <span className="text-sm font-semibold text-black">
                              {locked ? (
                                <span className="text-black/40">Coming soon</span>
                              ) : methodFree ? (
                                <span className="text-emerald-700">FREE</span>
                              ) : methodRate === 0 ? (
                                "Free"
                              ) : (
                                formatPrice(methodRate)
                              )}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-black/55">{method.description}</p>
                          {locked ? (
                            <p className="mt-1 text-xs font-medium tabular-nums text-[var(--brand-primary)]">
                              Unlocks in {formatCountdown(remaining)}
                            </p>
                          ) : (
                            <p className="mt-0.5 text-xs text-black/45">{method.estimate}</p>
                          )}
                        </div>
                      </label>
                    );
                  })}
                </div>
                {itemsToUnlock !== null && itemsToUnlock > 0 ? (
                  <div className="mt-3 rounded-[1.3rem] border border-[rgba(201,163,77,0.38)] bg-[rgba(201,163,77,0.12)] px-5 py-3 text-sm font-medium text-[var(--brand-primary)]">
                    Add {itemsToUnlock} more {itemsToUnlock === 1 ? "vial" : "vials"} to unlock <span className="font-semibold">FREE standard post</span>.
                  </div>
                ) : isFreeShipping ? (
                  <div className="mt-3 rounded-[1.3rem] border border-emerald-200 bg-emerald-50 px-5 py-3 text-sm font-medium text-emerald-900">
                    Free standard post unlocked.
                  </div>
                ) : null}
              </div>
            ) : null}

            <div className="mt-6 rounded-[1.5rem] border border-black/8 bg-white/85 p-5">
              <div className="flex items-center justify-between border-b border-black/8 pb-3 text-sm text-black/58">
                <span>Items</span>
                <span className="font-semibold text-black">{items.reduce((sum, item) => sum + item.quantity, 0)}</span>
              </div>
              <div className="mt-3 flex items-center justify-between text-sm text-black/58">
                <span>Subtotal (ex GST)</span>
                <span className="font-semibold text-black">{formatPrice(subtotal)}</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-sm text-black/58">
                <span>Shipping ({shippingMethods.find((m) => m.id === shippingMethodId)?.label})</span>
                {items.length === 0 ? (
                  <span>—</span>
                ) : shippingAmount === 0 ? (
                  <span className="font-semibold text-emerald-700">FREE</span>
                ) : (
                  <span>{formatPrice(shippingAmount)}</span>
                )}
              </div>
              <div className="mt-2 flex items-center justify-between text-sm text-black/58">
                <span>GST (10%)</span>
                <span>
                  {items.length === 0
                    ? "—"
                    : formatPrice((subtotal + shippingAmount) * siteConfig.gstRate)}
                </span>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-black/8 pt-4">
                <span className="text-sm text-black/58">Total (inc GST)</span>
                <span className="text-2xl font-semibold text-black">
                  {formatPrice(
                    items.length > 0 ? (subtotal + shippingAmount) * (1 + siteConfig.gstRate) : 0,
                  )}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              disabled={items.length === 0 || status === "loading"}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-[10px] bg-[var(--brand-primary)] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:bg-black/30"
            >
              {status === "loading" ? "Starting secure checkout..." : "Continue to secure checkout"}
              {status !== "loading" ? <Lock className="h-4 w-4" /> : null}
            </button>

            <div className="mt-3">
              <SquareBadge size="sm" />
            </div>

            {error ? (
              <p className="mt-4 rounded-[1.5rem] border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-950">
                {error}
              </p>
            ) : null}

            <div className="mt-6 rounded-[1.5rem] border border-black/8 bg-[rgba(255,251,244,0.85)] p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-black/45">Checkout assurance</p>
              <div className="mt-4 space-y-4">
                {checkoutTrustPoints.map((point) => {
                  const Icon = point.icon;
                  return (
                    <div key={point.title} className="flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[rgba(201,163,77,0.16)] text-[var(--gold-strong)]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-black">{point.title}</p>
                        <p className="mt-0.5 text-xs leading-6 text-black/58">{point.body}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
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
