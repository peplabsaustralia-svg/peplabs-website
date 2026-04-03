import { NextResponse } from "next/server";

import { getEmailDeliveryConfig } from "@/lib/server/form-config";
import { sendEmailViaResend } from "@/lib/server/form-delivery";
import { validateNewsletterSubmission } from "@/lib/server/form-validation";

export async function POST(request: Request) {
  const config = getEmailDeliveryConfig({
    fromEnvKey: "NEWSLETTER_FROM_EMAIL",
    toEnvKey: "NEWSLETTER_TO_EMAIL",
    label: "Newsletter",
  });

  if ("error" in config) {
    return NextResponse.json({ error: config.error }, { status: 503 });
  }

  const body = await request.json();
  const validation = validateNewsletterSubmission(body);

  if (!validation.data) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  const { data } = validation;

  const delivery = await sendEmailViaResend({
    from: config.from,
    to: config.to,
    replyTo: data.email,
    subject: `[CardSurvive Newsletter] ${data.email}`,
    text: [
      "New newsletter signup",
      "",
      `Email: ${data.email}`,
    ].join("\n"),
  });

  if (!delivery.ok) {
    return NextResponse.json(
      {
        error:
          "We could not save your signup right now. Please try again shortly.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({
    ok: true,
    mode: config.mode === "development" || delivery.mode === "development" ? "development" : "live",
  });
}
