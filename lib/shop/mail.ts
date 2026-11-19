import { Resend } from "resend";
import { env } from "./env";
import { DOWNLOAD_TTL_DAYS } from "./tokens";

let client: Resend | null = null;
function resend(): Resend {
  if (!client) client = new Resend(env.resendKey());
  return client;
}

// Plain, wide, large type. The person opening this is the same person
// the book is written for, so the mail is set at 18px with a 48px-tall
// button and no clever layout that might collapse in an old client.
function buyerHtml(opts: { title: string; downloadUrl: string; supportEmail: string }): string {
  return `<!doctype html>
<html lang="nl"><body style="margin:0;background:#fdfaf3;padding:32px 16px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:#13303d">
  <div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e2d9c9;padding:32px">
    <h1 style="margin:0 0 20px;font-size:26px;line-height:1.25;color:#0b4f6c">Je boek staat klaar</h1>
    <p style="margin:0 0 20px;font-size:18px;line-height:1.6">Bedankt voor je bestelling van <strong>${opts.title}</strong>. Klik op de knop hieronder om het boek te downloaden.</p>
    <p style="margin:0 0 28px">
      <a href="${opts.downloadUrl}" style="display:inline-block;background:#0b4f6c;color:#ffffff;font-size:18px;line-height:1;padding:16px 28px;text-decoration:none;font-weight:600">Download het boek (PDF)</a>
    </p>
    <p style="margin:0 0 20px;font-size:18px;line-height:1.6">Deze link blijft ${DOWNLOAD_TTL_DAYS} dagen werken, dus je kunt het boek later nog een keer ophalen. Bewaar deze mail.</p>
    <p style="margin:0 0 20px;font-size:18px;line-height:1.6">Lukt het downloaden niet, of werkt de knop niet? Kopieer dan deze link in je browser:</p>
    <p style="margin:0 0 28px;font-size:15px;line-height:1.5;word-break:break-all;color:#3f5a66">${opts.downloadUrl}</p>
    <p style="margin:0;font-size:18px;line-height:1.6">Een vraag, of lukt iets niet? Mail me gewoon terug op <a href="mailto:${opts.supportEmail}" style="color:#0b4f6c">${opts.supportEmail}</a>.</p>
  </div>
  <p style="max-width:560px;margin:16px auto 0;font-size:13px;line-height:1.5;color:#3f5a66">Umber Studio · Zwembadweg 29, 5491 TE Sint-Oedenrode · KVK 99864819 · BTW NL004426224B17</p>
</body></html>`;
}

function buyerText(opts: { title: string; downloadUrl: string; supportEmail: string }): string {
  return [
    "Je boek staat klaar",
    "",
    `Bedankt voor je bestelling van ${opts.title}.`,
    "",
    "Download het boek hier:",
    opts.downloadUrl,
    "",
    `Deze link blijft ${DOWNLOAD_TTL_DAYS} dagen werken. Bewaar deze mail.`,
    "",
    `Een vraag, of lukt iets niet? Mail me op ${opts.supportEmail}.`,
    "",
    "Umber Studio · Zwembadweg 29, 5491 TE Sint-Oedenrode · KVK 99864819 · BTW NL004426224B17",
  ].join("\n");
}

export async function sendBuyerEmail(opts: {
  to: string[];
  title: string;
  downloadUrl: string;
  subjectPrefix?: string;
  /**
   * Same key, same mail, once. Resend keeps a sent message under this
   * key and replays it instead of sending again, which is the only
   * guarantee that survives a webhook retry arriving before the ledger
   * can be read back. The caller passes something per order; "Link
   * kwijt?" passes nothing, because asking twice there means wanting a
   * second mail.
   */
  idempotencyKey?: string;
}): Promise<void> {
  const supportEmail = env.ownerEmail();
  const { error } = await resend().emails.send({
    from: env.mailFrom(),
    to: opts.to,
    replyTo: supportEmail,
    subject: `${opts.subjectPrefix ?? ""}${opts.title} — je download staat klaar`,
    html: buyerHtml({ title: opts.title, downloadUrl: opts.downloadUrl, supportEmail }),
    text: buyerText({ title: opts.title, downloadUrl: opts.downloadUrl, supportEmail }),
  }, opts.idempotencyKey ? { idempotencyKey: opts.idempotencyKey } : undefined);

  // The Resend SDK reports a refusal in its return value instead of
  // throwing, so without this a rejected mail — an unverified domain, a
  // bad key, a rate limit — would look exactly like a delivered one and
  // the webhook would mark the order done with nothing sent. Throwing
  // puts it back in the caller's hands: the webhook answers 500, Stripe
  // retries, and the retry sends the mail that never went out.
  if (error) throw new Error(`Resend weigerde de mail aan de koper: ${error.name} — ${error.message}`);
}

export async function sendOwnerNotification(opts: {
  title: string;
  email: string;
  giftEmail: string | null;
  amountLabel: string;
  sessionId: string;
}): Promise<void> {
  const lines = [
    `Verkocht: ${opts.title}`,
    `Bedrag: ${opts.amountLabel}`,
    `Koper: ${opts.email}`,
    opts.giftEmail ? `Cadeau voor: ${opts.giftEmail}` : null,
    `Stripe-sessie: ${opts.sessionId}`,
  ].filter(Boolean) as string[];

  const { error } = await resend().emails.send({
    from: env.mailFrom(),
    to: [env.ownerEmail()],
    subject: `Verkocht: ${opts.title} (${opts.amountLabel})`,
    text: lines.join("\n"),
  }, { idempotencyKey: `verkoop-${opts.sessionId}` });

  if (error) throw new Error(`Resend weigerde de verkoopmelding: ${error.name} — ${error.message}`);
}
