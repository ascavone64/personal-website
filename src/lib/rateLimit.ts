const WINDOW_MS = 60 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 30;

const hits = new Map<string, { count: number; resetAt: number }>();

/**
 * Best-effort per-IP rate limit. State lives in memory, so it resets on cold
 * start and isn't shared across serverless instances — it caps a single
 * runaway client on one warm instance, not a hard global ceiling. Good
 * enough alongside the max_tokens cap for a low-traffic personal site; swap
 * for Upstash Redis (or similar) if traffic grows enough to need a real cap.
 *
 * Disabled outside production. Local requests carry no x-forwarded-for, so
 * every caller — the browser, curl, test scripts — lands in one shared
 * "unknown" bucket and 30 requests of ordinary testing locks the chatbot out
 * for an hour. In production each visitor gets their own bucket.
 */
export function checkRateLimit(key: string): { allowed: boolean; retryAfterSeconds?: number } {
  if (process.env.NODE_ENV !== "production") return { allowed: true };

  const now = Date.now();
  const entry = hits.get(key);

  if (!entry || now > entry.resetAt) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true };
  }

  if (entry.count >= MAX_REQUESTS_PER_WINDOW) {
    return { allowed: false, retryAfterSeconds: Math.ceil((entry.resetAt - now) / 1000) };
  }

  entry.count += 1;
  return { allowed: true };
}
