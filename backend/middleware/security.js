const stores = new Map();

export function securityHeaders(request, response, next) {
  response.set({
    'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
    'Cross-Origin-Opener-Policy': 'same-origin',
    'Cross-Origin-Resource-Policy': 'same-site',
    'Referrer-Policy': 'no-referrer',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'X-Permitted-Cross-Domain-Policies': 'none',
  });
  next();
}

export const rateLimit = ({ windowMs, max }) => (request, response, next) => {
  const key = `${request.ip}:${request.baseUrl}`;
  const now = Date.now();
  const entry = stores.get(key);
  const current = !entry || entry.resetAt <= now ? { count: 0, resetAt: now + windowMs } : entry;
  current.count += 1;
  stores.set(key, current);
  response.set('RateLimit-Limit', String(max));
  response.set('RateLimit-Remaining', String(Math.max(0, max - current.count)));
  if (current.count > max) {
    return response.status(429).json({ message: 'Too many requests. Please try again shortly.' });
  }
  next();
};

export const authRateLimit = rateLimit({ windowMs: 15 * 60_000, max: 20 });
