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
  return { siteUrl: url };
}
