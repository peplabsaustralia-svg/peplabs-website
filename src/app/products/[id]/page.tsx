import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Package, Ruler, Truck } from "lucide-react";

import { ProductActions } from "@/components/product-actions";
import { ProductViewTracker } from "@/components/product-view-tracker";
import { Reveal } from "@/components/reveal";
import { formatPrice, products, siteConfig } from "@/data/site";

type Props = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = products.find((p) => p.id === id);

  if (!product) {
    return {};
  }

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  return (
    <>
      <ProductViewTracker product={product} />
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,var(--brand-primary),#1f1f1f)]">
        <div className="absolute -top-20 right-[-8rem] h-72 w-72 rounded-full bg-[rgba(201,163,77,0.25)] blur-3xl" />
        <div className="absolute -bottom-24 left-[-7rem] h-72 w-72 rounded-full bg-[rgba(255,255,255,0.12)] blur-3xl" />

        <div className="page-shell relative z-10 py-16 md:py-20">
          <Reveal>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-sm font-medium text-white/85 transition hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to all products
            </Link>
          </Reveal>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-2">
            <Reveal>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[rgba(201,163,77,0.92)]">
                  Product
                </p>
                <h1 className="display-title mt-5 text-4xl text-white md:text-6xl">
                  {product.name}
                </h1>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <span className="rounded-[10px] border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white">
                    {product.fit}
                  </span>
                  <span className="rounded-[10px] border border-[rgba(201,163,77,0.38)] bg-[rgba(201,163,77,0.16)] px-4 py-2 text-sm font-semibold text-white">
                    {formatPrice(product.price)}
                  </span>
                </div>

                <p className="mt-6 max-w-xl text-base leading-8 text-white/85 md:text-lg">
                  {product.description}
                </p>

                <div className="mt-8">
                  <ProductActions product={product} />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-[2rem] bg-[#f7f5f2] lg:max-w-none" style={{ aspectRatio: "3/4" }}>
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain object-center p-8"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="page-shell py-14 md:py-20">
        <Reveal>
          <div className="glass-panel p-8 md:p-10">
            <p className="section-kicker">Details</p>
            <h2 className="display-title mt-4 text-3xl text-black md:text-4xl">
              What makes this vial stand out.
            </h2>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {product.features.map((feature) => (
                <div key={feature} className="flex items-start gap-3 rounded-[1.3rem] border border-black/8 bg-white/70 p-4">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-[var(--gold-strong)]" />
                  <span className="text-sm leading-7 text-black/72">{feature}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="flex items-start gap-3 rounded-[1.3rem] border border-black/8 bg-[rgba(255,251,244,0.85)] p-4">
                <Ruler className="mt-0.5 h-5 w-5 shrink-0 text-[var(--gold-strong)]" />
                <div>
                  <p className="text-sm font-semibold text-black">Vial details</p>
                  <p className="mt-1 text-sm leading-7 text-black/62">{product.dimensions}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-[1.3rem] border border-black/8 bg-[rgba(255,251,244,0.85)] p-4">
                <Truck className="mt-0.5 h-5 w-5 shrink-0 text-[var(--gold-strong)]" />
                <div>
                  <p className="text-sm font-semibold text-black">Shipping</p>
                  <p className="mt-1 text-sm leading-7 text-black/62">
                    {product.shipping} — {formatPrice(siteConfig.shippingRateAud)} flat rate
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-[1.3rem] border border-black/8 bg-[rgba(255,251,244,0.85)] p-4">
                <Package className="mt-0.5 h-5 w-5 shrink-0 text-[var(--gold-strong)]" />
                <div>
                  <p className="text-sm font-semibold text-black">Delivery</p>
                  <p className="mt-1 text-sm leading-7 text-black/62">{siteConfig.shippingEstimate}</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="relative overflow-hidden bg-[linear-gradient(130deg,var(--brand-primary),var(--brand-primary-strong))] py-20">
        <div className="page-shell">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[rgba(201,163,77,0.92)]">
              Bench-ready
            </p>
            <h2 className="display-title mt-4 max-w-3xl text-4xl text-white md:text-5xl">
              Browse the full PepLabs catalogue.
            </h2>
            <p className="mt-5 max-w-3xl text-base leading-8 text-white/76">
              Find the right vial for every research workflow — all HPLC-verified and CoA-backed.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/products"
                className="inline-flex items-center justify-center rounded-[10px] bg-white px-6 py-3 text-sm font-semibold text-[var(--brand-primary)] transition hover:-translate-y-0.5"
              >
                Browse other peptides
              </Link>
              <Link
                href="/checkout"
                className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                Go to checkout
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
