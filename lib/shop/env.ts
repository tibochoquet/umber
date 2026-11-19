/**
 * Every environment variable the shop needs, read in one place so a
 * missing one fails with a sentence instead of `undefined` three calls
 * deeper. Nothing here is ever sent to the browser: none of these names
 * begin with NEXT_PUBLIC_.
 */
function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `Missing environment variable ${name}. See README.md ("Shop: wat je zelf moet zetten") for what it is and where to get it.`,
    );
  }
  return value;
}

export const env = {
  stripeSecretKey: () => required("STRIPE_SECRET_KEY"),
  stripeWebhookSecret: () => required("STRIPE_WEBHOOK_SECRET"),
  /** Signs download links. Any long random string; rotating it
   *  invalidates every outstanding link, which is the point. */
  downloadSecret: () => required("DOWNLOAD_SECRET"),
  blobToken: () => required("BLOB_READ_WRITE_TOKEN"),
  resendKey: () => required("RESEND_API_KEY"),
  /** The From: address. Must be on a domain verified in Resend. */
  mailFrom: () => process.env.SHOP_MAIL_FROM ?? "Umber <boeken@umberstudio.nl>",
  /** Where the per-sale notification goes. */
  ownerEmail: () => process.env.SHOP_OWNER_EMAIL ?? "tibo@umberstudio.nl",
  /** Stamping the buyer's address into the PDF footer is off by default:
   *  it means the whole 8MB file passes through the function instead of
   *  streaming. Turn it on with SHOP_STAMP_PDF=1 once the rest works. */
  stampPdf: () => process.env.SHOP_STAMP_PDF === "1",
};
