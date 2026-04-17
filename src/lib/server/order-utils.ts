import { products, siteConfig } from "@/data/site";

type OrderItem = {
  id?: string;
  name: string;
  qty: number;
  unit: number; // cents
};

type OrderAddress = {
  line1: string | null;
  line2: string | null;
  city: string | null;
  state: string | null;
  postalCode: string | null;
  country: string | null;
};

type OrderEmailData = {
  reference: string;
  items: OrderItem[];
  totalAmount: number; // cents incl GST (Square total_money)
  shippingAmount: number; // cents ex GST (Square total_service_charge_money)
  taxAmount?: number; // cents GST portion (Square total_tax_money); optional for back-compat
  currency: string;
  shippingName: string;
  address: OrderAddress;
  orderDate: Date;
};

// --- Order reference generation --------------------------------------------------

/**
 * Generate a deterministic, human-friendly order reference from a payment / order ID.
 * Format: PL-YYMMDD-XXXX (e.g. PL-260410-A3F7).
 * Deterministic: the same source ID and timestamp always produce the same reference.
 */
export function generateOrderReference(sourceId: string, createdTimestamp: number): string {
  const date = new Date(createdTimestamp * 1000);
  const yy = String(date.getFullYear()).slice(-2);
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");

  const suffix = sourceId.slice(-8);
  let hash = 0;

  for (let i = 0; i < suffix.length; i++) {
    hash = (hash * 31 + suffix.charCodeAt(i)) >>> 0;
  }

  const hex = hash.toString(16).toUpperCase().padStart(4, "0").slice(-4);

  return `PL-${yy}${mm}${dd}-${hex}`;
}

// --- Formatting helpers ----------------------------------------------------------

function formatAud(cents: number): string {
  return `A$${(cents / 100).toFixed(2)}`;
}

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en-AU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Extract GST from a GST-inclusive amount.
 * GST-inclusive amount × (1/11) = GST portion.
 */
function extractGst(cents: number): number {
  return Math.round(cents / 11);
}

/**
 * Build a clean single-line shipping address from the payment processor's address fields.
 * Handles the case where the processor crams the full address into line1,
 * which would otherwise cause duplication with city/state/postcode.
 */
export function formatAddress(address: OrderAddress): string {
  const { line1, line2, city, state, postalCode, country } = address;
  const line1Str = (line1 ?? "").trim();
  const line2Str = (line2 ?? "").trim();
  const cityStr = (city ?? "").trim();
  const stateStr = (state ?? "").trim();
  const postalStr = (postalCode ?? "").trim();
  const countryStr = (country ?? "").trim();

  // Detect if line1 already contains city / state / postal (some processors do this).
  const line1HasCity = cityStr.length > 0 && line1Str.toLowerCase().includes(cityStr.toLowerCase());
  const line1HasState = stateStr.length > 0 && line1Str.toLowerCase().includes(stateStr.toLowerCase());
  const line1HasPostal = postalStr.length > 0 && line1Str.includes(postalStr);

  if (line1HasCity && line1HasState && line1HasPostal) {
    // line1 already has everything — just append country.
    return [line1Str, line2Str, countryStr].filter(Boolean).join(", ");
  }

  return [line1Str, line2Str, cityStr, stateStr, postalStr, countryStr]
    .filter(Boolean)
    .join(", ");
}

function formatAddressMultiline(address: OrderAddress): string {
  const { line1, line2, city, state, postalCode, country } = address;
  const line1Str = (line1 ?? "").trim();
  const line2Str = (line2 ?? "").trim();
  const cityStr = (city ?? "").trim();
  const stateStr = (state ?? "").trim();
  const postalStr = (postalCode ?? "").trim();
  const countryStr = (country ?? "").trim();

  const line1HasCity = cityStr.length > 0 && line1Str.toLowerCase().includes(cityStr.toLowerCase());
  const line1HasState = stateStr.length > 0 && line1Str.toLowerCase().includes(stateStr.toLowerCase());
  const line1HasPostal = postalStr.length > 0 && line1Str.includes(postalStr);

  const parts: string[] = [];

  if (line1HasCity && line1HasState && line1HasPostal) {
    parts.push(line1Str);
    if (line2Str) parts.push(line2Str);
  } else {
    parts.push(line1Str);
    if (line2Str) parts.push(line2Str);
    const cityLine = [cityStr, stateStr, postalStr].filter(Boolean).join(" ");
    if (cityLine) parts.push(cityLine);
  }

  if (countryStr) parts.push(countryStr);

  return parts.filter(Boolean).join("\n");
}

