# CardSurvive Site Improvement Plan

## How We Will Work Through This

- We will complete tasks one by one in priority order.
- Each task should be marked complete only after implementation + validation.
- Keep scope tight per task to avoid regressions.

## Quality Gates (Bulletproof Standard)

- Build/lint check passes for changed files.
- No console/runtime regressions introduced in changed flows.
- Mobile and desktop behavior both verified for affected components.
- Accessibility basics covered: focus states, keyboard path, semantic labels.
- Completion log updated with what changed and what was validated.

## Priority Checklist

- [x] 1. Add mobile navigation menu
- [x] 2. Add policy/legal pages (Privacy, Terms, Shipping, Returns)
- [ ] 3. Wire contact form to real backend delivery
- [ ] 4. Wire newsletter form to real backend delivery
- [ ] 5. Standardize Stripe badge usage in payment areas
- [ ] 6. Stabilize local dev workflow (single dev server behavior)
- [ ] 7. Add page-specific SEO metadata for all key pages
- [ ] 8. Remove remaining placeholder business data/content

---

## Detailed Findings and Actions

### 1) Mobile Navigation Menu

**Issue**
- Navigation links are hidden on mobile, leaving only logo and cart.

**Why it matters**
- Mobile users cannot quickly reach Products, About, FAQ, Contact.

**Action**
- Add a mobile menu toggle and slide-down panel in the header.
- Include all primary nav links and preserve cart access.

**Acceptance criteria**
- Mobile users can open/close menu from header.
- All primary links are visible and clickable on mobile.
- Current active route is clearly indicated.
- Menu closes after navigation selection.
- Desktop navigation remains unchanged.

**Files likely impacted**
- `src/components/header.tsx`

---

### 2) Policy and Legal Pages

**Issue**
- No visible pages for Privacy, Terms, Shipping Policy, Returns/Refunds.

**Why it matters**
- Lower purchase trust and weaker checkout confidence.

**Action**
- Create pages for Privacy, Terms, Shipping, Returns.
- Link them in footer and optionally checkout trust section.

**Files likely impacted**
- `src/app/privacy/page.tsx`
- `src/app/terms/page.tsx`
- `src/app/shipping/page.tsx`
- `src/app/returns/page.tsx`
- `src/components/footer.tsx`
- `src/app/checkout/page.tsx` (optional references)

---

### 3) Contact Form Backend Integration

**Issue**
- Contact form is front-end only.

**Why it matters**
- Messages are not delivered; launch risk.

**Action**
- Add API route for contact submission.
- Send email via provider (e.g., Resend).
- Return success/error states and update UI messages.

**Files likely impacted**
- `src/components/contact-form.tsx`
- `src/app/api/contact/route.ts`

---

### 4) Newsletter Form Backend Integration

**Issue**
- Newsletter capture is front-end only.

**Why it matters**
- Lead capture is non-functional.

**Action**
- Add API route for newsletter subscribe.
- Integrate provider (Resend/Klaviyo/MailerLite/etc.).
- Keep clear success/error feedback.

**Files likely impacted**
- `src/components/newsletter-form.tsx`
- `src/app/api/newsletter/route.ts`

---

### 5) Stripe Badge Consistency

**Issue**
- Stripe badge usage is inconsistent and tinted in some payment contexts.

**Why it matters**
- Payment trust marks should be clear and consistent.

**Action**
- Use official badge style consistently where users initiate payment.
- Remove unnecessary filters/tints in checkout-critical contexts.

**Files likely impacted**
- `src/app/checkout/page.tsx`
- `src/components/cart-drawer.tsx`
- `src/components/footer.tsx`
- `public/stripe-logo.svg`

---

### 6) Local Dev Workflow Stability

**Issue**
- Duplicate Next dev server processes cause npm run dev to fail with an error message.

**Why it matters**
- Confusing development experience and false failure signal.

**Action**
- Document the behavior in README.
- Add a short script/instructions to stop stale Next dev processes.

**Files likely impacted**
- `README.md`
- `package.json` (optional script)

---

### 7) Page-Specific SEO Metadata

**Issue**
- SEO metadata is strong globally and on About, but key pages can be more targeted.

**Why it matters**
- Better ranking intent matching and share previews.

**Action**
- Add metadata blocks for Home, Products, FAQ, Contact, Checkout.
- Include structured, non-spammy page descriptions.

**Files likely impacted**
- `src/app/page.tsx`
- `src/app/products/page.tsx`
- `src/app/faq/page.tsx`
- `src/app/contact/page.tsx`
- `src/app/checkout/page.tsx`

---

### 8) Remaining Placeholder Content

**Issue**
- Some business values/content still placeholders (e.g., support phone, dimensions).

**Why it matters**
- Perceived incompleteness and trust drop.

**Action**
- Replace placeholders with real values or intentionally remove those fields.

**Files likely impacted**
- `src/data/site.ts`
- Any page displaying those values

---

## Completion Log

- 2026-04-02: Task 1 completed (mobile navigation menu).
	- Implemented mobile menu toggle with open/close state.
	- Added mobile nav link panel with active-route highlighting.
	- Auto-closes menu on route change.
	- Preserved desktop nav behavior and cart access.
	- Validation: no file errors in `src/components/header.tsx`.
- 2026-04-02: Task 2 completed (policy/legal pages + trust links).
	- Added legal pages: `src/app/privacy/page.tsx`, `src/app/terms/page.tsx`, `src/app/shipping/page.tsx`, `src/app/returns/page.tsx`.
	- Added legal links to footer and checkout trust area.
	- Included Australia-focused ACL/Privacy Act policy language and legal-review disclaimer.
	- Validation: `npm run build` succeeds and routes render as static pages.
