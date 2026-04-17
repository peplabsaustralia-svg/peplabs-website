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

  const detailHref = `/products/${product.id}`;

  return (
    <article className="glass-panel group flex h-full flex-col overflow-hidden">
      <Link href={detailHref} className="block focus:outline-none">
        <div className="relative w-full overflow-hidden bg-[#f7f5f2]" style={{ aspectRatio: "3/4" }}>
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 380px"
            className="object-contain object-center p-6 transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-6 md:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <Link href={detailHref} className="flex-1 focus:outline-none">
            <p className="text-sm uppercase tracking-[0.28em] text-black/45">{product.fit}</p>
            <h3 className="mt-3 line-clamp-2 min-h-[4rem] text-2xl font-semibold leading-tight text-black transition-colors group-hover:text-[var(--brand-primary)]">
              {product.name}
            </h3>
          </Link>
          <div className="rounded-[10px] border border-[rgba(201,163,77,0.38)] bg-[rgba(201,163,77,0.16)] px-4 py-2 text-sm font-semibold text-[var(--brand-primary)] shadow-[0_14px_36px_rgba(10,39,66,0.1)]">
            {formatPrice(product.price)}
          </div>
        </div>

        <Link href={detailHref} className="block focus:outline-none">
          <p className="mt-5 line-clamp-4 min-h-[7rem] text-base leading-7 text-black/65">{product.description}</p>
        </Link>

        <div className="mt-auto grid grid-cols-2 gap-3 pt-6">
          <button
            type="button"
            onClick={() => {
              addItem(product);
              openCart();
            }}
            className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] bg-[var(--brand-primary)] px-4 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(10,39,66,0.24)] transition hover:-translate-y-0.5 hover:brightness-105"
          >
            <Plus className="h-4 w-4 shrink-0" />
            Add to cart
          </button>
          <Link
            href={detailHref}
            className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] border border-black/15 bg-white/75 px-4 text-sm font-semibold text-black transition hover:-translate-y-0.5 hover:bg-white"
          >
            View details
            <ArrowRight className="h-4 w-4 shrink-0" />
          </Link>
        </div>
      </div>
    </article>
  );
}