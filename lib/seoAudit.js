import { seo } from "./seo.js";
import { site } from "./site.js";

const UA = "LoseWeightToday-SEO-Agent/1.0";

async function get(url, timeoutMs = 15000) {
  const started = Date.now();
  const res = await fetch(url, { headers: { "User-Agent": UA }, redirect: "follow", signal: AbortSignal.timeout(timeoutMs), cache: "no-store" });
  const body = await res.text();
  return { res, body, ms: Date.now() - started };
}

const meta = (html, attr, name) => {
  const re = new RegExp(`<meta[^>]+${attr}="${name}"[^>]*content="([^"]*)"|<meta[^>]+content="([^"]*)"[^>]*${attr}="${name}"`, "i");
  const m = html.match(re);
  return m ? (m[1] ?? m[2]) : null;
};

// Audits the live page like a crawler would and returns pass/fail checks.
export async function runSeoAudit(siteUrl) {
  const checks = [];
  const add = (id, ok, detail) => checks.push({ id, ok, detail });

  let html = "";
  try {
    const { res, body, ms } = await get(`${siteUrl}/`);
    html = body;
    add("page_status_200", res.status === 200, `status ${res.status}`);
    add("page_fast", ms < 2500, `${ms} ms`);
    const xRobots = res.headers.get("x-robots-tag") || "";
    add("not_noindex_header", !/noindex/i.test(xRobots), xRobots || "none");
  } catch (err) {
    add("page_reachable", false, `runSeoAudit fetch ${siteUrl}/ failed: ${err.message}`);
    return { checks, ok: false };
  }

  const title = (html.match(/<title[^>]*>([^<]*)<\/title>/i) || [])[1] || "";
  const { titleMin, titleMax, descMin, descMax } = seo.limits;
  add("title_length", title.length >= titleMin && title.length <= titleMax, `${title.length} chars: "${title}"`);
  const desc = meta(html, "name", "description") || "";
  add("description_length", desc.length >= descMin && desc.length <= descMax, `${desc.length} chars`);
  add("no_meta_noindex", !/noindex/i.test(meta(html, "name", "robots") || ""), meta(html, "name", "robots") || "none");
  const canonical = (html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i) || [])[1];
  add("canonical_present", !!canonical && canonical.startsWith(siteUrl), canonical || "missing");
  add("og_image_present", !!meta(html, "property", "og:image"), meta(html, "property", "og:image") || "missing");
  const h1s = (html.match(/<h1[\s>]/gi) || []).length;
  add("single_h1", h1s === 1, `${h1s} h1 tags`);
  const imgs = html.match(/<img\b[^>]*>/gi) || [];
  const noAlt = imgs.filter((t) => !/\balt=/i.test(t)).length;
  add("images_have_alt", noAlt === 0, `${noAlt} of ${imgs.length} images missing alt`);
  add("lang_attribute", /<html[^>]+lang="en/i.test(html), "html lang");

  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  let ldOk = ld.length > 0;
  for (const m of ld) {
    try { JSON.parse(m[1]); } catch { ldOk = false; }
  }
  add("structured_data_valid_json", ldOk, `${ld.length} JSON-LD blocks`);

  try {
    const r = await get(`${siteUrl}/robots.txt`);
    add("robots_txt", r.res.status === 200 && /sitemap:/i.test(r.body) && !/Disallow:\s*\/\s*$/im.test(r.body), `status ${r.res.status}`);
  } catch (err) {
    add("robots_txt", false, err.message);
  }

  let lastmod = null;
  try {
    const r = await get(`${siteUrl}/sitemap.xml`);
    lastmod = (r.body.match(/<lastmod>([^<]+)<\/lastmod>/i) || [])[1] || null;
    add("sitemap_xml", r.res.status === 200 && r.body.includes("<urlset"), `status ${r.res.status}, lastmod ${lastmod}`);
  } catch (err) {
    add("sitemap_xml", false, err.message);
  }

  try {
    const r = await get(site.shopUrl);
    add("shop_link_alive", r.res.status === 200, `status ${r.res.status}`);
  } catch (err) {
    add("shop_link_alive", false, err.message);
  }

  return { checks, ok: checks.every((c) => c.ok), lastmod };
}

// IndexNow notifies Bing, Yandex, Seznam, Naver and others that URLs changed.
export async function pingIndexNow(siteUrl, key, urls) {
  const host = new URL(siteUrl).host;
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8", "User-Agent": UA },
    body: JSON.stringify({ host, key, keyLocation: `${siteUrl}/indexnow.txt`, urlList: urls }),
    signal: AbortSignal.timeout(15000),
  });
  return { status: res.status, ok: res.status === 200 || res.status === 202 };
}
