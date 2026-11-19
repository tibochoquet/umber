// Puts the book in the private blob store. Run once per new version of
// the PDF, from a machine that has BLOB_READ_WRITE_TOKEN set:
//
//   node --env-file=.env.local scripts/shop/upload-book.mjs \
//     private/book/gewoon-beginnen-met-ai.pdf boeken/gewoon-beginnen-met-ai.pdf
//
// The key (second argument) must match `fileKey` in content/products.ts.
// access: "private" is the whole point — the file gets no public URL, so
// the only way to it is /api/download, which checks the signature and
// asks Stripe whether the order was paid.
import fs from "node:fs";
import { put } from "@vercel/blob";

const [src, key] = process.argv.slice(2);
if (!src || !key) throw new Error("usage: upload-book.mjs <file> <blob-key>");

const token = process.env.BLOB_READ_WRITE_TOKEN;
if (!token || token.includes("placeholder")) {
  throw new Error("BLOB_READ_WRITE_TOKEN is not set to a real token.");
}

const body = fs.readFileSync(src);
const result = await put(key, body, {
  access: "private",
  token,
  contentType: "application/pdf",
  addRandomSuffix: false,
  allowOverwrite: true,
});

console.log(`uploaded ${(body.length / 1048576).toFixed(2)}MB to ${result.pathname} (private)`);
