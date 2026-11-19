import type { Faq as FaqItem } from "../../content/products";

/**
 * Native <details>, so it opens without JavaScript, is keyboard
 * operable for free and is announced correctly by a screen reader. The
 * summary row is 48px tall and the whole row is the target, not just
 * the words.
 */
export default function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-shop-border border-y border-shop-border">
      {items.map((item) => (
        <details key={item.question} className="group">
          <summary className="flex min-h-[3.5rem] cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-[1.125rem] font-semibold text-shop-heading marker:content-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-shop-coral-ink">
            {item.question}
            <span
              aria-hidden="true"
              className="shrink-0 text-2xl leading-none text-shop-muted transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="pb-5 text-shop-body text-shop-muted">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
