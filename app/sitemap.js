import { getSiteUrl } from "@/lib/env";

export default function sitemap() {
  return [{ url: `${getSiteUrl()}/`, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
