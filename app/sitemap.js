import { getSiteUrl } from "@/lib/env";

// lastModified is the build time, so each deploy tells crawlers (and the SEO agent) the page changed.
export default function sitemap() {
  const url = getSiteUrl();
  return [{ url: `${url}/`, lastModified: new Date(), changeFrequency: "weekly", priority: 1, images: [`${url}/ariel.webp`] }];
}
