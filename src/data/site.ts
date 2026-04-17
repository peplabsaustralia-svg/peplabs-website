export type NavLink = {
  href: string;
  label: string;
};

export type Product = {
  id: string;
  name: string;
  price: number;
  fit: string;
  description: string;
  features: string[];
  dimensions: string;
  shipping: string;
  image: string;
  assetPrompt: string;
  tone: string;
  category: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type ShippingMethod = {
  id: "normal" | "express";
  label: string;
  description: string;
  rateAud: number;
  estimate: string;
  minDays: number;
  maxDays: number;
  freeThreshold: number | null;
  /** ISO date string — method is locked until this date. */
  unlocksAt: string | null;
};

export type CollectorHighlight = {
  title: string;
  body: string;
};

export const navigation: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export const siteConfig = {
  name: "PepLabs",
  tagline: "RESEARCH-GRADE PEPTIDES",
  summary:
    "PepLabs Australia supplies third-party verified research peptides with ≥99% HPLC purity, lyophilised vials, certificates of analysis, and cold-chain dispatch. For laboratory and research use only.",
  announcement: "🧪 Buy 3 or more vials — FREE shipping Australia-wide",
  shippingRegion: "Australia",
  currency: "AUD",
  supportEmail: "peplabsaustralia@gmail.com",
  supportChannel: "Email support",
  responseTime: "Replies within 1 business day",
  shippingRateAud: 9.99,
  shippingLabel: "Standard Shipping",
  shippingEstimate: "3–7 business days",
  freeShippingThreshold: 3,
  legalEntity: "PepLabs Pty Ltd",
  abn: "18 697 032 803",
  gstRate: 0.1,
  websiteUrl: "https://www.peplabsaus.com.au",
};

export const shippingMethods: ShippingMethod[] = [
  {
    id: "normal",
    label: "Standard Post",
    description: "Australia Post regular delivery with cold-chain packaging",
    rateAud: 9.99,
    estimate: "3–7 business days",
    minDays: 3,
    maxDays: 7,
    freeThreshold: 3,
    unlocksAt: null,
  },
  {
    id: "express",
    label: "Express Post",
    description: "Australia Post express delivery with cold-chain packaging",
    rateAud: 14.99,
    estimate: "1–3 business days",
    minDays: 1,
    maxDays: 3,
    freeThreshold: null,
    unlocksAt: null,
  },
];

export const collectorPromises = [
  {
    title: "Third-party verified purity",
    body: "Every batch is independently HPLC tested and released with a certificate of analysis that researchers can cross-check.",
  },
  {
    title: "Lyophilised for stability",
    body: "Freeze-dried under controlled conditions to maximise shelf stability and preserve peptide structure until reconstitution.",
  },
  {
    title: "Cold-chain Australian dispatch",
    body: "Insulated packaging with phase-change cooling keeps every vial within its target handling range in transit.",
  },
  {
    title: "Batch-traceable vials",
    body: "Printed batch numbers on each vial and CoA references on every order give researchers a clean audit trail.",
  },
];

export const products: Product[] = [
  {
    id: "retatrutide-15mg",
    name: "Retatrutide 15mg",
    price: 199.99,
    fit: "15mg lyophilised vial",
    description:
      "Retatrutide (LY3437943) is a 39-residue fatty-acid-conjugated GLP-1 / GIP / glucagon triple-receptor agonist (~4,731 Da) referenced in published research on metabolic regulation, weight, and hepatic steatosis. Supplied as a 15mg lyophilised research vial — the larger-fill option in the Retatrutide lineup for studies preferring fewer reconstitutions.",
    features: [
      "GLP-1 / GIP / glucagon tri-agonist",
      "~4,731 Da · reported ~6-day in-vivo half-life",
      "≥99% HPLC verified purity with CoA",
      "15mg lyophilised · cold-chain dispatched from Australia",
    ],
    dimensions: "15mg lyophilised peptide in a sealed vial. Store desiccated at -20°C prior to reconstitution with bacteriostatic water.",
    shipping: "Australia-wide cold-chain shipping",
    image: "/peplabs-retatrutide-15mg.png",
    assetPrompt:
      "Premium studio render of a PepLabs Retatrutide 15mg vial, black and gold label, lab lighting.",
    tone: "rgba(212, 175, 55, 0.42)",
    category: "Metabolic research",
  },
  {
    id: "retatrutide-10mg",
    name: "Retatrutide 10mg",
    price: 139.99,
    fit: "10mg lyophilised vial",
    description:
      "The same GLP-1 / GIP / glucagon tri-agonist Retatrutide peptide at a 10mg fill — referenced in published research on energy balance, adiposity, and hepatic steatosis models. Compact vial size for shorter research runs.",
    features: [
      "GLP-1 / GIP / glucagon tri-agonist",
      "~4,731 Da · reported ~6-day in-vivo half-life",
      "≥99% HPLC verified purity with CoA",
      "10mg lyophilised · cold-chain dispatched from Australia",
    ],
    dimensions: "10mg lyophilised peptide in a sealed vial. Store desiccated at -20°C prior to reconstitution with bacteriostatic water.",
    shipping: "Australia-wide cold-chain shipping",
    image: "/peplabs-retatrutide-10mg.png",
    assetPrompt:
      "Premium studio render of a PepLabs Retatrutide 10mg vial, black and gold label, lab lighting.",
    tone: "rgba(212, 175, 55, 0.36)",
    category: "Metabolic research",
  },
  {
    id: "tesamorelin-10mg",
    name: "Tesamorelin 10mg",
    price: 119.99,
    fit: "10mg lyophilised vial",
    description:
      "Tesamorelin is a 44-residue GHRH analog (hGRF 1–44) with a trans-3-hexenoyl modification (~5,196 Da) referenced in published research on the growth-hormone / IGF-1 axis, visceral adipose tissue, and lipid metabolism. Supplied as a 10mg lyophilised research vial.",
    features: [
      "GHRH analog · 44 aa · ~5,196 Da",
      "Reported plasma half-life ~26–38 min",
      "≥99% HPLC verified purity with CoA",
      "10mg lyophilised · cold-chain dispatched from Australia",
    ],
    dimensions: "10mg lyophilised peptide in a sealed vial. Store desiccated at -20°C prior to reconstitution with sterile or bacteriostatic water.",
    shipping: "Australia-wide cold-chain shipping",
    image: "/peplabs-tesamorelin-10mg.png",
    assetPrompt:
      "Premium studio render of a PepLabs Tesamorelin 10mg vial, black and gold label, lab lighting.",
    tone: "rgba(201, 163, 77, 0.38)",
    category: "GH axis research",
  },
  {
    id: "nad-plus-1000mg",
    name: "NAD+ 1000mg",
    price: 149.99,
    fit: "1000mg lyophilised vial",
    description:
      "Nicotinamide adenine dinucleotide (NAD+) is the pyridine dinucleotide cofactor (~663 Da) that serves as a substrate for sirtuins, PARPs, and CD38, and is cited throughout mitochondrial, sirtuin-signalling, and aging research. Supplied as a high-fill 1000mg lyophilised research vial for extended study runs.",
    features: [
      "Pyridine dinucleotide cofactor · ~663 Da",
      "Cited in mitochondrial, sirtuin, and aging research",
      "≥99% HPLC verified purity with CoA",
      "1000mg lyophilised · cold-chain dispatched from Australia",
    ],
    dimensions: "1000mg lyophilised NAD+ in a sealed vial. Store desiccated at -20°C. Reconstitute with neutral-pH sterile water; pH-sensitive.",
    shipping: "Australia-wide cold-chain shipping",
    image: "/peplabs-nad-plus-1000mg.png",
    assetPrompt:
      "Premium studio render of a PepLabs NAD+ 1000mg vial, black and gold label, lab lighting.",
    tone: "rgba(167, 121, 32, 0.42)",
    category: "Cellular metabolism",
  },
  {
    id: "tb-500-10mg",
    name: "TB-500 10mg",
    price: 119.99,
    fit: "10mg lyophilised vial",
    description:
      "TB-500 is the 17-residue acetylated actin-binding fragment of thymosin β-4 (~1,889 Da). Widely referenced in published in-vitro and animal-model research on wound healing, tendon and ligament repair, and cardiac remodelling. Supplied as a 10mg lyophilised research vial.",
    features: [
      "Tβ4 17-mer actin-binding fragment · ~1,889 Da",
      "Reported ~2–3 hr in-vivo half-life",
      "≥99% HPLC verified purity with CoA",
      "10mg lyophilised · cold-chain dispatched from Australia",
    ],
    dimensions: "10mg lyophilised peptide in a sealed vial. Store desiccated at -20°C prior to reconstitution with bacteriostatic water.",
    shipping: "Australia-wide cold-chain shipping",
    image: "/peplabs-tb-500-10mg.png",
    assetPrompt:
      "Premium studio render of a PepLabs TB-500 10mg vial, black and gold label, lab lighting.",
    tone: "rgba(212, 175, 55, 0.36)",
    category: "Tissue research",
  },
  {
    id: "bpc-157-10mg",
    name: "BPC-157 10mg",
    price: 119.99,
    fit: "10mg lyophilised vial",
    description:
      "BPC-157 (\"body protection compound\") is a 15-residue stable gastric pentadecapeptide (~1,419 Da) heavily cited in rodent research on gastrointestinal mucosal healing, tendon and ligament repair, and angiogenesis. Notable in the literature for unusual acid stability. Supplied as a 10mg lyophilised research vial.",
    features: [
      "Stable gastric pentadecapeptide · 15 aa · ~1,419 Da",
      "Reported ~4 hr rodent in-vivo half-life",
      "≥99% HPLC verified purity with CoA",
      "10mg lyophilised · cold-chain dispatched from Australia",
    ],
    dimensions: "10mg lyophilised peptide in a sealed vial. Store desiccated at -20°C prior to reconstitution with bacteriostatic water.",
    shipping: "Australia-wide cold-chain shipping",
    image: "/peplabs-bpc-157-10mg.png",
    assetPrompt:
      "Premium studio render of a PepLabs BPC-157 10mg vial, black and gold label, lab lighting.",
    tone: "rgba(167, 121, 32, 0.38)",
    category: "Tissue research",
  },
  {
    id: "ghk-cu-100mg",
    name: "GHK-Cu 100mg",
    price: 129.99,
    fit: "100mg lyophilised vial",
    description:
      "GHK-Cu is the copper-bound tripeptide Gly-His-Lys complexed with Cu²⁺ (~403 Da as the copper complex, ~340 Da as the peptide). Extensively referenced in research on skin remodelling, fibroblast gene expression, hair-follicle models, and anti-fibrotic pathways. Supplied as a generous 100mg lyophilised research vial — double the fill of most AU competitors' 50mg SKUs.",
    features: [
      "Copper tripeptide-1 (Gly-His-Lys · Cu²⁺)",
      "Stable peptide-copper complex",
      "≥99% HPLC verified purity with CoA",
      "100mg lyophilised · store dark, cold-chain dispatched from Australia",
    ],
    dimensions: "100mg lyophilised peptide-copper complex in a sealed vial. Store desiccated at -20°C, protected from light. Reconstitute with sterile water; avoid strong chelators.",
    shipping: "Australia-wide cold-chain shipping",
    image: "/peplabs-ghk-cu-100mg.png",
    assetPrompt:
      "Premium studio render of a PepLabs GHK-Cu 100mg vial, black and gold label, lab lighting.",
    tone: "rgba(201, 163, 77, 0.46)",
    category: "Skin / collagen research",
  },
  {
    id: "cjc-1295-ipamorelin-10mg",
    name: "CJC-1295 / Ipamorelin 10mg",
    price: 129.99,
    fit: "10mg lyophilised blend vial",
    description:
      "A co-lyophilised dual-pathway GH secretagogue blend: CJC-1295 no-DAC (30-residue GHRH analog, ~3,368 Da) alongside Ipamorelin (5-residue selective ghrelin/GHS-R agonist, ~711 Da). Referenced in published GH and IGF-1 pulsatility research. Ipamorelin is noted for minimal cortisol / prolactin response compared with earlier GHRPs.",
    features: [
      "Dual-pathway: GHRH analog + selective GHS-R agonist",
      "CJC-1295 ~3,368 Da · Ipamorelin ~711 Da",
      "≥99% HPLC verified purity with CoA",
      "10mg combined lyophilised · cold-chain dispatched from Australia",
    ],
    dimensions: "10mg combined lyophilised peptide blend in a sealed vial. Store desiccated at -20°C prior to reconstitution with bacteriostatic water.",
    shipping: "Australia-wide cold-chain shipping",
    image: "/peplabs-cjc-1295-ipamorelin-10mg.png",
    assetPrompt:
      "Premium studio render of a PepLabs CJC-1295 / Ipamorelin 10mg vial, black and gold label, lab lighting.",
    tone: "rgba(212, 175, 55, 0.38)",
    category: "GH axis research",
  },
  {
    id: "mots-c-10mg",
    name: "MOTS-c 10mg",
    price: 139.99,
    fit: "10mg lyophilised vial",
    description:
      "MOTS-c is a 16-residue mitochondrial-derived peptide (~2,174 Da) encoded within the 12S rRNA ORF. Widely studied as an AMPK-activating exercise-mimetic and as a modulator of insulin sensitivity and mitochondrial homeostasis in aging research. Supplied as a 10mg lyophilised research vial.",
    features: [
      "Mitochondrial-derived peptide · 16 aa · ~2,174 Da",
      "Referenced AMPK activator in metabolic research",
      "≥99% HPLC verified purity with CoA",
      "10mg lyophilised · cold-chain dispatched from Australia",
    ],
    dimensions: "10mg lyophilised peptide in a sealed vial. Store desiccated at -20°C prior to reconstitution with sterile or bacteriostatic water.",
    shipping: "Australia-wide cold-chain shipping",
    image: "/peplabs-mots-c-10mg.png",
    assetPrompt:
      "Premium studio render of a PepLabs MOTS-c 10mg vial, black and gold label, lab lighting.",
    tone: "rgba(167, 121, 32, 0.40)",
    category: "Cellular metabolism",
  },
  {
    id: "klow-80mg",
    name: "Klow 80mg",
    price: 199.99,
    fit: "80mg lyophilised blend vial",
    description:
      "The Klow blend co-lyophilises four research peptides referenced for repair and anti-inflammatory pathways in published in-vitro and animal studies: KPV (α-MSH C-terminal tripeptide), BPC-157 (pentadecapeptide), TB-500 (Tβ4 17-mer fragment), and GHK-Cu (copper tripeptide). Supplied at a total 80mg fill — materially below the à-la-carte component cost.",
    features: [
      "4-peptide research blend: KPV + BPC-157 + TB-500 + GHK-Cu",
      "Anti-inflammatory + regenerative + copper-cofactor pathways",
      "≥99% HPLC verified purity of each component with CoA",
      "80mg combined lyophilised · cold-chain dispatched from Australia",
    ],
    dimensions: "80mg combined lyophilised peptide blend in a sealed vial. Store desiccated at -20°C, protected from light.",
    shipping: "Australia-wide cold-chain shipping",
    image: "/peplabs-klow-80mg.png",
    assetPrompt:
      "Premium studio render of a PepLabs Klow 80mg vial, black and gold label, lab lighting.",
    tone: "rgba(201, 163, 77, 0.42)",
    category: "Tissue research",
  },
  {
    id: "kpv-10mg",
    name: "KPV 10mg",
    price: 89.99,
    fit: "10mg lyophilised vial",
    description:
      "KPV is the Lys-Pro-Val C-terminal tripeptide fragment of α-MSH (~342 Da), referenced in published research on intestinal inflammation (colitis / IBD models), mast-cell activation, and mucosal healing. Acts through intracellular anti-inflammatory pathways independent of melanocortin receptors. Supplied as a 10mg lyophilised research vial.",
    features: [
      "α-MSH C-terminal tripeptide · 3 aa · ~342 Da",
      "Cited in IBD / colitis and mast-cell research models",
      "≥99% HPLC verified purity with CoA",
      "10mg lyophilised · cold-chain dispatched from Australia",
    ],
    dimensions: "10mg lyophilised peptide in a sealed vial. Store desiccated at -20°C prior to reconstitution with sterile water or saline.",
    shipping: "Australia-wide cold-chain shipping",
    image: "/peplabs-kpv-10mg.png",
    assetPrompt:
      "Premium studio render of a PepLabs KPV 10mg vial, black and gold label, lab lighting.",
    tone: "rgba(212, 175, 55, 0.34)",
    category: "Tissue research",
  },
  {
    id: "injection-kit",
    name: "Injection Kit",
    price: 2.00,
    fit: "Syringe + alcohol wipes",
    description:
      "Companion research-supply pack: one sterile syringe and alcohol prep wipes. Sold as a consumable add-on for handling and reconstitution research workflows alongside lyophilised vials. For laboratory and research use only.",
    features: [
      "1× sterile syringe",
      "Alcohol prep wipes",
      "Sealed and single-use",
      "Dispatched with every peptide order",
    ],
    dimensions: "Sealed research-supply pack containing one syringe and alcohol wipes.",
    shipping: "Australia-wide shipping",
    image: "/peplabs-injection-kit.png",
    assetPrompt:
      "Premium studio render of a sealed PepLabs injection kit pack — syringe and alcohol wipes, black and gold branding, lab lighting.",
    tone: "rgba(167, 121, 32, 0.30)",
    category: "Supplies",
  },
];

export const collectorHighlights: CollectorHighlight[] = [
  {
    title: "Purity without shortcuts",
    body:
      "PepLabs only lists material that meets ≥99% HPLC purity thresholds so researchers spend time on data, not on sourcing doubts.",
  },
  {
    title: "Built for research workflows",
    body:
      "Batch numbers, CoA references, and labelled vials keep bench workflows clean and make reconciliation straightforward at audit time.",
  },
  {
    title: "Straightforward Australian support",
    body:
      "Dosage is not prescribed; questions about purity, storage, and reconstitution can be handled through the contact page without guesswork.",
  },
];

export const faqs: FaqItem[] = [
  {
    question: "What is PepLabs and who is it for?",
    answer:
      "PepLabs is an Australian supplier of research-grade peptides for laboratory and research use only. Our products are not for human consumption, diagnosis, or treatment of any condition.",
  },
  {
    question: "Which peptides are currently stocked?",
    answer:
      "The current lineup includes Retatrutide 15mg and 10mg, Tesamorelin 10mg, NAD+ 1000mg, TB-500 10mg, BPC-157 10mg, GHK-Cu 100mg, CJC-1295 / Ipamorelin 10mg, MOTS-c 10mg, Klow 80mg, and KPV 10mg vials. Additional research peptides are added as demand builds.",
  },
  {
    question: "How is purity verified?",
    answer:
      "Every batch is independently tested via HPLC and, where relevant, mass spectrometry. A certificate of analysis is provided with each order and the batch number is printed on the vial label.",
  },
  {
    question: "How should vials be stored?",
    answer:
      "Lyophilised vials are most stable when kept refrigerated (2–8°C) or frozen for longer-term storage. Once reconstituted, follow standard short-term refrigerated handling appropriate for peptides.",
  },
  {
    question: "Do you include bacteriostatic water or reconstitution supplies?",
    answer:
      "Vials ship as lyophilised peptide only. Reconstitution solvents and consumables are sourced separately by the researcher.",
  },
  {
    question: "Is checkout secure?",
    answer:
      "Yes. Checkout is powered by Square, which provides PCI-DSS compliant card processing. PepLabs never stores full card numbers on our servers.",
  },
  {
    question: "Do you ship outside Australia?",
    answer:
      "Shipping is Australia-only. International shipping is not offered due to customs and compliance considerations.",
  },
  {
    question: "Can PepLabs provide medical or dosing advice?",
    answer:
      "No. PepLabs products are labelled and sold strictly for laboratory and research use only. We do not provide medical, veterinary, or dosing advice of any kind.",
  },
  {
    question: "How fast will support reply?",
    answer:
      "Support currently targets replies within 1 business day via peplabsaustralia@gmail.com.",
  },
  {
    question: "Do you offer wholesale or bulk research orders?",
    answer:
      "Yes, bulk and institutional research orders can be discussed through the contact page. Include expected volumes and delivery region.",
  },
  {
    question: "What if I am unsure which product is right for my study?",
    answer:
      "Review the product descriptions and certificates of analysis, then contact support with your research context. We can point you to the correct vial size and batch information.",
  },
];

export const aboutPrinciples = [
  {
    title: "Transparent by default",
    body: "Every vial leaves with a batch number and a certificate of analysis. Researchers should never have to guess what is in the tube.",
  },
  {
    title: "Stable through the supply chain",
    body: "Lyophilisation, sealed vials, and cold-chain dispatch keep material within its expected handling envelope from warehouse to bench.",
  },
  {
    title: "Research-first, strictly",
    body: "PepLabs products are labelled and sold for laboratory and research use only — never marketed for human or veterinary use.",
  },
];

export const launchStats = [
  { label: "Independently tested", value: "≥99% HPLC purity" },
  { label: "Sealed and labelled", value: "Lyophilised vials" },
  { label: "Insulated dispatch", value: "Cold-chain packaging" },
  { label: "Every order, every batch", value: "CoA included" },
];

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
  }).format(price);
}
