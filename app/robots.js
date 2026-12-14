import { getSiteUrl } from "@/lib/env";

export default function robots() {
  const url = getSiteUrl();
  return { rules: [{ userAgent: "*", allow: "/" }], sitemap: `${url}/sitemap.xml`, host: url };
}
