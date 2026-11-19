"use client";

import { useState } from "react";
import { formatPrice } from "../../lib/shop/pricing";

/**
 * Sends the slug and nothing else. The amount is decided on the server
 * at the moment the session is made, so the figure in this button is
 * only ever a label — changing it in the browser changes nothing.
 */
export default function BuyButton({
  slug,
  cents,
  className = "",
  label = "Koop het boek",
}: {
  slug: string;
  cents: number;
  className?: string;
  label?: string;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function buy() {
    setBusy(true);
    setError(null);
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ slug }),
      });
      const data = (await response.json()) as { url?: string; error?: string };
      if (data.url) {
        window.location.href = data.url;
        return;
      }
      setError(data.error ?? "Afrekenen lukt nu niet.");
    } catch {
      setError("Afrekenen lukt nu niet. Controleer je internet en probeer het nog eens.");
    }
    setBusy(false);
  }

  return (
    <div className={className}>
      <button
        type="button"
        onClick={buy}
        disabled={busy}
        className="flex min-h-[3.5rem] w-full items-center justify-center bg-shop-heading px-7 text-center text-[1.125rem] font-semibold text-white transition-colors hover:bg-shop-ink focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-shop-coral-ink disabled:opacity-70 sm:w-auto"
      >
        {busy ? "Een moment…" : `${label} — ${formatPrice(cents)}`}
      </button>
      {error && (
        <p role="alert" className="mt-3 text-shop-small text-shop-coral-ink">
          {error}
        </p>
      )}
    </div>
  );
}
