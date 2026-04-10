import { NextResponse } from "next/server";
import Stripe from "stripe";

import { getEmailDeliveryConfig } from "@/lib/server/form-config";
import { sendEmailViaResend } from "@/lib/server/form-delivery";
import {
  buildCustomerEmailBody,
  buildOwnerNotificationBody,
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

  // Parse items from session metadata (gracefully handle missing/malformed data).
  let items: Array<{ name: string; qty: number; unit: number }> = [];

  try {
    const raw = session.metadata?.order_items;

    if (raw) {
      items = JSON.parse(raw) as typeof items;
    }
  } catch {
    console.error("[webhook] Failed to parse order_items metadata", session.id);
  }

  // Assemble shipping address.
  const shipping = session.collected_information?.shipping_details;
  const shippingName = shipping?.name ?? "N/A";
  const addr = shipping?.address;
  const shippingAddress = addr
    ? [addr.line1, addr.line2, addr.city, addr.state, addr.postal_code, addr.country]
        .filter(Boolean)
        .join(", ")
    : "N/A";

  const totalAmount = session.amount_total ?? 0;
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

  const customerEmailResult = await sendEmailViaResend({
    from: fromAddress,
    to: customerEmail,
    subject: `Order confirmed — ${orderRef}`,
    text: buildCustomerEmailBody({
      reference: orderRef,
      items,
      totalAmount,
      currency,
      shippingName,
      shippingAddress,
    }),
  });

  if (!customerEmailResult.ok) {
    console.error("[webhook] Customer email failed:", customerEmailResult.error);
  }

  // --- Owner notification email ---
  if (!("error" in orderConfig)) {
    const ownerEmailResult = await sendEmailViaResend({
      from: orderConfig.from,
      to: orderConfig.to,
      subject: `New order — ${orderRef}`,
      text: buildOwnerNotificationBody({
        reference: orderRef,
        customerEmail,
        items,
        totalAmount,
        currency,
        shippingName,
        shippingAddress,
      }),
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
