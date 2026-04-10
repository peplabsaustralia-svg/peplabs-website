type OrderItem = {
  name: string;
  qty: number;
  unit: number;
};

type OrderEmailData = {
  reference: string;
  items: OrderItem[];
  totalAmount: number;
  currency: string;
  shippingName: string;
  shippingAddress: string;
};

/**
 * Generate a deterministic, human-friendly order reference from a Stripe session.
 * Format: CS-YYMMDD-XXXX (e.g. CS-260410-A3F7).
 * Deterministic: the same session ID and timestamp always produce the same reference.
 */
export function generateOrderReference(sessionId: string, createdTimestamp: number): string {
  const date = new Date(createdTimestamp * 1000);
  const yy = String(date.getFullYear()).slice(-2);
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");

  const suffix = sessionId.slice(-8);
  let hash = 0;

  for (let i = 0; i < suffix.length; i++) {
    hash = (hash * 31 + suffix.charCodeAt(i)) >>> 0;
  }

  const hex = hash.toString(16).toUpperCase().padStart(4, "0").slice(-4);

  return `CS-${yy}${mm}${dd}-${hex}`;
}

function formatAud(cents: number): string {
  return `A$${(cents / 100).toFixed(2)}`;
}

function buildItemLines(items: OrderItem[]): string {
  if (items.length === 0) {
    return "  (Item details unavailable — refer to your Stripe receipt for a full breakdown.)";
  }

  return items
    .map((item) => `  ${item.qty}x ${item.name}  ${formatAud(item.unit * item.qty)}`)
    .join("\n");
}

export function buildCustomerEmailBody(data: OrderEmailData): string {
  return [
    "Thanks for your order with CardSurvive.",
    "",
    `Order reference: ${data.reference}`,
    "",
    "Items:",
    buildItemLines(data.items),
    "",
    `Total: ${formatAud(data.totalAmount)} ${data.currency.toUpperCase()}`,
    "",
    "Shipping to:",
    `  ${data.shippingName}`,
    `  ${data.shippingAddress}`,
    "",
    "You will receive a shipping notification once your order is dispatched.",
    "",
    "If you have any questions, reply to this email or contact support@cardsurvive.com.au.",
    "",
    "— CardSurvive",
  ].join("\n");
}

export function buildOwnerNotificationBody(
  data: OrderEmailData & { customerEmail: string },
): string {
  return [
    "New order received.",
    "",
    `Order reference: ${data.reference}`,
    `Customer email: ${data.customerEmail}`,
    "",
    "Items:",
    buildItemLines(data.items),
    "",
    `Total: ${formatAud(data.totalAmount)} ${data.currency.toUpperCase()}`,
    "",
    "Ship to:",
    `  ${data.shippingName}`,
    `  ${data.shippingAddress}`,
  ].join("\n");
}
