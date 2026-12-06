const buckets = new Map();

/**
 * In-memory sliding-window rate limiter middleware with periodic stale-entry pruning.
 */
export function createRateLimiter({ windowMs = 60_000, max = 5 } = {}) {
  return (req, res, next) => {
    const key = req.ip || req.socket?.remoteAddress || "unknown";
    const now = Date.now();

    if (buckets.size > 500) {
      for (const [k, timestamps] of buckets) {
        const fresh = timestamps.filter((ts) => now - ts < windowMs);
        if (fresh.length) buckets.set(k, fresh);
        else buckets.delete(k);
      }
    }

    const history = (buckets.get(key) || []).filter((ts) => now - ts < windowMs);

    if (history.length >= max) {
      return res.status(429).json({
        ok: false,
        error: "Too many requests. Please wait a minute before sending another message."
      });
    }

    history.push(now);
    buckets.set(key, history);
    next();
  };
}
