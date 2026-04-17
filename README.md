# PepLabs Storefront

Premium Next.js storefront for PepLabs Australia — research-grade peptides with HPLC-verified purity, AUD pricing, a local cart, and Square hosted checkout.

## What is included

- Home, Products, About, FAQ, Contact, and Checkout pages
- Responsive premium UI with motion-driven reveals
- Local cart state with a slide-in cart drawer
- Square Payment Links checkout with webhook-driven email confirmation
- Resend-backed transactional email (orders, contact form, newsletter signups)

## Stack

- Next.js 16 App Router
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Square (Payment Links + Orders + Webhooks)
- Resend (transactional email)

## Run locally

1. Install dependencies (the Square SDK is new — run `npm install` after pulling the Square migration):

```bash
npm install
```

2. Copy `.env.example` to `.env.local` and fill in values.

3. Start the dev server:

```bash
npm run dev
```

If a previous PepLabs Next dev process is still hanging around:

```bash
npm run dev:stop
npm run dev:restart
```

4. Create a production build:

```bash
npm run build
```

## Content editing

- Site copy, product data, FAQ, and shipping methods: `src/data/site.ts`
- Shared components: `src/components`
- Checkout API: `src/app/api/checkout/route.ts`
- Square webhook: `src/app/api/webhooks/square/route.ts`

## Square setup

The checkout button works once these env vars are set:

- `SQUARE_ACCESS_TOKEN` — from your Square app's Credentials tab
- `SQUARE_LOCATION_ID` — the location receiving orders
- `SQUARE_ENVIRONMENT` — `sandbox` or `production`
- `SQUARE_WEBHOOK_SIGNATURE_KEY` — from the webhook subscription (Dashboard → Webhooks)
- `NEXT_PUBLIC_SITE_URL` — used for signature verification and redirect URLs

Without these the checkout page fails gracefully with a setup message.

### Webhook endpoint

Subscribe to `payment.updated` at:

```
POST https://your-domain.example/api/webhooks/square
```

The route verifies `x-square-hmacsha256-signature` against the raw body. Only `payment.updated` events with `status === "COMPLETED"` trigger the confirmation email.

## Email delivery setup

Orders, contact form, and newsletter all deliver through Resend:

- `RESEND_API_KEY`
- `ORDER_FROM_EMAIL` / `ORDER_NOTIFICATION_EMAIL`
- `CONTACT_FROM_EMAIL` / `CONTACT_TO_EMAIL`
- `NEWSLETTER_FROM_EMAIL` / `NEWSLETTER_TO_EMAIL`

Backend modules live in `src/lib/server/` so contact, newsletter, and order emails share the same validation and delivery pipeline.

## Go-live

See [`GO_LIVE.md`](GO_LIVE.md) for the production-readiness checklist.
