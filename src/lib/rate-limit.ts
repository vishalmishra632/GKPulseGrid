/**
 * Basic in-memory sliding-window rate limiter. Good enough to blunt casual abuse
 * of the contact endpoint. It is per-instance only — on serverless the counters
 * reset when an instance recycles, so for hard guarantees move this to a shared
 * store (Upstash Redis, Vercel KV). Kept deliberately small and dependency-free.
 */
const defaultWindowMs = 60_000;
const defaultMaxHits = 5;

const hitTimestampsByKey = new Map<string, number[]>();

export type RateLimitResult = { allowed: boolean; remaining: number; retryAfterSeconds: number };

/** Records a hit for `key` and reports whether it is within the allowed rate. */
export function rateLimit(
  key: string,
  options?: { windowMs?: number; maxHits?: number },
): RateLimitResult {
  const windowMs = options?.windowMs ?? defaultWindowMs;
  const maxHits = options?.maxHits ?? defaultMaxHits;
  const now = Date.now();
  const windowStart = now - windowMs;

  const recentHits = (hitTimestampsByKey.get(key) ?? []).filter((at) => at > windowStart);

  if (recentHits.length >= maxHits) {
    const retryAfterSeconds = Math.ceil((recentHits[0] + windowMs - now) / 1000);
    hitTimestampsByKey.set(key, recentHits);
    return { allowed: false, remaining: 0, retryAfterSeconds };
  }

  recentHits.push(now);
  hitTimestampsByKey.set(key, recentHits);
  return { allowed: true, remaining: maxHits - recentHits.length, retryAfterSeconds: 0 };
}

/** Best-effort client IP from proxy headers, falling back to a shared bucket. */
export function clientIpFrom(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return headers.get("x-real-ip")?.trim() || "unknown";
}
