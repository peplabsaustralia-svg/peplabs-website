"use client";

import { FormEvent, useState } from "react";

export function NewsletterForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState(
    "Join the list for launch notes, fit updates, and collector-focused product releases.",
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    setStatus("submitting");
    setStatusMessage("Saving your signup...");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.get("email"),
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
            ? "Signup captured in local dev mode. Add your email settings to enable real delivery."
            : "You are on the list. We will send launch notes and collector updates by email.",
        );
        return;
      }

      const errorMessage = payload.error ?? "We could not save your signup right now. Please try again shortly.";

      setStatus("error");
      setStatusMessage(errorMessage);
    } catch {
      setStatus("error");
      setStatusMessage("We could not save your signup right now. Please check your connection and try again.");
    }
  };

  return (
    <form className="space-y-3" onSubmit={handleSubmit}>
      <div className="input-shell">
        <input
          type="email"
          name="email"
          placeholder="Collector email"
          className="w-full bg-transparent text-sm text-black outline-none placeholder:text-black/35"
          required
        />
      </div>
      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-full bg-black px-4 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5"
      >
        {status === "submitting" ? "Joining..." : "Join the waitlist"}
      </button>
      <p aria-live="polite" className="text-sm leading-6 text-black/55">
        {statusMessage}
      </p>
    </form>
  );
}