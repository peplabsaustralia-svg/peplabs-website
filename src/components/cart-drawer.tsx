"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";

import { SquareBadge } from "@/components/square-badge";
import { formatPrice, products } from "@/data/site";
import { useCart } from "@/components/cart-provider";
import { trackViewCart } from "@/lib/analytics";
import {
  itemsUntilFreeShipping,
  qualifiesForFreeShipping,
} from "@/lib/shipping";

const productImageMap = new Map(products.map((p) => [p.id, p.image]));

export function CartDrawer() {
  const { items, subtotal, totalItems, isOpen, closeCart, removeItem, updateQuantity } = useCart();

  const isFreeShipping = qualifiesForFreeShipping(totalItems);
  const itemsToUnlock = itemsUntilFreeShipping(totalItems);

  // Fire view_cart once per drawer open (not on every items/subtotal change).
  const lastOpenRef = useRef(false);
  useEffect(() => {
    if (isOpen && !lastOpenRef.current && items.length > 0) {
      trackViewCart(items, subtotal);
    }
    lastOpenRef.current = isOpen;
    // items/subtotal intentionally excluded from deps — we only want to fire
    // on the open transition, not on every mutation while open.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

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
                aria-label="Close cart"
                className="rounded-[10px] border border-black/10 p-3 text-black/70 transition hover:bg-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="mt-8 flex flex-1 flex-col items-center justify-center rounded-[2rem] border border-dashed border-black/12 bg-white/70 px-8 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-[10px] bg-[var(--brand-primary)] text-white">
                  <ShoppingBag className="h-7 w-7" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-black">Your cart is empty</h3>
                <p className="mt-3 max-w-sm text-sm leading-6 text-black/60">
                  Add a research peptide to get started — buy 3 or more vials for free shipping Australia-wide.
                </p>
                <Link
                  href="/products"
                  onClick={closeCart}
                  className="mt-6 rounded-[10px] bg-[var(--brand-primary)] px-5 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5"
                >
                  Browse products
                </Link>
              </div>
            ) : (
              <>
                {isFreeShipping ? (
                  <div className="mt-6 rounded-[1.3rem] border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">
                    Free standard post unlocked. Express also available at checkout.
                  </div>
                ) : (
                  <div className="mt-6 rounded-[1.3rem] border border-[rgba(201,163,77,0.38)] bg-[rgba(201,163,77,0.12)] px-4 py-3 text-sm font-medium text-[var(--brand-primary)]">
                    Add {itemsToUnlock} more {itemsToUnlock === 1 ? "vial" : "vials"} to unlock <span className="font-semibold">FREE standard post</span>. Express also available.
                  </div>
                )}

                <div className="mt-6 flex-1 space-y-4 overflow-y-auto pr-2">
                  {items.map((item) => {
                    const imageSrc = productImageMap.get(item.id);

                    return (
                      <div
                        key={item.id}
                        className="rounded-[1.75rem] border border-black/8 bg-white/80 p-5 shadow-[0_24px_60px_rgba(15,23,42,0.08)]"
                      >
                        <div className="flex items-start gap-4">
                          {imageSrc ? (
                            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-[1.1rem] bg-[#f7f5f2]">
                              <Image
                                src={imageSrc}
                                alt={item.name}
                                fill
                                sizes="80px"
                                className="object-contain object-center p-2"
                              />
                            </div>
                          ) : null}

                          <div className="flex-1">
                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                <p className="text-base font-semibold text-black">{item.name}</p>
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

                            <div className="mt-4 flex items-center justify-between gap-3">
                              <div className="inline-flex items-center rounded-[10px] border border-black/10 bg-[var(--highlight)] px-2 py-1">
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                  aria-label={`Decrease ${item.name} quantity`}
                                  className="rounded-[10px] p-1.5 text-black/65 transition hover:bg-white"
                                >
                                  <Minus className="h-4 w-4" aria-hidden="true" />
                                </button>
                                <span className="min-w-8 text-center text-sm font-medium text-black" aria-label={`Quantity: ${item.quantity}`}>
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                  aria-label={`Increase ${item.name} quantity`}
                                  className="rounded-[10px] p-1.5 text-black/65 transition hover:bg-white"
                                >
                                  <Plus className="h-4 w-4" aria-hidden="true" />
                                </button>
                              </div>
                              <p className="text-base font-semibold text-black">
                                {formatPrice(item.price * item.quantity)}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 rounded-[2rem] border border-black/8 bg-white/85 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.08)]">
                  <div className="flex items-center justify-between text-sm text-black/55">
                    <span>Subtotal (ex GST)</span>
                    <span className="text-xl font-semibold text-black">{formatPrice(subtotal)}</span>
                  </div>
                  <p className="mt-2 text-xs leading-5 text-black/50">
                    Prices shown ex GST. 10% GST and final shipping applied at checkout.
                  </p>
                  <div className="mt-5 flex flex-col gap-3">
                    <Link
                      href="/checkout"
                      onClick={closeCart}
                      className="rounded-[10px] bg-[var(--brand-primary)] px-5 py-3 text-center text-sm font-medium text-white transition hover:-translate-y-0.5"
                    >
                      Go to checkout
                    </Link>
                    <SquareBadge size="sm" />
                    <button
                      type="button"
                      onClick={closeCart}
                      className="rounded-[10px] border border-black/10 px-5 py-3 text-sm font-medium text-black transition hover:bg-[var(--highlight)]"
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