// --- Product lookup --------------------------------------------------------------

function findProductImage(id?: string): string | null {
  if (!id) return null;
  const product = products.find((p) => p.id === id);
  if (!product) return null;
  return `${siteConfig.websiteUrl}${product.image}`;
}

// --- Totals calculation ----------------------------------------------------------

type OrderTotals = {
  subtotalInc: number;
  shippingInc: number;
  totalInc: number;
  gstOnItems: number;
  gstOnShipping: number;
  totalGst: number;
  subtotalEx: number;
  shippingEx: number;
  totalEx: number;
};

function calculateTotals(data: OrderEmailData): OrderTotals {
  const totalInc = data.totalAmount;
  // Square's total_service_charge_money is pre-tax; items_ex = total_inc − tax − shipping_ex.
  const shippingEx = data.shippingAmount;

  let totalGst: number;
  if (typeof data.taxAmount === "number") {
    totalGst = data.taxAmount; // authoritative — from Square's total_tax_money
  } else {
    // Fallback: back-calculate GST as total × 1/11 (valid for 10% additive GST).
    totalGst = extractGst(totalInc);
  }

  const subtotalEx = Math.max(0, totalInc - totalGst - shippingEx);
  const gstOnShipping = Math.round(shippingEx * 0.1);
  const gstOnItems = Math.max(0, totalGst - gstOnShipping);

  return {
    subtotalInc: subtotalEx + gstOnItems,
    shippingInc: shippingEx + gstOnShipping,
    totalInc,
    gstOnItems,
    gstOnShipping,
    totalGst,
    subtotalEx,
    shippingEx,
    totalEx: totalInc - totalGst,
  };
}

// --- Plain text builders (fallback for clients without HTML) --------------------

function buildPlainTextLineItems(items: OrderItem[]): string {
  if (items.length === 0) {
    return "  (Item details unavailable — refer to your Square receipt for a full breakdown.)";
  }

  return items
    .map((item) => `  ${item.qty}x ${item.name}  ${formatAud(item.unit * item.qty)}`)
    .join("\n");
}

export function buildCustomerEmailText(data: OrderEmailData): string {
  const totals = calculateTotals(data);
  const addressText = formatAddressMultiline(data.address);

  return [
    `Tax Invoice — Order ${data.reference}`,
    "",
    "Thanks for your order with PepLabs.",
    "",
    `Order reference: ${data.reference}`,
    `Date: ${formatDate(data.orderDate)}`,
    "",
    "Items:",
    buildPlainTextLineItems(data.items),
    "",
    `Subtotal (ex GST):  ${formatAud(totals.subtotalEx)}`,
    `Shipping (ex GST):  ${formatAud(totals.shippingEx)}`,
    `GST (10%):          ${formatAud(totals.totalGst)}`,
    `Total (inc GST):    ${formatAud(totals.totalInc)} AUD`,
    "",
    "Shipping to:",
    `  ${data.shippingName}`,
    ...addressText.split("\n").map((line) => `  ${line}`),
    "",
    "You will receive a shipping notification once your order is dispatched.",
    "",
    `Seller: ${siteConfig.legalEntity}`,
    `ABN: ${siteConfig.abn}`,
    "",
    `If you have any questions, reply to this email or contact ${siteConfig.supportEmail}.`,
    "",
    "— PepLabs",
  ].join("\n");
}

export function buildOwnerNotificationText(data: OrderEmailData & { customerEmail: string }): string {
  const totals = calculateTotals(data);
  const addressText = formatAddressMultiline(data.address);

  return [
    `New order — ${data.reference}`,
    "",
    `Order reference: ${data.reference}`,
    `Date: ${formatDate(data.orderDate)}`,
    `Customer: ${data.customerEmail}`,
    "",
    "Items:",
    buildPlainTextLineItems(data.items),
    "",
    `Subtotal (ex GST):  ${formatAud(totals.subtotalEx)}`,
    `Shipping (ex GST):  ${formatAud(totals.shippingEx)}`,
    `GST (10%):          ${formatAud(totals.totalGst)}`,
    `Total (inc GST):    ${formatAud(totals.totalInc)} AUD`,
    "",
    "Ship to:",
    `  ${data.shippingName}`,
    ...addressText.split("\n").map((line) => `  ${line}`),
  ].join("\n");
}

// --- HTML builders ---------------------------------------------------------------

