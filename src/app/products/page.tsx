import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles, SwatchBook } from "lucide-react";

import { ProductCard } from "@/components/product-card";
import { ProductListTracker } from "@/components/product-list-tracker";
import { Reveal } from "@/components/reveal";
import { products } from "@/data/site";

export const metadata: Metadata = {
  title: "Shop Research Peptides — BPC-157, TB-500, GHK-Cu",
  description:
    "Browse PepLabs research peptides in AUD with ≥99% HPLC verified purity, batch-traceable certificates of analysis, and cold-chain Australian dispatch.",
  keywords: [
    "shop research peptides",
    "BPC-157 Australia",
    "TB-500 Australia",
    "GHK-Cu Australia",
    "peptide supplier Australia",
  ],
  openGraph: {
    title: "Shop Research Peptides — BPC-157, TB-500, GHK-Cu",
    description:
      "Compare PepLabs research peptide vials and choose the right product for your laboratory workflow.",
  },
};

const valuePoints = [
  {
    title: "Verified purity",
    body: "Every batch is tested by HPLC and released with a certificate of analysis so results start with confidence.",
    icon: ShieldCheck,
  },
  {
    title: "Stable lyophilised vials",
    body: "Sealed and freeze-dried to support long storage windows and predictable reconstitution at the bench.",
    icon: Sparkles,
  },
  {
    title: "Cold-chain dispatch",
    body: "Insulated packaging and phase-change cooling keep material within its handling envelope in transit.",
    icon: SwatchBook,
  },
];

const metabolicTable = {
  title: "Metabolic, GH axis & cellular metabolism",
  columns: [
    { key: "retatrutide-15mg", label: "Retatrutide" },
    { key: "tesamorelin-10mg", label: "Tesamorelin" },
    { key: "cjc-1295-ipamorelin-10mg", label: "CJC-1295 / Ipa" },
    { key: "nad-plus-1000mg", label: "NAD+" },
    { key: "mots-c-10mg", label: "MOTS-c" },
  ],
  rows: [
    {
      label: "Class",
      values: [
        "GLP-1 / GIP / glucagon tri-agonist",
        "GHRH analog (hGRF 1–44)",
        "GHRH analog + ghrelin/GHS-R agonist",
        "Pyridine dinucleotide cofactor",
        "Mitochondrial-derived peptide",
      ],
    },
    {
      label: "Composition",
      values: ["39 aa, fatty-acid conjugated", "44 aa", "30 aa + 5 aa (blend)", "Non-peptide cofactor", "16 aa"],
    },
    {
      label: "Molecular weight",
      values: ["~4,731 Da", "~5,196 Da", "~3,368 + 711 Da", "~663 Da", "~2,174 Da"],
    },
    {
      label: "Reported half-life",
      values: ["~6 days (in-vivo)", "~26–38 min", "~30 min + ~2 hr", "Minutes (plasma)", "~30–60 min"],
    },
    {
      label: "Primary research areas",
      values: [
        "Metabolic, weight, NAFLD models",
        "Visceral adipose, lipid metabolism",
        "Pulsatile GH / IGF-1 studies",
        "Mitochondrial, sirtuin, aging",
        "AMPK, insulin sensitivity, exercise",
      ],
    },
    {
      label: "Reconstitution",
      values: [
        "Bacteriostatic water",
        "Sterile / bac. water",
        "Bacteriostatic water",
        "Sterile water (neutral pH)",
        "Sterile / bac. water",
      ],
    },
    {
      label: "Storage (lyophilised)",
      values: ["-20°C, desiccated", "-20°C, desiccated", "-20°C, desiccated", "-20°C, desiccated", "-20°C, desiccated"],
    },
    {
      label: "Purity",
      values: ["≥99% HPLC", "≥99% HPLC", "≥99% HPLC", "≥99% HPLC", "≥99% HPLC"],
    },
    {
      label: "Fill size",
      values: ["15mg vial", "10mg vial", "10mg blend vial", "1000mg vial", "10mg vial"],
    },
    {
      label: "Price (AUD)",
      values: ["AUD $199.99", "AUD $119.99", "AUD $129.99", "AUD $149.99", "AUD $139.99"],
    },
  ],
};

