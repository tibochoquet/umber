import { NextResponse } from "next/server";
import { getProduct } from "../../../../content/products";
import { env } from "../../../../lib/shop/env";
import { readProductBytes, readProductFile } from "../../../../lib/shop/storage";
import { stripe } from "../../../../lib/shop/stripe";
import { readDownloadToken } from "../../../../lib/shop/tokens";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Hands over the file.
 *
 * Two things have to hold: the link has to carry a valid signature (so
 * it came from us and has not expired), and Stripe has to still say the
 * session behind it was paid. The signature alone is not enough — a
 * refunded or disputed order should stop working, and asking Stripe is
 * what makes that true without any state of our own.
 *
 * The file itself is streamed out of the private blob store. It has no
 * public URL at any point, so there is nothing to share but this signed
 * link, which expires.
 */
export async function GET(_request: Request, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;

  const claim = readDownloadToken(token);
  if (!claim) {
    return fail("Deze link werkt niet meer.", 403);
  }

  const product = getProduct(claim.p);
  if (!product) return fail("Dit product bestaat niet meer.", 404);

  let paidEmail: string | null = null;
  try {
    const session = await stripe().checkout.sessions.retrieve(claim.s);
    if (session.payment_status !== "paid") return fail("Deze bestelling is niet betaald.", 403);
    paidEmail = session.customer_details?.email ?? null;
  } catch (error) {
    console.error("[download] could not verify session", claim.s, error);
    return fail("We konden je bestelling even niet controleren. Probeer het zo nog eens.", 502);
  }

  const headers = new Headers({
    "content-type": "application/pdf",
    "content-disposition": `attachment; filename="${product.downloadFilename}"`,
    // A paid file must never sit in a shared cache.
    "cache-control": "private, no-store",
  });

  try {
    // Stamping puts the buyer's address in the footer of every page. It
    // means holding the whole file in memory, so it stays behind a flag.
    if (env.stampPdf() && paidEmail) {
      const bytes = await readProductBytes(product.fileKey);
      if (!bytes) return fail("Het bestand staat er nog niet. Mail me even.", 503);
      const stamped = await stampEmail(bytes, paidEmail);
      headers.set("content-length", String(stamped.byteLength));
      return new NextResponse(stamped as unknown as BodyInit, { headers });
    }

    const file = await readProductFile(product.fileKey);
    if (!file) return fail("Het bestand staat er nog niet. Mail me even.", 503);
    headers.set("content-length", String(file.size));
    return new NextResponse(file.stream as unknown as BodyInit, { headers });
  } catch (error) {
    console.error("[download] could not read file", product.fileKey, error);
    return fail("Downloaden lukt nu niet. Probeer het zo nog eens.", 500);
  }
}

/** A plain readable page rather than raw JSON — the person hitting a
 *  dead link is a reader, not an API client. */
function fail(message: string, status: number) {
  const body = `<!doctype html><html lang="nl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>Link werkt niet — Umber</title></head>
<body style="margin:0;background:#fdfaf3;color:#13303d;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;padding:48px 20px">
<div style="max-width:40rem;margin:0 auto">
<h1 style="font-size:28px;line-height:1.25;color:#0b4f6c;margin:0 0 16px">Deze link werkt niet</h1>
<p style="font-size:18px;line-height:1.6;margin:0 0 20px">${message}</p>
<p style="font-size:18px;line-height:1.6;margin:0"><a href="/shop/link-kwijt" style="color:#0b4f6c">Vraag een nieuwe link aan</a> met het e-mailadres waarmee je hebt besteld.</p>
</div></body></html>`;
  return new NextResponse(body, { status, headers: { "content-type": "text/html; charset=utf-8" } });
}

/** Small grey line in the page footer. Not DRM: a reminder that this
 *  copy is traceable, which is all it is meant to be. */
async function stampEmail(bytes: Uint8Array, email: string): Promise<Uint8Array> {
  const { PDFDocument, StandardFonts, rgb } = await import("pdf-lib");
  const doc = await PDFDocument.load(bytes);
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const text = `Persoonlijke uitgave voor ${email}`;
  const size = 6.5;
  for (const page of doc.getPages()) {
    page.drawText(text, {
      x: page.getSize().width - font.widthOfTextAtSize(text, size) - 24,
      y: 10,
      size,
      font,
      color: rgb(0.62, 0.62, 0.62),
    });
  }
  return doc.save();
}
