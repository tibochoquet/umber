/**
 * A deliberately small rate limiter for the "Link kwijt?" form.
 *
 * It lives in the lambda's memory, which on Vercel means it is per
 * instance and resets on a cold start — so it is a speed bump against
 * someone hammering the form, not a security control. The real
 * protection is that the endpoint only ever mails the address on the
 * order and always answers the same way, so there is nothing to learn
 * by calling it repeatedly.
 */
const hits = new Map<string, number[]>();

export function tooMany(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);

  // Keep the map from growing without bound on a long-lived instance.
  if (hits.size > 500) {
    for (const [k, times] of hits) {
      if (times.every((t) => now - t >= windowMs)) hits.delete(k);
    }
  }
  return recent.length > limit;
}
