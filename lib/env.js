// Validates environment variables at build/start. All variables are optional,
// but if provided they must be valid — a bad value fails fast instead of shipping broken SEO URLs.
function fail(fn, name, value, reason) {
  throw new Error(`[env:${fn}] Invalid ${name}="${value}": ${reason}`);
}

export function getSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) {
    try {
      const u = new URL(explicit);
      if (u.protocol !== "https:" && u.hostname !== "localhost") {
        fail("getSiteUrl", "NEXT_PUBLIC_SITE_URL", explicit, "must use https");
      }
      return u.origin;
    } catch (err) {
      if (err.message.startsWith("[env:")) throw err;
      fail("getSiteUrl", "NEXT_PUBLIC_SITE_URL", explicit, "not a valid URL");
    }
  }
  // Vercel sets this automatically for production deployments.
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export function validateEnv() {
  const url = getSiteUrl();
  getIndexNowKey();
  if (process.env.VERCEL_ENV === "production" && !process.env.CRON_SECRET) {
    console.warn("[env:validateEnv] CRON_SECRET is not set: the daily SEO agent will refuse to run.");
  }
  return { siteUrl: url };
}

// Optional IndexNow key (8–128 chars: letters, digits, dashes). Invalid values fail loudly.
export function getIndexNowKey() {
  const key = process.env.INDEXNOW_KEY;
  if (!key) return null;
  if (!/^[a-zA-Z0-9-]{8,128}$/.test(key)) fail("getIndexNowKey", "INDEXNOW_KEY", "[hidden]", "must be 8-128 letters, digits or dashes");
  return key;
}

// Optional search-console verification codes.
export function getVerification() {
  const v = {};
  if (process.env.GOOGLE_SITE_VERIFICATION) v.google = process.env.GOOGLE_SITE_VERIFICATION;
  if (process.env.BING_SITE_VERIFICATION) v.other = { "msvalidate.01": process.env.BING_SITE_VERIFICATION };
  return v;
}