const tissueTable = {
  title: "Tissue, repair & skin / collagen",
  columns: [
    { key: "bpc-157-10mg", label: "BPC-157" },
    { key: "tb-500-10mg", label: "TB-500" },
    { key: "ghk-cu-100mg", label: "GHK-Cu" },
    { key: "kpv-10mg", label: "KPV" },
    { key: "klow-80mg", label: "Klow blend" },
  ],
  rows: [
    {
      label: "Class",
      values: [
        "Stable gastric pentadecapeptide",
        "Tβ4 17-mer actin-binding fragment",
        "Copper-binding tripeptide + Cu²⁺",
        "α-MSH C-terminal tripeptide",
        "KPV + BPC-157 + TB-500 + GHK-Cu",
      ],
    },
    {
      label: "Composition",
      values: ["15 aa", "17 aa (acetylated)", "3 aa (Gly-His-Lys) + Cu²⁺", "3 aa (Lys-Pro-Val)", "Multi-peptide blend"],
    },
    {
      label: "Molecular weight",
      values: ["~1,419 Da", "~1,889 Da", "~340 Da / 403 Da (Cu)", "~342 Da", "— (blend)"],
    },
    {
      label: "Reported half-life",
      values: ["~4 hr (in-vivo rodent)", "~2–3 hr (in-vivo)", "Minutes (plasma)", "Minutes (plasma)", "— (mixed)"],
    },
    {
      label: "Primary research areas",
      values: [
        "GI healing, tendon, angiogenesis",
        "Wound repair, tendon, cardiac remodelling",
        "Skin, fibroblast, hair follicle, anti-fibrotic",
        "IBD / colitis, mucosal, anti-inflammatory",
        "Multi-pathway repair + anti-inflammatory",
      ],
    },
    {
      label: "Reconstitution",
      values: [
        "Bacteriostatic water",
        "Bacteriostatic water",
        "Sterile water, light-protected",
        "Sterile water or saline",
        "Bacteriostatic water",
      ],
    },
    {
      label: "Storage (lyophilised)",
      values: ["-20°C, desiccated", "-20°C, desiccated", "-20°C, desiccated, dark", "-20°C, desiccated", "-20°C, desiccated"],
    },
    {
      label: "Purity",
      values: ["≥99% HPLC", "≥99% HPLC", "≥99% HPLC", "≥99% HPLC", "≥99% HPLC"],
    },
    {
      label: "Fill size",
      values: ["10mg vial", "10mg vial", "100mg vial", "10mg vial", "80mg blend vial"],
    },
    {
      label: "Price (AUD)",
      values: ["AUD $119.99", "AUD $119.99", "AUD $129.99", "AUD $89.99", "AUD $199.99"],
    },
  ],
};

const compareTables = [metabolicTable, tissueTable];

