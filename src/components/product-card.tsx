"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Plus } from "lucide-react";

import { formatPrice, type Product } from "@/data/site";
import { useCart } from "@/components/cart-provider";

export function ProductCard({
  product,
}: {
  product: Product;
}) {
  const { addItem, openCart } = useCart();

  return (
    <article className="glass-panel overflow-hidden">
      <div className="relative w-full bg-[#f7f5f2]" style={{ aspectRatio: "3/4" }}>
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 380px"
          className="object-contain object-center p-6"
        />
      </div>

      <div className="p-6 md:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-black/45">{product.fit}</p>
            <h3 className="mt-3 text-2xl font-semibold text-black">{product.name}</h3>
          </div>
          <div className="rounded-full border border-[rgba(201,163,77,0.38)] bg-[rgba(201,163,77,0.16)] px-4 py-2 text-sm font-semibold text-[var(--brand-primary)] shadow-[0_14px_36px_rgba(10,39,66,0.1)]">
            {formatPrice(product.price)}
          </div>
        </div>

        <p className="mt-5 text-base leading-7 text-black/65">{product.description}</p>

        <Link
          href={`/products/${product.id}`}
          className="mt-4 inline-block text-sm font-medium text-black/55 underline decoration-black/20 underline-offset-4 transition hover:text-black hover:decoration-black/40"
        >
          View full details
        </Link>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => {
              addItem(product);
              openCart();
            }}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--brand-primary)] px-5 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(10,39,66,0.24)] transition hover:-translate-y-0.5 hover:brightness-105"
          >
            <Plus className="h-4 w-4" />
            Add to cart
          </button>
          <Link
            href="/checkout"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-black/15 bg-white/75 px-5 text-sm font-semibold text-black transition hover:-translate-y-0.5 hover:bg-white"
          >
            Checkout now
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}