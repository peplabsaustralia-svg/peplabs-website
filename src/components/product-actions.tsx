"use client";

import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";

import type { Product } from "@/data/site";
import { useCart } from "@/components/cart-provider";

export function ProductActions({ product }: { product: Product }) {
  const { addItem, openCart } = useCart();

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <button
        type="button"
        onClick={() => {
          addItem(product);
          openCart();
        }}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-[10px] bg-[var(--brand-primary)] px-5 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(10,39,66,0.24)] transition hover:-translate-y-0.5 hover:brightness-105"
      >
        <Plus className="h-4 w-4" />
        Add to cart
      </button>
      <Link
        href="/checkout"
        className="inline-flex h-12 items-center justify-center gap-2 rounded-[10px] border border-black/15 bg-white/75 px-5 text-sm font-semibold text-black transition hover:-translate-y-0.5 hover:bg-white"
      >
        Checkout now
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
