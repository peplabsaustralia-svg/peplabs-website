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
RESEND_API_KEY=your_resend_api_key
CONTACT_FROM_EMAIL=CardSurvive <contact@yourdomain.com>
CONTACT_TO_EMAIL=support@yourdomain.com
NEWSLETTER_FROM_EMAIL=CardSurvive <newsletter@yourdomain.com>
NEWSLETTER_TO_EMAIL=support@yourdomain.com
```

3. Start the dev server:

```bash
npm run dev
```

If a previous CardSurvive Next dev process is still hanging around, stop it and restart cleanly:

```bash
npm run dev:stop
npm run dev:restart
```

4. Create a production build:

```bash
npm run build
```

## Local dev recovery

This repo includes a small recovery script for the case where `npm run dev` fails because an earlier CardSurvive `next dev` process or lock file is still present.

- `npm run dev:stop` stops matching CardSurvive Next dev processes and clears the local `.next/dev/lock` file.
- `npm run dev:restart` runs the stop step, clears `.next`, and starts the dev server again.
- If port `3000` is already being used by another app, Next.js will automatically fall back to the next available port (for example `3001`).

## Content editing

- Main site copy, product data, FAQ content, and placeholder prompts live in `src/data/site.ts`.
- Brand layout, motion, cart UI, and shared page components live in `src/components`.
- The Stripe handoff route lives in `src/app/api/checkout/route.ts`.

## Placeholder note

The site intentionally uses placeholder prompts instead of fabricated testimonials, support details, or final imagery. Replace those prompts with production content before launch.

## Stripe setup

The checkout button will work once `STRIPE_SECRET_KEY` and `NEXT_PUBLIC_SITE_URL` are configured. Without those variables, the checkout page fails gracefully with a setup message instead of a broken redirect.

## Contact delivery setup

The contact form posts to `POST /api/contact` and sends email through Resend when these variables are set:

- `RESEND_API_KEY`
- `CONTACT_FROM_EMAIL`
- `CONTACT_TO_EMAIL`

## Newsletter delivery setup

The newsletter form posts to `POST /api/newsletter` and uses the same shared backend modules with these variables:

- `RESEND_API_KEY`
- `NEWSLETTER_FROM_EMAIL`
- `NEWSLETTER_TO_EMAIL`

The backend implementation is intentionally split into reusable modules under `src/lib/server/` so contact and newsletter submissions follow the same validation and delivery pattern.