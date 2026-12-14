import { site } from "@/lib/site";
import { seo } from "@/lib/seo";

export default function manifest() {
  return {
    name: `${site.name} — ${site.distributorName}`,
    short_name: site.name,
    description: seo.description,
    start_url: "/",
    display: "standalone",
    background_color: "#fbf8f2",
    theme_color: "#0f4d33",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
