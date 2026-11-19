import Stripe from "stripe";
import { env } from "./env";

let client: Stripe | null = null;

/** One client per lambda, created on first use rather than at import —
 *  importing this file must not throw just because a key is unset. */
export function stripe(): Stripe {
  if (!client) client = new Stripe(env.stripeSecretKey());
  return client;
}
