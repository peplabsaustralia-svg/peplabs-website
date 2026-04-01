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
  placeholderPrompt: string;
  tone: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export const navigation: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export const siteConfig = {
  name: "CardSurvive",
  tagline: "ULTIMATE PROTECTION FOR YOUR GRADED CARDS",
  summary:
    "Secure your prized possessions with CardSurvive. Fits PSA, Beckett, TAG and CGC slabs with a premium display-first shell.",
  announcement: "Australian launch pricing is live for the first CardSurvive drop.",
  shippingRegion: "Australia",
  currency: "AUD",
  supportEmail: "support@cardsurvive.com.au",
  supportPhone: "[PLACEHOLDER: add support phone]",
  responseTime: "Replies within 1 business day",
};

export const collectorPromises = [
  {
    title: "99.9% UV protection",
    body: "Advanced UV filtering technology blocks the rays that fade labels, autos, and card surfaces over time.",
  },
  {
    title: "Impact resistant shell",
    body: "A military-grade polycarbonate shell absorbs drops and knocks while keeping the slab presentation crystal clear.",
  },
  {
    title: "Display-first clarity",
    body: "Optically clear material and anti-glare tuning keep the slab readable from cabinet, desk, or shelf distance.",
  },
  {
    title: "Stackable geometry",
    body: "Interlocking edges let collectors store premium slabs cleanly without turning the shelf into a risk zone.",
  },
];

export const products: Product[] = [
  {
    id: "psa-slab-protector",
    name: "PSA Slab Protector",
    price: 34.99,
    fit: "Fits PSA slabs",
    description:
      "A clean, display-grade protector engineered for PSA collectors who want clarity, UV defence, and shelf-ready presence.",
    features: [
      "99.9% UV protection",
      "Impact resistant shell",
      "Anti-glare crystal clear front",
      "Scratch resistant everyday handling",
    ],
    dimensions: "[PLACEHOLDER: add external dimensions and weight]",
    shipping: "Ships across Australia in v1",
    image: "/cardsurvive-psa-product.png",
    placeholderPrompt:
      "Replace with a front-on studio render of the PSA protector in clear acrylic with soft shadow and high-end reflections.",
    tone: "rgba(91, 130, 184, 0.44)",
  },
  {
    id: "beckett-slab-protector",
    name: "Beckett Slab Protector",
    price: 34.99,
    fit: "Fits BGS slabs",
    description:
      "Built for the thicker Beckett profile with a secure snap-fit feel and the same gallery-clean presentation CardSurvive is aiming for.",
    features: [
      "Impact-absorbing shell structure",
      "Secure fit for Beckett slab edges",
      "Stackable edge geometry",
      "Premium clear display finish",
    ],
    dimensions: "[PLACEHOLDER: add external dimensions and weight]",
    shipping: "Ships across Australia in v1",
    image: "/cardsurvive-beckett-product.png",
    placeholderPrompt:
      "Replace with a three-quarter product render of the Beckett protector highlighting depth, edge thickness, and clear finish.",
    tone: "rgba(205, 170, 88, 0.36)",
  },
  {
    id: "tag-cgc-slab-protector",
    name: "TAG & CGC Slab Protector",
    price: 34.99,
    fit: "Fits TAG & CGC slabs",
    description:
      "A shared-format option for modern collectors who want premium protection without losing the elegance of the slab itself.",
    features: [
      "Optically clear display profile",
      "UV filtering for long-term colour protection",
      "Scratch-resistant finish",
      "Designed for display and storage setups",
    ],
    dimensions: "[PLACEHOLDER: add external dimensions and weight]",
    shipping: "Ships across Australia in v1",
    image: "/cardsurvive-tag-product.png",
    placeholderPrompt:
      "Replace with a lifestyle render of the TAG and CGC protector lineup arranged on a neutral premium shelf setup.",
    tone: "rgba(106, 138, 183, 0.36)",
  },
];

export const reviewPlaceholders = [
  {
    author: "Mark T",
    role: "Long-time Collector",
    quote:
      "I've tried just about every slab protector out there, and CardSurvive is the first one that actually feels premium. The fit is snug without stressing the slab, and the clarity is unreal. These are now standard for my higher-end cards.",
  },
  {
    author: "Jason R",
    role: "Hobby Seller",
    quote:
      "As someone who buys and sells graded cards regularly, presentation and protection matter. CardSurvive does both. Customers notice the difference immediately, and I feel confident shipping expensive slabs knowing they're properly protected.",
  },
  {
    author: "Daniel S",
    role: "TCG Collector",
    quote:
      "You can tell these were designed by people who actually understand graded cards. No rattling, no clouding, no cheap feel. I trust CardSurvive with my PSA and Beckett cards without hesitation.",
  },
];

export const faqs: FaqItem[] = [
  {
    question: "Which slabs does CardSurvive fit at launch?",
    answer:
      "The launch lineup includes dedicated protectors for PSA and BGS slabs, plus a shared format for TAG & CGC slabs.",
  },
  {
    question: "Will the protector scratch or cloud over time?",
    answer:
      "CardSurvive is designed for clear presentation and everyday handling. While no hard surface is completely scratch-proof, the finish is made to hold up well in normal collector use.",
  },
  {
    question: "Is the fit tight enough to avoid rattling?",
    answer:
      "Yes. The product profile is built for a secure, confidence-in-hand fit so slabs feel stable during display, storage, and handling.",
  },
  {
    question: "Can I keep my slab in a display case with the protector on?",
    answer:
      "In most setups, yes. CardSurvive is made with display-first clarity in mind. If your case has very tight tolerances, check internal clearance before bulk purchasing.",
  },
  {
    question: "Are these suitable for shipping cards I sell?",
    answer:
      "They are built to improve handling confidence and add an extra protective layer for graded slabs. For shipment, pair them with proper padding and sturdy outer packaging.",
  },
  {
    question: "What is the launch price?",
    answer:
      "Launch pricing is AUD 34.99 per protector across the current lineup.",
  },
  {
    question: "Is checkout secure?",
    answer:
      "Yes. Checkout is powered through Stripe, which provides secure card processing and trusted payment infrastructure.",
  },
  {
    question: "Do you ship outside Australia?",
    answer:
      "Current launch shipping is Australia-first. International shipping may be added in a later release.",
  },
  {
    question: "How fast will support reply?",
    answer:
      "Support currently targets replies within 1 business day via support@cardsurvive.com.au.",
  },
  {
    question: "Do you offer wholesale or larger quantity orders?",
    answer:
      "Yes, wholesale and larger collector orders can be discussed through the contact page.",
  },
  {
    question: "What if I am not sure which fit I need?",
    answer:
      "Use the Products page fit labels first. If you still need help, contact support and include your slab type so we can point you to the right option.",
  },
];

export const aboutPrinciples = [
  {
    title: "Designed to disappear",
    body: "The protector should frame the slab, not fight it. The visual language is clean, precise, and intentionally restrained.",
  },
  {
    title: "Built for long-term display",
    body: "Collectors need more than drop protection. UV defence, clarity retention, and stackable storage matter just as much.",
  },
  {
    title: "Premium by default",
    body: "CardSurvive sits at the point where protection, presentation, and collector confidence should feel like one product decision.",
  },
];

export const launchStats = [
  { label: "No clouding, no compromise", value: "Museum-grade clarity" },
  { label: "Locks in with confidence", value: "Precision snap fit" },
  { label: "Built for daily handling", value: "Impact + UV defence" },
  { label: "From shelf to shipment", value: "Collector-ready protection" },
];

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
  }).format(price);
}