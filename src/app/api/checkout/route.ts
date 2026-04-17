import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { ApiError, Client, Environment } from "square";

import { products } from "@/data/site";
import { type ShippingMethodId, calculateShippingAud, getShippingMethod } from "@/lib/shipping";

type CheckoutRequestBody = {
  items?: Array<{
    productId: string;
    quantity: number;
  }>;
  shippingMethod?: ShippingMethodId;
};

const productMap = new Map(products.map((product) => [product.id, product]));

function dollarsToBigInt(amountAud: number): bigint {
  return BigInt(Math.round(amountAud * 100));
}

export async function POST(request: Request) {
  const accessToken = process.env.SQUARE_ACCESS_TOKEN;
  const locationId = process.env.SQUARE_LOCATION_ID;
  const environmentSetting = (process.env.SQUARE_ENVIRONMENT ?? "sandbox").toLowerCase();

  if (!accessToken || !locationId) {
    return NextResponse.json(
      {
        error:
          "Square is not configured yet. Add SQUARE_ACCESS_TOKEN, SQUARE_LOCATION_ID, and NEXT_PUBLIC_SITE_URL to enable live checkout.",
      },
      { status: 503 },
    );
  }

  const body = (await request.json()) as CheckoutRequestBody;

  if (!body.items?.length) {
    return NextResponse.json({ error: "Your cart is empty." }, { status: 400 });
  }

  // Build Square line items directly from server-side product data (never trust client prices).
  const lineItems = body.items
    .map((item) => {
      const product = productMap.get(item.productId);

      if (!product) {
        return null;
      }

      return {
        productId: product.id,
        name: product.name,
        note: product.fit,
        quantity: String(item.quantity),
        basePriceMoney: {
          amount: dollarsToBigInt(product.price),
          currency: "AUD" as const,
        },
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  if (!lineItems.length) {
    return NextResponse.json({ error: "No valid products were found in the cart." }, { status: 400 });
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || new URL(request.url).origin;
  const totalQuantity = lineItems.reduce((sum, li) => sum + Number(li.quantity), 0);

  const validMethodIds: ShippingMethodId[] = ["normal", "express"];
  const methodId: ShippingMethodId = validMethodIds.includes(body.shippingMethod as ShippingMethodId)
    ? (body.shippingMethod as ShippingMethodId)
    : "normal";
  const method = getShippingMethod(methodId);

  const shippingAmountAud = calculateShippingAud(totalQuantity, methodId);
  const shippingDisplayName =
    shippingAmountAud === 0 && method.freeThreshold !== null
      ? `${method.label} (Free on ${method.freeThreshold}+)`
      : method.label;

  const serviceCharges = shippingAmountAud > 0
    ? [
        {
          name: shippingDisplayName,
          amountMoney: {
            amount: dollarsToBigInt(shippingAmountAud),
            currency: "AUD" as const,
          },
          calculationPhase: "TOTAL_PHASE" as const,
        },
      ]
    : undefined;

  const client = new Client({
    accessToken,
    environment: environmentSetting === "production" ? Environment.Production : Environment.Sandbox,
  });

  const orderManifest = JSON.stringify(
    lineItems.map((li) => ({
      id: li.productId,
      name: li.name,
      qty: Number(li.quantity),
      unit: Number(li.basePriceMoney.amount),
    })),
  );

  try {
    const response = await client.checkoutApi.createPaymentLink({
      idempotencyKey: randomUUID(),
      order: {
        locationId,
        lineItems: lineItems.map(({ productId: _pid, ...li }) => li),
        serviceCharges,
        metadata: {
          shipping_method: methodId,
          order_items: orderManifest,
        },
      },
      checkoutOptions: {
        askForShippingAddress: true,
        allowTipping: false,
        redirectUrl: `${siteUrl}/checkout?checkout=success`,
        acceptedPaymentMethods: {
          applePay: true,
          googlePay: true,
          cashAppPay: true,
          afterpayClearpay: true,
        },
      },
    });

    const url = response.result.paymentLink?.url;

    if (!url) {
      return NextResponse.json({ error: "Square did not return a checkout URL." }, { status: 500 });
    }

    return NextResponse.json({ url });
  } catch (error) {
    console.error("[checkout] Square error:", error);

    if (error instanceof ApiError) {
      const squareErrors = error.result?.errors ?? [];
      const details = squareErrors
        .map((e) => `${e.category}/${e.code}${e.field ? ` @${e.field}` : ""}: ${e.detail ?? ""}`)
        .join("; ");
      console.error("[checkout] Square API details:", JSON.stringify(squareErrors, null, 2));
      return NextResponse.json(
        {
          error: `Square checkout failed: ${details || error.message}`,
          squareErrors,
        },
        { status: 502 },
      );
    }

    const message = error instanceof Error ? error.message : "Unknown Square error.";
    return NextResponse.json({ error: `Square checkout failed: ${message}` }, { status: 502 });
  }
}
