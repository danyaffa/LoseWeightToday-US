import { getSiteUrl } from "@/lib/env";
import { site } from "@/lib/site";
import { seo } from "@/lib/seo";

export const dynamic = "force-static";

// llms.txt (llmstxt.org): a plain-text summary that AI assistants can read quickly.
export function GET() {
  try {
    const url = getSiteUrl();
    const body = `# ${site.name} — ${site.distributorName}, ${site.distributorTitle}

> ${seo.description}

${site.distributorName} is a ${site.distributorTitle} serving customers in the United States. This website is operated by an independent distributor and is not an official Herbalife website. The distributor may earn a commission on purchases made through the shop link.

## Main pages
- [Landing page](${url}/): Everyday protein ideas, a short Herbalife video about protein, recipes and FAQs
- [Ariel's Herbalife shop](${site.shopUrl}): Browse and order Herbalife products in the US (orders are processed by Herbalife)
- [Herbalife articles & recipes](https://weight-loss-shakes.herbalife.com/en-us/achieve-your-goals/healthy-weight): Healthy weight articles, shake and oat recipes
- [Video: ${site.videoTitle}](https://www.youtube.com/watch?v=${site.youtubeId})
- [FAQ](${url}/#faq): Results, safety, ingredients, cost and support

## Contact
- Phone / text: ${site.phoneDisplay}
- Email: ${site.email}

## Important notes
- Herbalife products are foods and dietary supplements, not medications. They are not a substitute for any medication, including GLP-1 medications.
- People taking a GLP-1 or any other medication, or with a medical condition, should ask their healthcare provider before changing their diet.
- Results vary. No specific weight-loss results or income are promised.
`;
    return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
  } catch (err) {
    console.error(`[llms.txt GET] failed to build summary: ${err.message}`);
    return new Response("Server error", { status: 500 });
  }
}
