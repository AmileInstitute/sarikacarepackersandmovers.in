"use client";

import { ArrowRight, Check } from "lucide-react";
import { useState, type FormEvent } from "react";
import { whatsappLink } from "@/content/site";

const moveTypes = [
  "Local household shifting",
  "Intercity household shifting",
  "Office / shop shifting",
  "Car transport",
  "Bike transport",
  "Tempo / truck hire",
  "Part load (a few items)",
  "Full truck load",
];

const field =
  "peer h-12 w-full rounded-xl border border-white/25 bg-white/10 px-4 text-[14px] text-white outline-none backdrop-blur-sm transition-all duration-300 placeholder:text-white/55 hover:border-white/45 focus:border-white focus:bg-white/15";

/**
 * TODO(backend): for now the form hands the details to WhatsApp. Swap for a
 * server action or CRM webhook once Sarika Care's lead inbox is decided.
 */
export function QuoteForm() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const text = [
      "Hi Sarika Care, I need a moving quote.",
      `Name: ${d.get("name")}`,
      `Mobile: ${d.get("phone")}`,
      `From: ${d.get("from")}`,
      `To: ${d.get("to")}`,
      `Moving: ${d.get("type")}`,
      d.get("date") ? `Date: ${d.get("date")}` : "",
      d.get("notes") ? `Notes: ${d.get("notes")}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(whatsappLink(text), "_blank", "noopener");
    setSent(true);
  };

  if (sent) {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center text-center text-white">
        <span className="grid size-16 place-items-center rounded-full bg-white text-ink">
          <Check className="size-7" strokeWidth={2.5} />
        </span>
        <p className="mt-5 text-2xl font-medium">Thank you!</p>
        <p className="mt-2 max-w-xs text-[14.5px] text-white/80">
          Your details are ready in WhatsApp. Send the message and our team will reply with your quote.
        </p>
        <button type="button" onClick={() => setSent(false)} className="btn btn-glass mt-6">
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3.5 sm:grid-cols-2">
      <label className="grid gap-1.5 text-[12.5px] font-medium text-white/80">
        Your name
        <input name="name" required autoComplete="name" placeholder="Full name" className={field} />
      </label>
      <label className="grid gap-1.5 text-[12.5px] font-medium text-white/80">
        Mobile number
        <input
          name="phone"
          required
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          pattern="[0-9+\s\-]{10,15}"
          placeholder="10-digit mobile"
          className={field}
        />
      </label>
      <label className="grid gap-1.5 text-[12.5px] font-medium text-white/80">
        Pickup from
        <input name="from" required placeholder="Area, city" className={field} />
      </label>
      <label className="grid gap-1.5 text-[12.5px] font-medium text-white/80">
        Deliver to
        <input name="to" required placeholder="Area, city" className={field} />
      </label>
      <label className="grid gap-1.5 text-[12.5px] font-medium text-white/80">
        What are you moving?
        <select name="type" required defaultValue="" className={`${field} appearance-none [&>option]:text-ink`}>
          <option value="" disabled>
            Choose one
          </option>
          {moveTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className="grid gap-1.5 text-[12.5px] font-medium text-white/80">
        Moving date
        <input name="date" type="date" className={`${field} [color-scheme:dark]`} />
      </label>
      <label className="grid gap-1.5 text-[12.5px] font-medium text-white/80 sm:col-span-2">
        Anything else? <span className="sr-only">(optional)</span>
        <textarea
          name="notes"
          rows={3}
          placeholder="Floors, lift, fragile items… (optional)"
          className={`${field} h-auto resize-none py-3`}
        />
      </label>
      <div className="mt-1 flex flex-wrap items-center justify-between gap-3 sm:col-span-2">
        <p className="text-xs text-white/60">Free quote · No obligation</p>
        <button type="submit" className="btn btn-white h-12 px-6">
          Get my free quote <ArrowRight className="size-4" />
        </button>
      </div>
    </form>
  );
}