const BRAND_NAVY = "#0a0a0a";
const BRAND_NAVY_DARK = "#000000";
const BRAND_GOLD = "#d4af37";
const BRAND_GOLD_DARK = "#a77920";
const BRAND_CREAM = "#f6f1e3";
const BORDER_COLOR = "rgba(10, 10, 10, 0.12)";
const TEXT_MUTED = "rgba(10, 10, 10, 0.62)";

function buildLineItemsHtml(items: OrderItem[]): string {
  if (items.length === 0) {
    return `
      <tr>
        <td colspan="3" style="padding:16px;text-align:center;color:${TEXT_MUTED};font-size:14px;">
          Item details unavailable — refer to your Square receipt for a full breakdown.
        </td>
      </tr>`;
  }

  return items
    .map((item) => {
      const imageUrl = findProductImage(item.id);
      const lineTotal = formatAud(item.unit * item.qty);

      const imageCell = imageUrl
        ? `<img src="${escapeHtml(imageUrl)}" alt="${escapeHtml(item.name)}" width="64" height="64" style="display:block;border-radius:12px;background:#f7f5f2;object-fit:contain;padding:6px;" />`
        : `<div style="width:64px;height:64px;border-radius:12px;background:#f7f5f2;"></div>`;

      return `
      <tr>
        <td style="padding:16px 8px 16px 0;vertical-align:top;width:80px;">
          ${imageCell}
        </td>
        <td style="padding:16px 8px;vertical-align:top;">
          <div style="font-size:15px;font-weight:600;color:#0a0a0a;line-height:1.35;">${escapeHtml(item.name)}</div>
          <div style="font-size:13px;color:${TEXT_MUTED};margin-top:4px;">Quantity: ${item.qty}</div>
        </td>
        <td style="padding:16px 0 16px 8px;vertical-align:top;text-align:right;font-size:15px;font-weight:600;color:#0a0a0a;white-space:nowrap;">
          ${lineTotal}
        </td>
      </tr>`;
    })
    .join("");
}

function buildTotalsHtml(totals: OrderTotals): string {
  const row = (label: string, value: string, options: { bold?: boolean; divider?: boolean } = {}) => {
    const weight = options.bold ? "600" : "400";
    const size = options.bold ? "17px" : "14px";
    const color = options.bold ? "#0a0a0a" : TEXT_MUTED;
    const valueColor = options.bold ? "#0a0a0a" : "#0a0a0a";
    const borderTop = options.divider ? `border-top:1px solid ${BORDER_COLOR};` : "";
    const paddingTop = options.divider ? "16px" : "6px";

    return `
      <tr>
        <td style="padding:${paddingTop} 0 6px 0;font-size:${size};color:${color};font-weight:${weight};${borderTop}">${label}</td>
        <td style="padding:${paddingTop} 0 6px 0;font-size:${size};color:${valueColor};font-weight:${weight};text-align:right;${borderTop}">${value}</td>
      </tr>`;
  };

  return `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:24px;">
      ${row("Subtotal (ex GST)", formatAud(totals.subtotalEx))}
      ${row("Shipping (ex GST)", formatAud(totals.shippingEx))}
      ${row("GST (10%)", formatAud(totals.totalGst))}
      ${row("Total (inc GST)", `${formatAud(totals.totalInc)} AUD`, { bold: true, divider: true })}
    </table>`;
}

