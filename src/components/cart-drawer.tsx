"use client";

import Link from "next/link";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";

import { StripeBadge } from "@/components/stripe-badge";
import { formatPrice } from "@/data/site";
import { useCart } from "@/components/cart-provider";
import { trackViewCart } from "@/lib/analytics";
import {
  itemsUntilFreeShipping,
  qualifiesForFreeShipping,
} from "@/lib/shipping";

export function CartDrawer() {
  const { items, subtotal, totalItems, isOpen, closeCart, removeItem, updateQuantity } = useCart();

  const isFreeShipping = qualifiesForFreeShipping(totalItems);
  const itemsToUnlock = itemsUntilFreeShipping(totalItems);

  useEffect(() => {
    if (isOpen && items.length > 0) {
      trackViewCart(items, subtotal);
    }
  }, [isOpen, items, subtotal]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <>
          <motion.button
            type="button"
            aria-label="Close cart"
            className="fixed inset-0 z-40 bg-[rgba(15,23,42,0.18)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            onClick={closeCart}
          />

          <motion.aside
            className="fixed top-0 right-0 z-50 flex h-full w-full max-w-xl flex-col border-l border-black/10 bg-[rgb(251,249,246)] p-6 shadow-[0_24px_64px_rgba(15,23,42,0.14)]"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            style={{ willChange: "transform", transform: "translateZ(0)", backfaceVisibility: "hidden" }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="section-kicker">Your cart</p>
                <h2 className="mt-3 text-2xl font-semibold text-black">Collector checkout</h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                className="rounded-full border border-black/10 p-3 text-black/70 transition hover:bg-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="mt-8 flex flex-1 flex-col items-center justify-center rounded-[2rem] border border-dashed border-black/12 bg-white/70 px-8 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-black text-white">
                  <ShoppingBag className="h-7 w-7" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-black">Your cart is empty</h3>
                <p className="mt-3 max-w-sm text-sm leading-6 text-black/60">
                  Add a slab protector to start the checkout flow. Stripe can be activated later with environment variables.
                </p>
                <Link
                  href="/products"
                  onClick={closeCart}
                  className="mt-6 rounded-full bg-black px-5 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5"
                >
                  Browse products
                </Link>
              </div>
            ) : (
              <>
                {isFreeShipping ? (
                  <div className="mt-6 rounded-[1.3rem] border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">
                    🎉 Free shipping unlocked.
                  </div>
                ) : (
                  <div className="mt-6 rounded-[1.3rem] border border-[rgba(201,163,77,0.38)] bg-[rgba(201,163,77,0.12)] px-4 py-3 text-sm font-medium text-[var(--brand-primary)]">
                    🚚 Add {itemsToUnlock} more {itemsToUnlock === 1 ? "protector" : "protectors"} to unlock <span className="font-semibold">FREE shipping</span>.
                  </div>
                )}

                <div className="mt-6 flex-1 space-y-4 overflow-y-auto pr-2">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-[1.75rem] border border-black/8 bg-white/80 p-5 shadow-[0_24px_60px_rgba(15,23,42,0.08)]"
                    >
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

                      <div className="mt-5 flex items-center justify-between gap-4">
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

                <div className="mt-6 rounded-[2rem] border border-black/8 bg-white/85 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.08)]">
                  <div className="flex items-center justify-between text-sm text-black/55">
                    <span>Subtotal</span>
                    <span className="text-xl font-semibold text-black">{formatPrice(subtotal)}</span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-black/55">
                    Shipping and taxes are calculated during the Stripe checkout flow.
                  </p>
                  <div className="mt-5 flex flex-col gap-3">
                    <Link
                      href="/checkout"
                      onClick={closeCart}
                      className="rounded-full bg-black px-5 py-3 text-center text-sm font-medium text-white transition hover:-translate-y-0.5"
                    >
                      Go to checkout
                    </Link>
                    <StripeBadge size="sm" />
                    <button
                      type="button"
                      onClick={closeCart}
                      className="rounded-full border border-black/10 px-5 py-3 text-sm font-medium text-black transition hover:bg-[var(--highlight)]"
                    >
                      Keep browsing
                    </button>
                  </div>
                </div>
              </>
            )}
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}