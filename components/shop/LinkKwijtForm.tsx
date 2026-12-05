"use client";

import { useState } from "react";
import { shopUi } from "../../lib/data/ui-shop";
import type { Locale } from "../../lib/i18n";

export default function LinkKwijtForm({ lang }: { lang: Locale }) {
  const copy = shopUi[lang].lost;
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setState("sending");
    try {
      const response = await fetch("/api/link-opnieuw", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await response.json()) as { message?: string; error?: string };
      if (response.ok && data.message) {
        setMessage(data.message);
        setState("done");
      } else {
        setMessage(data.error ?? data.message ?? copy.failed);
        setState("error");
      }
    } catch {
      setMessage(copy.failedNetwork);
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <p role="status" className="border-l-4 border-shop-yellow bg-shop-surface p-5 text-shop-body text-shop-ink">
        {message}
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="max-w-md">
      <label htmlFor="email" className="block text-[1.125rem] font-semibold text-shop-ink">
        Je e-mailadres
      </label>
      <input
        id="email"
        name="email"
        type="email"
        required
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="naam@voorbeeld.nl"
        className="mt-2 block min-h-[3.5rem] w-full border border-shop-border bg-white px-4 text-[1.125rem] text-shop-ink placeholder:text-shop-muted/70 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-shop-coral-ink"
      />
      <button
        type="submit"
        disabled={state === "sending"}
        className="mt-5 flex min-h-[3.5rem] w-full items-center justify-center bg-shop-heading px-7 text-[1.125rem] font-semibold text-shop-contrast transition-colors hover:bg-shop-ink focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-shop-coral-ink disabled:opacity-70 sm:w-auto"
      >
        {state === "sending" ? copy.busy : copy.button}
      </button>
      {state === "error" && (
        <p role="alert" className="mt-4 text-shop-body text-shop-coral-ink">
          {message}
        </p>
      )}
    </form>
  );
}
