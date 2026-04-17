# Go-live checklist — PepLabs Australia

Everything you need to do before flipping this store to live payments. Complete top-to-bottom.

---

## 1. Install and build cleanly

```bash
npm install          # pulls the Square SDK
npm run build        # must succeed with zero TypeScript errors
```

If `npm install` fails on the `square` package, ensure your Node version is ≥ 18.

---

## 2. Square account

1. Create a Square account at [squareup.com](https://squareup.com) (AU Square supports AUD).
2. Go to **Developer Dashboard → Applications** and create an app (e.g. "PepLabs Storefront").
3. In your app's **Credentials** tab you will find:
   - **Production Access Token** → `SQUARE_ACCESS_TOKEN`
   - **Sandbox Access Token** (for staging) → `SQUARE_ACCESS_TOKEN` when `SQUARE_ENVIRONMENT=sandbox`
4. In **Locations** (Seller Dashboard → Account & Settings → Business → Locations), copy the **Location ID** for the AU location taking orders → `SQUARE_LOCATION_ID`.
5. Set `SQUARE_ENVIRONMENT=production` when going live.

### Webhook subscription

1. Developer Dashboard → your app → **Webhooks → Subscriptions → Add Subscription**.
2. Name: `PepLabs orders`.
3. URL: `https://www.peplabsaus.com.au/api/webhooks/square` (must be HTTPS).
4. API version: latest (e.g. `2025-01-22`).
5. Events: subscribe to **`payment.updated`** only.
6. Save, then copy the **Signature Key** → `SQUARE_WEBHOOK_SIGNATURE_KEY`.
7. Use the **Send test event** button — you should see a 200 response once deployed.

---

## 3. Domain and DNS

1. Buy / confirm `peplabsaus.com.au` is in your registrar.
2. Point it at your host (Vercel, Netlify, or wherever you deploy).
3. Set up HTTPS (automatic on Vercel; Let's Encrypt on others).
4. Add `www.peplabsaus.com.au` redirect to the apex (or vice versa — pick one canonical).
5. Confirm `NEXT_PUBLIC_SITE_URL=https://www.peplabsaus.com.au` in your production env.

---

## 4. Production environment variables

Set these in your host's environment config (Vercel → Project → Settings → Environment Variables):

```
NEXT_PUBLIC_SITE_URL=https://www.peplabsaus.com.au
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX          # optional, Google Analytics 4

# Square
SQUARE_ACCESS_TOKEN=EAAAEA...
SQUARE_LOCATION_ID=LXXXXXXXXXXXX
SQUARE_ENVIRONMENT=production
SQUARE_WEBHOOK_SIGNATURE_KEY=...

# Resend (transactional email)
RESEND_API_KEY=re_...
ORDER_FROM_EMAIL=PepLabs Orders <orders@peplabsaus.com.au>
ORDER_NOTIFICATION_EMAIL=peplabsaustralia@gmail.com
CONTACT_FROM_EMAIL=PepLabs <contact@peplabsaus.com.au>
CONTACT_TO_EMAIL=peplabsaustralia@gmail.com
NEWSLETTER_FROM_EMAIL=PepLabs <newsletter@peplabsaus.com.au>
NEWSLETTER_TO_EMAIL=peplabsaustralia@gmail.com
```

---

## 5. Email delivery (Resend)

1. Create a [Resend](https://resend.com) account.
2. **Add your domain** (`peplabsaus.com.au`) and add the SPF / DKIM DNS records Resend gives you. Wait for "Verified" status.
3. Create an API key (scope: sending) → `RESEND_API_KEY`.
4. The `*_FROM_EMAIL` values must use addresses on your verified domain or Resend will reject the send.
5. Test: submit the contact form in production. You should see the email land at `CONTACT_TO_EMAIL` within seconds.

---

## 6. Legal / compliance (Australia)

- [ ] **ABN** in `siteConfig.abn` is correct (currently `18 697 032 803`). Update if it changes.
- [ ] **Legal entity** name `PepLabs Pty Ltd` matches ASIC registration.
- [ ] Privacy, Terms, Shipping, and Returns pages reviewed by a solicitor. The existing copy is a starting point, not legal advice.
- [ ] Every product page and the products index carry the **"For laboratory and research use only — not for human or veterinary use"** disclaimer.
- [ ] The comparison tables note that values are "not evaluated by the TGA as therapeutic goods".
- [ ] Confirm your sale-of-research-chemicals model with a regulatory advisor (TGA, ACL, ACMA advertising code). Peptides sold for research use in Australia sit in a nuanced regulatory space — do not skip this step.
- [ ] GST registration with the ATO if annual turnover exceeds the threshold.

---

## 7. Test the full purchase flow end-to-end

Before switching `SQUARE_ENVIRONMENT` to production:

1. Point to sandbox with a sandbox access token and location.
2. Load the site, add items to cart, reach checkout.
3. Click **Checkout** → you should be redirected to a Square-hosted page.
4. Pay with a Square sandbox test card.
5. You should be redirected back to `/checkout?checkout=success`.
6. Cart should clear automatically (the success-effect in `checkout-content.tsx` handles this).
7. Within ~10 seconds the **customer confirmation email** should land (check spam).
8. The **owner notification email** should land at `ORDER_NOTIFICATION_EMAIL`.
9. Check the order appears in the Square Seller Dashboard under **Transactions**.

Then swap to production credentials and repeat with a real small-value purchase.

---

## 8. Content review

- [ ] Product descriptions are accurate for the batches you actually have in stock.
- [ ] Prices in `src/data/site.ts` match what you want to sell at.
- [ ] Product images (in `public/`) are the real product photography, not placeholders.
- [ ] Hero banner (`public/peplabs-hero-banner.webp`) is the current brand image.
- [ ] FAQ answers are accurate (especially the stocked-peptides list in the "Which peptides are currently stocked?" answer).
- [ ] Footer support email `peplabsaustralia@gmail.com` is an address you actually monitor — or replace with `support@peplabsaus.com.au` through Resend.
- [ ] Contact page address details are correct.

---

## 9. SEO and analytics

- [ ] Set `NEXT_PUBLIC_GA_ID` to a GA4 property if you want event tracking (`trackBeginCheckout`, `trackPurchase`, `trackViewCart` are already wired up).
- [ ] `public/robots.txt` allows crawling (it does by default).
- [ ] Submit a sitemap to Google Search Console (Next can generate one via `app/sitemap.ts` — not yet present; add if you want).
- [ ] Open Graph / metadata in `src/app/layout.tsx` is production-ready.
- [ ] Vercel Analytics is already wired via `@vercel/analytics` — just deploy to Vercel to start collecting.

---

## 10. Shipping logistics

- [ ] Cold-chain packaging supply sorted (insulated mailers + phase-change cooling).
- [ ] Australia Post standard + express accounts set up.
- [ ] You can realistically dispatch within the "3–7 business days" promise (standard) or "1–3 business days" (express).
- [ ] Free-shipping threshold (3+ vials) is still commercially viable at current prices.

---

## 11. Pre-launch smoke test

On production URL, do each of these in order and confirm:

1. [ ] Home page loads with the hero banner and vial image.
2. [ ] Announcement bar shows "Buy 3 or more vials — FREE shipping Australia-wide" in white + gold.
3. [ ] Products page loads all 11 SKUs with correct images and prices.
4. [ ] Comparison tables render correctly on desktop and mobile.
5. [ ] Product detail pages load (try `/products/retatrutide-15mg`, `/products/bpc-157-10mg`).
6. [ ] Add to cart, open cart drawer, adjust quantities, checkout.
7. [ ] Real Square test payment completes end-to-end.
8. [ ] Contact form sends.
9. [ ] Newsletter signup sends.
10. [ ] FAQ, About, Privacy, Terms, Shipping, Returns pages all load.
11. [ ] Mobile viewports (375px, 414px, 768px) look correct.
12. [ ] Lighthouse scores on `/` and `/products` are ≥ 90 for Performance, Accessibility, Best Practices, SEO.

---

## 12. Cutover

1. Set `SQUARE_ENVIRONMENT=production`.
2. Swap `SQUARE_ACCESS_TOKEN` to the production token.
3. Verify the webhook subscription in the Square dashboard is pointing at your production URL with `payment.updated`.
4. Deploy.
5. Make one real small-value purchase yourself and confirm the full email + order flow.
6. Announce.

---

## Known follow-ups (not blockers but worth doing)

- Add a proper `app/sitemap.ts` and `app/robots.ts` for better SEO control.
- Add a cookie consent banner if you add advertising pixels (GA4 alone does not strictly require one in AU but policies are tightening).
- Consider adding Sentry for production error tracking.
- Consider moving the comparison-table prices / rows so they derive from `products` array instead of being hard-coded in `src/app/products/page.tsx`. Right now price changes in `site.ts` need a matching edit in the comparison table.
- Add order-history / receipt lookup by email if customer support volume grows.
