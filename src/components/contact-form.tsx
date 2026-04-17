"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState(
    "Send us your details and we will reply by email.",
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    setStatus("submitting");
    setStatusMessage("Sending your message...");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          topic: formData.get("topic"),
          orderNumber: formData.get("orderNumber"),
          slabType: formData.get("slabType"),
          subject: formData.get("subject"),
          message: formData.get("message"),
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        error?: string;
        mode?: "development" | "live";
      };

      if (response.ok) {
        form.reset();
        setStatus("success");
        setStatusMessage(
          payload.mode === "development"
            ? "Message captured in local dev mode. Add your email settings to enable real delivery."
            : "Thanks, your message has been delivered. Our team will reply by email soon.",
        );
        return;
      }

      const errorMessage = payload.error ?? "We could not send your message right now. Please try again shortly.";

      setStatus("error");
      setStatusMessage(errorMessage);
    } catch {
      setStatus("error");
      setStatusMessage("We could not send your message right now. Please check your connection and try again.");
    }
  };

  return (
    <form className="rounded-[2rem] border border-black/12 bg-white/92 p-5 shadow-[0_24px_64px_rgba(10,39,66,0.1)] md:p-8" onSubmit={handleSubmit}>
      <p className="section-kicker">Contact PepLabs</p>
      <h2 className="display-title mt-4 text-3xl text-black md:text-4xl">Tell us what you need</h2>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-black/72 md:text-base">
        Use this form for peptide and CoA questions, bulk research enquiries, and order support.
      </p>

      <div className="mt-6 grid gap-3 md:grid-cols-2 md:gap-4">
        <div className="input-shell">
          <input
            type="text"
            name="name"
            placeholder="Full name"
            className="w-full bg-transparent text-sm text-black outline-none placeholder:text-black/50"
            required
          />
        </div>
        <div className="input-shell">
          <input
            type="email"
            name="email"
            placeholder="Email address"
            className="w-full bg-transparent text-sm text-black outline-none placeholder:text-black/50"
            required
          />
        </div>
        <div className="input-shell md:col-span-2">
          <select
            name="topic"
            className="w-full bg-transparent text-sm text-black outline-none"
            defaultValue=""
            required
          >
            <option value="" disabled>
              What do you need help with?
            </option>
            <option value="product">Product / purity question</option>
            <option value="order">Order support</option>
            <option value="wholesale">Bulk research enquiry</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div className="input-shell">
          <input
            type="text"
            name="orderNumber"
            placeholder="Order number (optional)"
            className="w-full bg-transparent text-sm text-black outline-none placeholder:text-black/50"
          />
        </div>
        <div className="input-shell">
          <input
            type="text"
            name="slabType"
            placeholder="Peptide / product code (optional)"
            className="w-full bg-transparent text-sm text-black outline-none placeholder:text-black/50"
          />
        </div>
        <div className="input-shell md:col-span-2">
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            className="w-full bg-transparent text-sm text-black outline-none placeholder:text-black/50"
            required
          />
        </div>
        <div className="md:col-span-2 rounded-[1.35rem] border border-[var(--line)] bg-[rgba(255,250,241,0.82)] px-4 py-4 shadow-[0_14px_36px_rgba(10,39,66,0.08)] md:px-5">
          <textarea
            name="message"
            rows={6}
            placeholder="Tell PepLabs what you need. Use this for product questions, bulk research interest, or order support."
            className="w-full resize-none bg-transparent text-sm text-black outline-none placeholder:text-black/50"
            required
          />
        </div>
      </div>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="min-h-12 w-full rounded-[10px] bg-[var(--brand-primary)] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 sm:w-auto"
        >
          {status === "submitting" ? "Sending..." : "Send message"}
        </button>
        <p className="text-xs uppercase tracking-[0.22em] text-black/55">Target response: within 1 business day</p>
      </div>
      <p aria-live="polite" className="mt-4 text-sm leading-6 text-black/65">
        {statusMessage}
      </p>
    </form>
  );
}