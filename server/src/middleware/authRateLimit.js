// BUG FIX SV-012: Basic per-IP auth throttling. Use a shared store for multi-instance deployments.
const buckets = new Map();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 10;
export function authRateLimit(req, res, next) {
  const now = Date.now();
  const key = req.ip || req.socket.remoteAddress || "unknown";
  for (const [client, bucket] of buckets) if (now - bucket.startedAt >= WINDOW_MS) buckets.delete(client);
  if (buckets.size > 10000) buckets.clear();
  const current = buckets.get(key);
  if (!current || now - current.startedAt >= WINDOW_MS) { buckets.set(key, { startedAt: now, count: 1 }); return next(); }
  current.count += 1;
  if (current.count > MAX_REQUESTS) {
    res.set("Retry-After", String(Math.ceil((WINDOW_MS - (now - current.startedAt)) / 1000)));
    return res.status(429).json({ message: "Too many authentication attempts. Try again later." });
  }
  next();
}
