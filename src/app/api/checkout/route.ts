import { NextResponse } from "next/server";
import Stripe from "stripe";

import { products } from "@/data/site";

type CheckoutRequestBody = {
  items?: Array<{
    productId: string;
    quantity: number;
  }>;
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

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    success_url: `${siteUrl}/checkout?checkout=success`,
    cancel_url: `${siteUrl}/checkout?checkout=cancelled`,
    shipping_address_collection: {
      allowed_countries: ["AU"],
    },
    line_items: lineItems,
  });

  if (!session.url) {
    return NextResponse.json({ error: "Stripe did not return a checkout URL." }, { status: 500 });
  }

  return NextResponse.json({ url: session.url });
}