import { NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "node:crypto";
import { Client, Environment } from "square";

import { getEmailDeliveryConfig } from "@/lib/server/form-config";
import { sendEmailViaResend } from "@/lib/server/form-delivery";
import {
  buildCustomerEmailHtml,
  buildCustomerEmailText,
  buildOwnerNotificationHtml,
  buildOwnerNotificationText,
  generateOrderReference,
} from "@/lib/server/order-utils";

type OrderItem = { id?: string; name: string; qty: number; unit: number };

/**
 * Verify Square's webhook signature (HMAC-SHA256 over notification URL + raw body).
 * See: https://developer.squareup.com/docs/webhooks/step3validate
 */
function verifySquareSignature(
  notificationUrl: string,
  rawBody: string,
  signatureHeader: string | null,
  signatureKey: string,
): boolean {
  if (!signatureHeader) return false;

  const hmac = createHmac("sha256", signatureKey);
  hmac.update(notificationUrl + rawBody);
  const expected = hmac.digest("base64");

  const a = Buffer.from(expected);
  const b = Buffer.from(signatureHeader);
  if (a.length !== b.length) return false;

  return timingSafeEqual(a, b);
}

export async function POST(request: Request) {
  const accessToken = process.env.SQUARE_ACCESS_TOKEN;
  const signatureKey = process.env.SQUARE_WEBHOOK_SIGNATURE_KEY;
  const environmentSetting = (process.env.SQUARE_ENVIRONMENT ?? "sandbox").toLowerCase();

  if (!accessToken || !signatureKey) {
    return NextResponse.json({ error: "Webhook is not configured." }, { status: 503 });
  }

  // Signature verification requires the raw body — do not use request.json().
  const rawBody = await request.text();
  const signature = request.headers.get("x-square-hmacsha256-signature");

  // Square hashes over the full notification URL (what it POSTed to).
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || new URL(request.url).origin;
  const notificationUrl = `${siteUrl}/api/webhooks/square`;

  if (!verifySquareSignature(notificationUrl, rawBody, signature, signatureKey)) {
    return NextResponse.json({ error: "Invalid webhook signature." }, { status: 400 });
  }

  let event: {
    type?: string;
    data?: { object?: { payment?: { id?: string; order_id?: string; status?: string; buyer_email_address?: string; created_at?: string; amount_money?: { amount?: number; currency?: string } } } };
  };

  try {
    event = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  // Only act on completed payments. Acknowledge everything else.
  if (event.type !== "payment.updated") {
    return NextResponse.json({ received: true });
  }

  const payment = event.data?.object?.payment;

  if (!payment || payment.status !== "COMPLETED" || !payment.order_id) {
    return NextResponse.json({ received: true });
  }

  const paymentId = payment.id ?? payment.order_id;
  const createdAtSec = payment.created_at
    ? Math.floor(new Date(payment.created_at).getTime() / 1000)
    : Math.floor(Date.now() / 1000);
  const orderRef = generateOrderReference(paymentId, createdAtSec);
  const orderDate = new Date(createdAtSec * 1000);
  const customerEmail = payment.buyer_email_address;

  if (!customerEmail) {
    console.error("[webhook] No customer email on payment", paymentId);
    return NextResponse.json({ received: true });
  }

  // Fetch the full order so we can read our embedded metadata + shipping details.
  const client = new Client({
    accessToken,
    environment: environmentSetting === "production" ? Environment.Production : Environment.Sandbox,
  });

  let items: OrderItem[] = [];
  let shippingName = "N/A";
  let address = {
    line1: null as string | null,
    line2: null as string | null,
    city: null as string | null,
    state: null as string | null,
    postalCode: null as string | null,
    country: null as string | null,
  };
  let totalAmount = payment.amount_money?.amount ?? 0;
  let shippingAmount = 0;
  let taxAmount = 0;
  const currency = (payment.amount_money?.currency ?? "aud").toLowerCase();

  try {
    const orderResponse = await client.ordersApi.retrieveOrder(payment.order_id);
    const order = orderResponse.result.order;

    if (order) {
      // Parse items from our embedded metadata (set at checkout time).
      try {
        const raw = order.metadata?.order_items;
        if (raw) {
          items = JSON.parse(raw) as OrderItem[];
        }
      } catch {
        console.error("[webhook] Failed to parse order_items metadata", payment.order_id);
      }

      // Totals (Square returns BigInt for amounts).
      if (order.totalMoney?.amount) {
        totalAmount = Number(order.totalMoney.amount);
      }
      if (order.totalServiceChargeMoney?.amount) {
        shippingAmount = Number(order.totalServiceChargeMoney.amount);
      }
      if (order.totalTaxMoney?.amount) {
        taxAmount = Number(order.totalTaxMoney.amount);
      }

      // Shipping address comes from the first fulfillment recipient.
      const fulfillment = order.fulfillments?.[0];
      const recipient = fulfillment?.shipmentDetails?.recipient;
      if (recipient) {
        shippingName = recipient.displayName ?? "N/A";
        const addr = recipient.address;
        if (addr) {
          address = {
            line1: addr.addressLine1 ?? null,
            line2: addr.addressLine2 ?? null,
            city: addr.locality ?? null,
            state: addr.administrativeDistrictLevel1 ?? null,
            postalCode: addr.postalCode ?? null,
            country: addr.country ?? null,
          };
        }
      }
    }
  } catch (error) {
    console.error("[webhook] Failed to fetch Square order:", error);
  }

  // --- Customer confirmation email ---
  const orderConfig = getEmailDeliveryConfig({
    fromEnvKey: "ORDER_FROM_EMAIL",
    toEnvKey: "ORDER_NOTIFICATION_EMAIL",
    label: "Order confirmation",
  });

  const fromAddress = "error" in orderConfig ? "PepLabs Orders <orders@peplabs.local>" : orderConfig.from;

  const orderEmailData = {
    reference: orderRef,
    items,
    totalAmount,
    shippingAmount,
    taxAmount,
    currency,
    shippingName,
    address,
    orderDate,
  };

  const customerEmailResult = await sendEmailViaResend({
    from: fromAddress,
    to: customerEmail,
    subject: `Tax Invoice — Order ${orderRef}`,
    text: buildCustomerEmailText(orderEmailData),
    html: buildCustomerEmailHtml(orderEmailData),
  });

  if (!customerEmailResult.ok) {
    console.error("[webhook] Customer email failed:", customerEmailResult.error);
  }

  // --- Owner notification email ---
  if (!("error" in orderConfig)) {
    const ownerData = { ...orderEmailData, customerEmail };

    const ownerEmailResult = await sendEmailViaResend({
      from: orderConfig.from,
      to: orderConfig.to,
      subject: `New order — ${orderRef}`,
      text: buildOwnerNotificationText(ownerData),
      html: buildOwnerNotificationHtml(ownerData),
    });

    if (!ownerEmailResult.ok) {
      console.error("[webhook] Owner notification failed:", ownerEmailResult.error);
    }
  } else if (process.env.NODE_ENV !== "production") {
    console.info("[webhook dev] Owner notification skipped:", orderConfig.error);
  }

  // Always 200 after a valid signature — email failures must not trigger Square retries.
  return NextResponse.json({ received: true, order: orderRef });
}
