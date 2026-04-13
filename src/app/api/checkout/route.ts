import { NextResponse } from "next/server";
import Stripe from "stripe";

import { products, shippingMethods, siteConfig } from "@/data/site";
import { type ShippingMethodId, calculateShippingAud, getShippingMethod } from "@/lib/shipping";

type CheckoutRequestBody = {
  items?: Array<{
    productId: string;
    quantity: number;
  }>;
  shippingMethod?: ShippingMethodId;
};

const productMap = new Map(products.map((product) => [product.id, product]));

export async function POST(request: Request) {
  const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

  if (!stripeSecretKey) {
    return NextResponse.json(
      {
        error:
          "Stripe is not configured yet. Add STRIPE_SECRET_KEY and NEXT_PUBLIC_SITE_URL to enable live checkout.",
      },
      { status: 503 },
    );
  }

  const body = (await request.json()) as CheckoutRequestBody;

  if (!body.items?.length) {
    return NextResponse.json({ error: "Your cart is empty." }, { status: 400 });
  }

  const lineItems = body.items
    .map((item) => {
      const product = productMap.get(item.productId);

      if (!product) {
        return null;
      }

      return {
        quantity: item.quantity,
        price_data: {
          currency: "aud",
          product_data: {
            name: product.name,
            description: product.fit,
          },
          unit_amount: Math.round(product.price * 100),
        },
      };
    })
    .filter(
      (
        item,
      ): item is {
        quantity: number;
        price_data: {
          currency: string;
          product_data: {
            name: string;
            description: string;
          };
          unit_amount: number;
        };
      } => item !== null,
    );

  if (!lineItems.length) {
    return NextResponse.json({ error: "No valid products were found in the cart." }, { status: 400 });
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || new URL(request.url).origin;
  const stripe = new Stripe(stripeSecretKey);

  const metadata: Record<string, string> = {
    order_items: JSON.stringify(
      lineItems.map((li, i) => ({
        id: body.items![i].productId,
        name: li.price_data.product_data.name,
        qty: li.quantity,
        unit: li.price_data.unit_amount,
      })),
    ),
  };

  // Authoritative shipping calculation (server is the source of truth).
  const totalQuantity = lineItems.reduce((sum, li) => sum + li.quantity, 0);

  const validMethodIds: ShippingMethodId[] = ["pickup", "normal", "express"];
  const methodId: ShippingMethodId = validMethodIds.includes(body.shippingMethod as ShippingMethodId)
    ? (body.shippingMethod as ShippingMethodId)
    : "normal";
  const method = getShippingMethod(methodId);

  const shippingAmountAud = calculateShippingAud(totalQuantity, methodId);
  const shippingDisplayName =
    shippingAmountAud === 0 && method.freeThreshold !== null
      ? `${method.label} (Free on ${method.freeThreshold}+)`
      : method.label;

  metadata.shipping_method = methodId;

  const sessionOptions: Stripe.Checkout.SessionCreateParams = {
    mode: "payment",
    success_url: `${siteUrl}/checkout?checkout=success&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${siteUrl}/checkout?checkout=cancelled`,
    shipping_options: [
      {
        shipping_rate_data: {
          type: "fixed_amount",
          fixed_amount: {
            amount: Math.round(shippingAmountAud * 100),
            currency: "aud",
          },
          display_name: shippingDisplayName,
          delivery_estimate: {
            minimum: { unit: "business_day", value: method.minDays },
            maximum: { unit: "business_day", value: method.maxDays },
          },
        },
      },
    ],
    metadata,
    line_items: lineItems,
  };

  // Only collect shipping address for posted orders, not pickup.
  if (methodId !== "pickup") {
    sessionOptions.shipping_address_collection = {
      allowed_countries: ["AU"],
    };
  }

  const session = await stripe.checkout.sessions.create(sessionOptions);

  if (!session.url) {
    return NextResponse.json({ error: "Stripe did not return a checkout URL." }, { status: 500 });
  }

  return NextResponse.json({ url: session.url });
}