# CardSurvive Storefront

Premium Next.js storefront for CardSurvive, built around a minimal acrylic-inspired visual language with animated sections, AUD pricing, a local cart, and a Stripe-ready checkout handoff.

## What is included

- Home, Products, About, FAQ, Contact, and Checkout pages
- Responsive premium UI with motion-driven reveals
- Local cart state with a slide-in cart drawer
- Stripe checkout route ready for real keys
- Placeholder prompts for unfinished copy, product renders, reviews, and support details

## Stack

- Next.js 16 App Router
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Stripe

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Create a local environment file from `.env.example` and add your values:

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
STRIPE_SECRET_KEY=your_stripe_secret_key
```

3. Start the dev server:

```bash
npm run dev
```

4. Create a production build:

```bash
npm run build
```

## Content editing

- Main site copy, product data, FAQ content, and placeholder prompts live in `src/data/site.ts`.
- Brand layout, motion, cart UI, and shared page components live in `src/components`.
- The Stripe handoff route lives in `src/app/api/checkout/route.ts`.

## Placeholder note

The site intentionally uses placeholder prompts instead of fabricated testimonials, support details, or final imagery. Replace those prompts with production content before launch.

## Stripe setup

The checkout button will work once `STRIPE_SECRET_KEY` and `NEXT_PUBLIC_SITE_URL` are configured. Without those variables, the checkout page fails gracefully with a setup message instead of a broken redirect.