// Server-only helpers that decide whether a form submission is from a real person.
//
// Layers, cheapest first:
//   1. Method + body size limits
//   2. Honeypot field ("website") that people never see or fill in
//   3. Minimum time on page (bots submit instantly)
//   4. Per-IP rate limit
//   5. Cloudflare Turnstile token, verified with Cloudflare from the server
//
// Bots that trip 2 or 3 get a fake "success" so they don't learn to adapt.

// Cloudflare's documented test keys: always pass. Only used in local dev when
// real keys aren't configured. https://developers.cloudflare.com/turnstile/troubleshooting/testing/
const DEV_TURNSTILE_SECRET = "1x0000000000000000000000000000000AA";

const MIN_FILL_MS = 3000;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;

// In-memory, so it's per server instance. On Vercel this resets on cold
// starts; Turnstile is the real gate, this just blunts bursts.
const hits = new Map();

export function clientIp(req) {
  const fwd = req.headers["x-forwarded-for"];
  if (typeof fwd === "string" && fwd.length) return fwd.split(",")[0].trim();
  return req.socket?.remoteAddress || "unknown";
}

function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (!times.some((t) => now - t < RATE_WINDOW_MS)) hits.delete(key);
    }
  }
  return recent.length > RATE_MAX;
}

async function verifyTurnstile(token, ip) {
  const secret =
    process.env.TURNSTILE_SECRET_KEY ||
    (process.env.NODE_ENV === "development" ? DEV_TURNSTILE_SECRET : null);
  if (!secret) {
    console.error("TURNSTILE_SECRET_KEY is not set; rejecting submission.");
    return false;
  }
  if (!token || typeof token !== "string") return false;

  try {
    const body = new URLSearchParams({ secret, response: token, remoteip: ip });
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
    });
    const data = await r.json();
    return data.success === true;
  } catch (err) {
    console.error("Turnstile verification failed:", err);
    return false;
  }
}

/**
 * Runs every check. Returns one of:
 *   { ok: true }
 *   { ok: false, status, error }   -> send this error to the client
 *   { ok: false, silent: true }    -> looks like a bot; pretend it worked
 */
export async function checkSubmission(req) {
  if (req.method !== "POST") {
    return { ok: false, status: 405, error: "Method not allowed" };
  }
  const body = req.body;
  if (!body || typeof body !== "object") {
    return { ok: false, status: 400, error: "Invalid request" };
  }

  if (body.website) return { ok: false, silent: true };

  const startedAt = Number(body.startedAt);
  if (!startedAt || Date.now() - startedAt < MIN_FILL_MS) {
    return { ok: false, silent: true };
  }

  const ip = clientIp(req);
  if (rateLimited(ip)) {
    return {
      ok: false,
      status: 429,
      error: "Too many messages. Please wait a few minutes and try again.",
    };
  }

  if (!(await verifyTurnstile(body.turnstileToken, ip))) {
    return {
      ok: false,
      status: 400,
      error: "The spam check didn't pass. Please refresh the page and try again.",
    };
  }

  return { ok: true };
}

// ---- field helpers -------------------------------------------------------

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function str(value, max) {
  if (typeof value !== "string") return "";
  return value.replace(/\r\n/g, "\n").trim().slice(0, max);
}

export function oneLine(value, max) {
  return str(value, max).replace(/[\r\n]+/g, " ");
}

export function isEmail(value) {
  return value.length <= 254 && EMAIL_RE.test(value);
}

export function linkCount(text) {
  return (text.match(/https?:\/\/|www\./gi) || []).length;
}

// Shared by both routes: run the checks and answer the request if they fail.
// Returns true when the handler should continue.
export async function guard(req, res) {
  const result = await checkSubmission(req);
  if (result.ok) return true;
  if (result.silent) {
    res.status(200).json({ ok: true });
  } else {
    if (result.status === 405) res.setHeader("Allow", "POST");
    res.status(result.status).json({ ok: false, error: result.error });
  }
  return false;
}