function buildEmailShell(args: {
  preheader: string;
  heading: string;
  subheading: string;
  bodyHtml: string;
  footerHtml?: string;
}): string {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <meta name="color-scheme" content="light" />
  <meta name="supported-color-schemes" content="light" />
  <title>${escapeHtml(args.heading)}</title>
</head>
<body style="margin:0;padding:0;background:${BRAND_CREAM};font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;color:#0a0a0a;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(args.preheader)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${BRAND_CREAM};padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;width:100%;">

          <!-- Header -->
          <tr>
            <td style="padding:0 0 28px 0;text-align:center;">
              <a href="${escapeHtml(siteConfig.websiteUrl)}" style="text-decoration:none;display:inline-block;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="display:inline-table;">
                  <tr>
                    <td style="vertical-align:middle;padding-right:14px;">
                      <img src="${escapeHtml(siteConfig.websiteUrl)}/peplabs-mark.png" alt="" width="56" height="56" style="display:block;width:56px;height:56px;" />
                    </td>
                    <td style="vertical-align:middle;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;font-size:26px;font-weight:700;letter-spacing:-0.01em;color:${BRAND_NAVY};">
                      Pep<span style="color:${BRAND_GOLD_DARK};">Labs</span>
                    </td>
                  </tr>
                </table>
              </a>
            </td>
          </tr>

          <!-- Hero -->
          <tr>
            <td style="background:linear-gradient(130deg, ${BRAND_NAVY}, ${BRAND_NAVY_DARK});border-radius:20px 20px 0 0;padding:40px 36px 36px 36px;">
              <div style="font-size:11px;font-weight:700;letter-spacing:0.28em;text-transform:uppercase;color:${BRAND_GOLD};">${escapeHtml(args.subheading)}</div>
              <div style="font-size:28px;font-weight:600;letter-spacing:-0.02em;color:#ffffff;line-height:1.2;margin-top:12px;">${escapeHtml(args.heading)}</div>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="background:#ffffff;border:1px solid ${BORDER_COLOR};border-top:none;border-radius:0 0 20px 20px;padding:36px;">
              ${args.bodyHtml}
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:28px 16px 0 16px;text-align:center;font-size:12px;color:${TEXT_MUTED};line-height:1.6;">
              ${args.footerHtml ?? ""}
              <div style="margin-top:16px;">
                ${escapeHtml(siteConfig.legalEntity)}<br />
                ABN: ${escapeHtml(siteConfig.abn)}<br />
                <a href="${escapeHtml(siteConfig.websiteUrl)}" style="color:${BRAND_GOLD_DARK};text-decoration:none;">${escapeHtml(siteConfig.websiteUrl.replace(/^https?:\/\//, ""))}</a>
                &nbsp;•&nbsp;
                <a href="mailto:${escapeHtml(siteConfig.supportEmail)}" style="color:${BRAND_GOLD_DARK};text-decoration:none;">${escapeHtml(siteConfig.supportEmail)}</a>
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function buildCustomerEmailHtml(data: OrderEmailData): string {
  const totals = calculateTotals(data);
  const addressLines = formatAddressMultiline(data.address);

  const shippingBlock = `
    <div style="margin-top:28px;padding:20px;background:${BRAND_CREAM};border-radius:14px;">
      <div style="font-size:11px;font-weight:700;letter-spacing:0.24em;text-transform:uppercase;color:${BRAND_GOLD_DARK};">Shipping to</div>
      <div style="margin-top:10px;font-size:14px;line-height:1.7;color:#0a0a0a;">
        <strong>${escapeHtml(data.shippingName)}</strong><br />
        ${addressLines
          .split("\n")
          .map((line) => escapeHtml(line))
          .join("<br />")}
      </div>
      <div style="margin-top:14px;font-size:13px;color:${TEXT_MUTED};line-height:1.6;">
        Estimated delivery: ${escapeHtml(siteConfig.shippingEstimate)}
      </div>
    </div>`;

  const bodyHtml = `
    <p style="margin:0 0 16px 0;font-size:16px;line-height:1.6;color:#0a0a0a;">
      Thanks for your order, <strong>${escapeHtml(data.shippingName.split(" ")[0] || "researcher")}</strong>.
      We&rsquo;re getting your PepLabs vials ready to ship.
    </p>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:24px;padding:16px 20px;background:${BRAND_CREAM};border-radius:14px;">
      <tr>
        <td>
          <div style="font-size:11px;font-weight:700;letter-spacing:0.24em;text-transform:uppercase;color:${BRAND_GOLD_DARK};">Order reference</div>
          <div style="margin-top:6px;font-size:20px;font-weight:700;letter-spacing:0.04em;color:${BRAND_NAVY};font-family:'SFMono-Regular',Menlo,Monaco,Consolas,monospace;">${escapeHtml(data.reference)}</div>
        </td>
        <td style="text-align:right;vertical-align:top;">
          <div style="font-size:11px;font-weight:700;letter-spacing:0.24em;text-transform:uppercase;color:${BRAND_GOLD_DARK};">Date</div>
          <div style="margin-top:6px;font-size:14px;color:#0a0a0a;">${escapeHtml(formatDate(data.orderDate))}</div>
        </td>
      </tr>
    </table>

    <div style="margin-top:28px;font-size:11px;font-weight:700;letter-spacing:0.24em;text-transform:uppercase;color:${BRAND_GOLD_DARK};">Items</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:8px;border-top:1px solid ${BORDER_COLOR};border-bottom:1px solid ${BORDER_COLOR};">
      ${buildLineItemsHtml(data.items)}
    </table>

    ${buildTotalsHtml(totals)}

    <p style="margin:24px 0 0 0;font-size:12px;color:${TEXT_MUTED};line-height:1.6;">
      Prices shown ex GST; 10% GST added as a separate line. This is a tax invoice.
    </p>

    ${shippingBlock}

    <div style="margin-top:32px;padding:20px;border:1px dashed ${BORDER_COLOR};border-radius:14px;">
      <div style="font-size:14px;line-height:1.7;color:#0a0a0a;">
        <strong>What happens next</strong><br />
        <span style="color:${TEXT_MUTED};">You will receive a shipping notification once your order is dispatched. Questions? Reply to this email or contact <a href="mailto:${escapeHtml(siteConfig.supportEmail)}" style="color:${BRAND_GOLD_DARK};text-decoration:none;">${escapeHtml(siteConfig.supportEmail)}</a>.</span>
      </div>
    </div>

    <div style="margin-top:28px;text-align:center;">
      <a href="${escapeHtml(siteConfig.websiteUrl)}/products" style="display:inline-block;background:${BRAND_NAVY};color:#ffffff;text-decoration:none;padding:14px 28px;border-radius:10px;font-size:14px;font-weight:600;">Browse more peptides</a>
    </div>`;

  return buildEmailShell({
    preheader: `Your PepLabs order ${data.reference} is confirmed.`,
    heading: "Your order is confirmed.",
    subheading: "Tax Invoice",
    bodyHtml,
  });
}

export function buildOwnerNotificationHtml(data: OrderEmailData & { customerEmail: string }): string {
  const totals = calculateTotals(data);
  const addressLines = formatAddressMultiline(data.address);

  const bodyHtml = `
    <p style="margin:0 0 16px 0;font-size:16px;line-height:1.6;color:#0a0a0a;">
      A new order came through. Pack and dispatch when ready.
    </p>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:24px;padding:16px 20px;background:${BRAND_CREAM};border-radius:14px;">
      <tr>
        <td>
          <div style="font-size:11px;font-weight:700;letter-spacing:0.24em;text-transform:uppercase;color:${BRAND_GOLD_DARK};">Order reference</div>
          <div style="margin-top:6px;font-size:20px;font-weight:700;letter-spacing:0.04em;color:${BRAND_NAVY};font-family:'SFMono-Regular',Menlo,Monaco,Consolas,monospace;">${escapeHtml(data.reference)}</div>
        </td>
        <td style="text-align:right;vertical-align:top;">
          <div style="font-size:11px;font-weight:700;letter-spacing:0.24em;text-transform:uppercase;color:${BRAND_GOLD_DARK};">Date</div>
          <div style="margin-top:6px;font-size:14px;color:#0a0a0a;">${escapeHtml(formatDate(data.orderDate))}</div>
        </td>
      </tr>
    </table>

    <div style="margin-top:20px;padding:16px 20px;background:#ffffff;border:1px solid ${BORDER_COLOR};border-radius:14px;">
      <div style="font-size:11px;font-weight:700;letter-spacing:0.24em;text-transform:uppercase;color:${BRAND_GOLD_DARK};">Customer</div>
      <div style="margin-top:6px;font-size:14px;color:#0a0a0a;">
        <a href="mailto:${escapeHtml(data.customerEmail)}" style="color:${BRAND_NAVY};text-decoration:none;">${escapeHtml(data.customerEmail)}</a>
      </div>
    </div>

    <div style="margin-top:28px;font-size:11px;font-weight:700;letter-spacing:0.24em;text-transform:uppercase;color:${BRAND_GOLD_DARK};">Items</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:8px;border-top:1px solid ${BORDER_COLOR};border-bottom:1px solid ${BORDER_COLOR};">
      ${buildLineItemsHtml(data.items)}
    </table>

    ${buildTotalsHtml(totals)}

    <div style="margin-top:28px;padding:20px;background:${BRAND_CREAM};border-radius:14px;">
      <div style="font-size:11px;font-weight:700;letter-spacing:0.24em;text-transform:uppercase;color:${BRAND_GOLD_DARK};">Ship to</div>
      <div style="margin-top:10px;font-size:14px;line-height:1.7;color:#0a0a0a;">
        <strong>${escapeHtml(data.shippingName)}</strong><br />
        ${addressLines
          .split("\n")
          .map((line) => escapeHtml(line))
          .join("<br />")}
      </div>
    </div>`;

  return buildEmailShell({
    preheader: `New order ${data.reference} from ${data.customerEmail}`,
    heading: "New order received.",
    subheading: "Admin notification",
    bodyHtml,
  });
}
