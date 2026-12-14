import { getSiteUrl, getIndexNowKey } from "@/lib/env";
import { runSeoAudit, pingIndexNow } from "@/lib/seoAudit";
import { sendReport } from "@/lib/mailer";
import { rateLimit, clientIp } from "@/lib/rateLimit";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

// Daily SEO agent (Vercel Cron): audits the live page, tells IndexNow search engines
// about fresh deploys, and emails a report when something is wrong or was submitted.
export async function GET(req) {
  const ip = clientIp(req);
  const rl = rateLimit(`seo-agent:${ip}`, { limit: 5, windowMs: 60_000 });
  if (!rl.ok) return Response.json({ error: "Too many requests" }, { status: 429, headers: { "Retry-After": String(rl.retryAfter) } });

  try {
    const secret = process.env.CRON_SECRET;
    if (!secret) {
      console.error("[seo-agent GET] CRON_SECRET is not set; refusing to run");
      return Response.json({ error: "Agent not configured" }, { status: 503 });
    }
    if (req.headers.get("authorization") !== `Bearer ${secret}`) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const siteUrl = getSiteUrl();
    if (siteUrl.includes("localhost") && process.env.VERCEL) {
      return Response.json({ error: "Site URL resolves to localhost; set NEXT_PUBLIC_SITE_URL" }, { status: 503 });
    }

    const audit = await runSeoAudit(siteUrl);

    // Submit only when the site was deployed in the last 25 hours (sitemap lastmod = build time),
    // as IndexNow asks for changed URLs only.
    let indexNow = { skipped: "no INDEXNOW_KEY" };
    const key = getIndexNowKey();
    if (key) {
      const fresh = audit.lastmod && Date.now() - Date.parse(audit.lastmod) < 25 * 3600 * 1000;
      if (!fresh) indexNow = { skipped: "no deploy in the last 25h" };
      else {
        try {
          indexNow = await pingIndexNow(siteUrl, key, [`${siteUrl}/`]);
        } catch (err) {
          console.error(`[seo-agent pingIndexNow] host=${siteUrl} failed: ${err.message}`);
          indexNow = { ok: false, error: err.message };
        }
      }
    }

    const failed = audit.checks.filter((c) => !c.ok);
    let email = { sent: false, reason: "nothing to report" };
    const indexNowFailed = indexNow.ok === false;
    if (failed.length || indexNow.ok || indexNowFailed) {
      const lines = [
        `SEO agent report for ${siteUrl}`,
        "",
        ...audit.checks.map((c) => `${c.ok ? "PASS" : "FAIL"}  ${c.id} — ${c.detail}`),
        "",
        `IndexNow: ${JSON.stringify(indexNow)}`,
      ];
      email = await sendReport(`${failed.length ? `⚠️ ${failed.length} SEO issue(s)` : "✅ SEO OK, submitted to IndexNow"} — ${new URL(siteUrl).host}`, lines.join("\n"));
    }

    if (failed.length) console.error(`[seo-agent] ${failed.length} failing checks: ${failed.map((c) => c.id).join(", ")}`);
    return Response.json({ siteUrl, ok: audit.ok, checks: audit.checks, indexNow, email });
  } catch (err) {
    console.error(`[seo-agent GET] unexpected failure: ${err.stack || err.message}`);
    return Response.json({ error: "Agent failed" }, { status: 500 });
  }
}