export default function ProductsPage() {
  return (
    <>
      <ProductListTracker products={products} listName="Products page" />
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,var(--brand-primary),#1f1f1f)] py-18 md:py-24">
        <div className="absolute -top-20 right-[-8rem] h-72 w-72 rounded-full bg-[rgba(201,163,77,0.25)] blur-3xl" />
        <div className="absolute -bottom-24 left-[-7rem] h-72 w-72 rounded-full bg-[rgba(255,255,255,0.12)] blur-3xl" />
        <div className="page-shell relative z-10">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[rgba(201,163,77,0.92)]">
              Products
            </p>
            <h1 className="display-title mt-5 max-w-4xl text-4xl text-white md:text-6xl">
              Research peptides, ready for the bench. For laboratory and research use only.
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-8 text-white/85 md:text-lg">
              Eleven research vials, one standard: HPLC-verified purity, batch-traceable CoAs, and cold-chain dispatch from Australia.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="#products-grid"
                className="inline-flex items-center gap-2 rounded-[10px] bg-white px-6 py-3 text-sm font-semibold text-[var(--brand-primary)] transition hover:-translate-y-0.5"
              >
                Shop the lineup
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/checkout"
                className="inline-flex items-center gap-2 rounded-[10px] border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/18"
              >
                Go to checkout
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="page-shell py-14 md:py-18">
        <div className="grid gap-4 md:grid-cols-3">
          {valuePoints.map((point, index) => {
            const Icon = point.icon;

            return (
              <Reveal key={point.title} delay={index * 0.06}>
                <div className="glass-panel h-full p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[rgba(255,248,236,0.9)] text-[var(--gold-strong)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-4 text-xl font-semibold text-black">{point.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-black/62">{point.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section id="products-grid" className="page-shell pb-14 md:pb-20">
        <Reveal>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-kicker">Full lineup</p>
              <h2 className="display-title mt-3 text-3xl text-black md:text-4xl">
                Retatrutide, Tesamorelin, NAD+, TB-500, and GHK-Cu — all HPLC-verified.
              </h2>
            </div>
            <Link href="/checkout" className="text-sm font-medium text-black/62 transition hover:text-black">
              Review cart and checkout
            </Link>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-6 xl:grid-cols-3">
          {products.map((product, index) => (
            <Reveal key={product.id} delay={index * 0.08}>
              <div id={product.id} className="scroll-mt-28">
                <ProductCard product={product} />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="page-shell pb-20 md:pb-24">
        <Reveal>
          <div className="mb-8 max-w-3xl">
            <p className="section-kicker">Compare the lineup</p>
            <h2 className="display-title mt-3 text-3xl text-black md:text-4xl">
              Mechanism, molecular weight, and research focus — side by side.
            </h2>
            <p className="mt-4 text-sm leading-7 text-black/62 md:text-base">
              Reference figures below are commonly cited values from PubChem, peer-reviewed abstracts, and
              standard vendor specification sheets. Supplied for laboratory and research use only — not
              for human or veterinary use, and not evaluated by the TGA as therapeutic goods.
            </p>
          </div>
        </Reveal>

        <div className="space-y-10 md:space-y-14">
          {compareTables.map((table, tableIndex) => (
            <Reveal key={table.title} delay={tableIndex * 0.08}>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--gold-strong)]">
                {table.title}
              </p>

              {/* Desktop */}
              <div className="hidden overflow-x-auto rounded-[2rem] border border-black/10 bg-white/75 md:block">
                <div className="min-w-[980px]">
                  <div
                    className="grid border-b border-black/8 bg-[rgba(250,245,235,0.9)] text-sm font-semibold text-black"
                    style={{ gridTemplateColumns: `1.2fr repeat(${table.columns.length}, 1fr)` }}
                  >
                    <p className="px-4 py-4 md:px-6">Specification</p>
                    {table.columns.map((col) => (
                      <p key={col.key} className="px-4 py-4">
                        {col.label}
                      </p>
                    ))}
                  </div>
                  {table.rows.map((row) => (
                    <div
                      key={row.label}
                      className="grid border-b border-black/6 text-sm text-black/70 last:border-b-0"
                      style={{ gridTemplateColumns: `1.2fr repeat(${table.columns.length}, 1fr)` }}
                    >
                      <p className="px-4 py-4 font-medium text-black md:px-6">{row.label}</p>
                      {row.values.map((value, i) => (
                        <p key={`${row.label}-${i}`} className="px-4 py-4 leading-6">
                          {value}
                        </p>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              {/* Mobile */}
              <div className="space-y-4 md:hidden">
                {table.columns.map((col, colIndex) => (
                  <div key={col.key} className="rounded-[1.4rem] border border-black/10 bg-white/85 p-4">
                    <p className="text-base font-semibold text-black">{col.label}</p>
                    <dl className="mt-3 space-y-2 text-sm">
                      {table.rows.map((row) => (
                        <div key={`${col.key}-${row.label}`} className="flex gap-2">
                          <dt className="w-1/2 shrink-0 font-medium text-black/72">{row.label}</dt>
                          <dd className="w-1/2 text-black/65">{row.values[colIndex]}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-8 text-xs leading-6 text-black/50">
            Half-life, molecular weight, and class values reflect commonly cited figures in primary
            literature and vendor CoA documents and can vary by salt form, route, and species. All
            products are sold strictly for in-vitro laboratory research. No medical, veterinary,
            dosing, or therapeutic claims are made.
          </p>
        </Reveal>
      </section>

      <section className="relative overflow-hidden bg-[linear-gradient(130deg,#000000,#141414)] py-20">
        <div className="absolute -top-24 right-[-8rem] h-72 w-72 rounded-full bg-[rgba(212,175,55,0.22)] blur-3xl" />
        <div className="page-shell relative z-10">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[rgba(212,175,55,0.95)]">
              Bench-ready
            </p>
            <h2 className="display-title mt-4 max-w-3xl text-4xl text-white md:text-5xl">
              Stock the peptides your study actually needs.
            </h2>
            <p className="mt-5 max-w-3xl text-base leading-8 text-white/76">
              Choose your vial now and move to secure Square checkout in minutes.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#products-grid"
                className="inline-flex items-center justify-center rounded-[10px] bg-white px-6 py-3 text-sm font-semibold text-[var(--brand-primary)] transition hover:-translate-y-0.5"
              >
                Shop products
              </Link>
              <Link
                href="/checkout"
                className="inline-flex items-center justify-center rounded-[10px] border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                Go to checkout
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}