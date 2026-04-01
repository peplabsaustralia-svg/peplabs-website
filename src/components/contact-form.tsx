"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success">("idle");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    setStatus("success");
  };

  return (
    <form className="rounded-[2rem] border border-black/12 bg-white/92 p-5 shadow-[0_24px_64px_rgba(10,39,66,0.1)] md:p-8" onSubmit={handleSubmit}>
      <p className="section-kicker">Contact CardSurvive</p>
      <h2 className="display-title mt-4 text-3xl text-black md:text-4xl">Tell us what you need</h2>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-black/72 md:text-base">
        Use this form for product fit questions, wholesale enquiries, and order support.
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
            <option value="fit">Product fit question</option>
            <option value="order">Order support</option>
            <option value="wholesale">Wholesale enquiry</option>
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
            placeholder="Slab type (optional)"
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
            placeholder="Tell CardSurvive what you need. Use this for product questions, wholesale interest, or launch support."
            className="w-full resize-none bg-transparent text-sm text-black outline-none placeholder:text-black/50"
            required
          />
        </div>
      </div>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="min-h-12 w-full rounded-full bg-[var(--brand-primary)] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 sm:w-auto"
        >
          Send message
        </button>
        <p className="text-xs uppercase tracking-[0.22em] text-black/55">Target response: within 1 business day</p>
      </div>
      <p className="mt-4 text-sm leading-6 text-black/65">
        {status === "success"
          ? "Thanks, your message has been received. Our team will reply by email soon."
          : "This form is currently configured as a front-end capture flow and can be connected to your preferred backend service."}
      </p>
    </form>
  );
}