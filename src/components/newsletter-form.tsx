"use client";

import { FormEvent, useState } from "react";

export function NewsletterForm() {
  const [status, setStatus] = useState<"idle" | "success">("idle");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    setStatus("success");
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
        className="w-full rounded-full bg-black px-4 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5"
      >
        Join the waitlist
      </button>
      <p className="text-sm leading-6 text-black/55">
        {status === "success"
          ? "Placeholder success state only. Connect Klaviyo, MailerLite, or your chosen platform to make this live."
          : "Placeholder capture form until your newsletter platform is connected."}
      </p>
    </form>
  );
}