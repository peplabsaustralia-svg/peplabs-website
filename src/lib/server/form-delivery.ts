export type EmailDeliveryRequest = {
  from: string;
  to: string;
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
};

export async function sendEmailViaResend(request: EmailDeliveryRequest): Promise<{
  ok: boolean;
  error?: string;
  mode?: "development";
}> {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[CardSurvive dev email fallback]", request);
      return { ok: true, mode: "development" };
    }

    return { ok: false, error: "Missing RESEND_API_KEY." };
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: request.from,
      to: [request.to],
      subject: request.subject,
      text: request.text,
      html: request.html,
      reply_to: request.replyTo,
    }),
  });

  if (response.ok) {
    return { ok: true };
  }

  let details = "";

  try {
    const payload = (await response.json()) as { message?: string; error?: string };
    details = payload.message ?? payload.error ?? "";
  } catch {
    details = "";
  }

  return {
    ok: false,
    error: details || `Resend request failed with status ${response.status}.`,
  };
}
