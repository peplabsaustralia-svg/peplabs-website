import { NextResponse } from "next/server";
import Stripe from "stripe";

import { getEmailDeliveryConfig } from "@/lib/server/form-config";
import { sendEmailViaResend } from "@/lib/server/form-delivery";
import {
  buildCustomerEmailHtml,
  buildCustomerEmailText,
  buildOwnerNotificationHtml,
  buildOwnerNotificationText,
  generateOrderReference,
} from "@/lib/server/order-utils";

export async function POST(request: Request) {
  const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!stripeSecretKey || !webhookSecret) {
    return NextResponse.json(
      { error: "Webhook is not configured." },
      { status: 503 },
    );
  }

  // Signature verification requires the raw body — never use request.json() here.
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json(
      { error: "Missing Stripe signature." },
      { status: 400 },
    );
  }

  const stripe = new Stripe(stripeSecretKey);
  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch {
    return NextResponse.json(
      { error: "Invalid webhook signature." },
      { status: 400 },
    );
  }

  // Only process completed checkout sessions — acknowledge everything else.
  if (event.type !== "checkout.session.completed") {
    return NextResponse.json({ received: true });
  }

  const session = event.data.object as Stripe.Checkout.Session;

  const customerEmail = session.customer_details?.email;

  if (!customerEmail) {
    console.error("[webhook] No customer email on session", session.id);
    return NextResponse.json({ received: true });
  }

  const orderRef = generateOrderReference(session.id, session.created);
  const orderDate = new Date(session.created * 1000);

  // Parse items from session metadata (gracefully handle missing/malformed data).
  let items: Array<{ id?: string; name: string; qty: number; unit: number }> = [];

  try {
    const raw = session.metadata?.order_items;

    if (raw) {
      items = JSON.parse(raw) as typeof items;
    }
  } catch {
    console.error("[webhook] Failed to parse order_items metadata", session.id);
  }

  // Assemble shipping address from Stripe's structured fields.
  const shipping = session.collected_information?.shipping_details;
  const shippingName = shipping?.name ?? "N/A";
  const addr = shipping?.address;
  const address = {
    line1: addr?.line1 ?? null,
    line2: addr?.line2 ?? null,
    city: addr?.city ?? null,
    state: addr?.state ?? null,
    postalCode: addr?.postal_code ?? null,
    country: addr?.country ?? null,
  };

  const totalAmount = session.amount_total ?? 0;
  const shippingAmount = session.shipping_cost?.amount_total ?? 0;
  const currency = session.currency ?? "aud";

  // --- Customer confirmation email ---
  const orderConfig = getEmailDeliveryConfig({
    fromEnvKey: "ORDER_FROM_EMAIL",
    toEnvKey: "ORDER_NOTIFICATION_EMAIL",
    label: "Order confirmation",
  });

  const fromAddress =
    "error" in orderConfig
      ? "CardSurvive Orders <orders@cardsurvive.local>"
      : orderConfig.from;

  const orderEmailData = {
    reference: orderRef,
    items,
    totalAmount,
    shippingAmount,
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

  // Always return 200 after valid signature — email failures must not cause Stripe retries.
  return NextResponse.json({ received: true, order: orderRef });
}
