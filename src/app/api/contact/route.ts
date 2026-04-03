import { NextResponse } from "next/server";

import { getEmailDeliveryConfig } from "@/lib/server/form-config";
import { sendEmailViaResend } from "@/lib/server/form-delivery";
import { validateContactSubmission } from "@/lib/server/form-validation";

export async function POST(request: Request) {
  const config = getEmailDeliveryConfig({
    fromEnvKey: "CONTACT_FROM_EMAIL",
    toEnvKey: "CONTACT_TO_EMAIL",
    label: "Contact",
  });

  if ("error" in config) {
    return NextResponse.json({ error: config.error }, { status: 503 });
  }

  const body = await request.json();
  const validation = validateContactSubmission(body);

  if (!validation.data) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  const { data } = validation;

  const delivery = await sendEmailViaResend({
    from: config.from,
    to: config.to,
    replyTo: data.email,
    subject: `[CardSurvive Contact] ${data.subject}`,
    text: [
      "New contact submission",
      "",
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Topic: ${data.topic}`,
      `Order number: ${data.orderNumber ?? "N/A"}`,
      `Slab type: ${data.slabType ?? "N/A"}`,
      "",
      "Message:",
      data.message,
    ].join("\n"),
  });

  if (!delivery.ok) {
    return NextResponse.json(
      {
        error:
          "We could not deliver your message right now. Please try again shortly.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({
    ok: true,
    mode: config.mode === "development" || delivery.mode === "development" ? "development" : "live",
  });
}
