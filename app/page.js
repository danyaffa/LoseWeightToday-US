import { site } from "@/lib/site";
import { getSiteUrl } from "@/lib/env";
import VideoEmbed from "./components/VideoEmbed";
import ShakeArt from "./components/ShakeArt";

const shop = { href: site.shopUrl, target: "_blank", rel: "noopener noreferrer" };

const whyProtein = [
  {
    t: "Protein supports muscle",
    d: "Protein contributes to the maintenance of muscle mass.* That matters when you eat less food overall.",
  },
  {
    t: "Small meals, big nutrition",
    d: "When portions get smaller, every bite counts. A balanced shake packs protein, vitamins and minerals into one easy meal.",
  },
  {
    t: "Easy on busy days",
    d: "Ready in minutes and simple to take with you — helpful when your appetite or routine changes.",
  },
];

const sevenWays = [
  ["Shake", "Blend with milk or a plant-based drink and fruit."],
  ["Pancakes", "Mix into batter for a protein-rich breakfast."],
  ["Waffles", "Crisp, golden and family-friendly."],
  ["Muffin", "A quick mug muffin in the microwave."],
  ["Energy Bites", "No-bake bites with oats and nut butter."],
  ["Shake Bowl", "Thick, spoonable and topped with fruit."],
  ["Oats", "Stir into overnight or warm oats."],
];

const products = [
  ["Formula 1 Healthy Meal Nutritional Shake Mix", "A balanced meal-replacement shake with protein, fiber, vitamins and minerals."],
  ["Protein Drink Mix", "Add extra protein to your shake or enjoy it on its own."],
  ["Personalized Protein Powder", "Stir into shakes, oats or recipes to boost protein."],
  ["GLP-1 Nutrition Companion", "Herbalife product combos designed for people on GLP-1 and other weight-loss medications — ask Ariel which fits you."],
];

const faqs = [
  [
    "Is this the official Herbalife website?",
    `No. This page is operated by ${site.distributorName}, an independent Herbalife distributor. Orders placed through the shop link are processed and shipped by Herbalife.`,
  ],
  [
    "I take a GLP-1 medication. Can I use Herbalife products?",
    "Herbalife products are foods and dietary supplements, not medications, and they are not a replacement for any prescribed treatment. Please talk with your healthcare provider before changing your diet, especially if you take a GLP-1 medication or any other medication.",
  ],
  [
    "Do I need to sign up to buy?",
    "You can browse and order as a customer through Ariel's Herbalife shop. Ariel can also explain any member or rewards options available to you.",
  ],
  [
    "How much protein do I need?",
    "Needs vary by age, body size, activity and health. Your doctor or a registered dietitian can give you a personal target.",
  ],
  [
    "Will I lose weight?",
    "Results vary from person to person. Herbalife products support weight management when used as part of a balanced diet and regular exercise.",
  ],
];

export default function Home() {
  const url = getSiteUrl();
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Protein support for GLP-1 users — shop Herbalife with Ariel",
      url,
      inLanguage: "en-US",
    },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: site.distributorName,
      jobTitle: site.distributorTitle,
      telephone: site.phoneE164,
      email: `mailto:${site.email}`,
      url,
      sameAs: [site.shopUrl],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <div className="topbar">
        <span>{site.distributorName} · {site.distributorTitle}</span>
        <a href={`tel:${site.phoneE164}`}>Call {site.phoneDisplay}</a>
      </div>

      <header className="nav">
        <a href="#top" className="brand">
          <span className="brand-name">{site.name}</span>
          <span className="brand-sub">with {site.distributorName} · Independent Distributor</span>
        </a>
        <nav aria-label="Main">
          <a href="#why">Why protein</a>
          <a href="#video">Video</a>
          <a href="#ways">Recipes</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a className="btn btn-gold btn-sm" {...shop}>Shop now</a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">For GLP-1 users &amp; anyone eating less</p>
            <h1>
              <em>Protein every day</em> — even when your appetite is small.
            </h1>
            <p className="lead">
              Smaller appetite? Your body still needs protein. Protein contributes to the maintenance of muscle mass,* and easy
              Herbalife shakes help you get it as part of a balanced diet and active lifestyle.
            </p>
            <p className="note">
              <strong>Talk to your doctor</strong> before changing your diet if you take a GLP-1 or any other medication, or have a
              medical condition.
            </p>
            <div className="cta-row">
              <a className="btn btn-primary" {...shop}>Shop with {site.distributorName} →</a>
              <a className="btn btn-ghost" href="#video">Watch the protein video</a>
            </div>
            <p className="trust">✓ Orders processed &amp; shipped by Herbalife · ✓ Personal support from {site.distributorName}</p>
          </div>
          <div className="hero-art">
            <ShakeArt />
          </div>
        </section>

        <section id="why" className="section">
          <p className="eyebrow center">Why protein matters</p>
          <h2 className="center">Eating less shouldn&apos;t mean missing out</h2>
          <div className="cards">
            {whyProtein.map((c) => (
              <article key={c.t} className="card">
                <h3>{c.t}</h3>
                <p>{c.d}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="video" className="section split">
          <div>
            <p className="eyebrow">Watch &amp; learn</p>
            <h2>What is protein — and why do you need it?</h2>
            <p>
              A short Herbalife healthy-eating video on what protein does in your body and simple ways to include it in every
              meal.
            </p>
            <a className="btn btn-primary" {...shop}>Explore protein products</a>
          </div>
          <VideoEmbed id={site.youtubeId} title={site.videoTitle} />
        </section>

        <section id="ways" className="section band">
          <p className="eyebrow center">Never boring</p>
          <h2 className="center">7 ways to enjoy Formula 1 Shake Mix</h2>
          <ol className="ways">
            {sevenWays.map(([t, d], i) => (
              <li key={t}>
                <span className="num">{i + 1}</span>
                <div>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="section">
          <p className="eyebrow center">Start here</p>
          <h2 className="center">Popular protein picks</h2>
          <div className="cards cards-4">
            {products.map(([t, d]) => (
              <article key={t} className="card product">
                <h3>{t}</h3>
                <p>{d}</p>
                <a {...shop}>View in shop →</a>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <p className="eyebrow center">How it works</p>
          <h2 className="center">Three simple steps</h2>
          <ol className="steps">
            <li><strong>Open {site.distributorName}&apos;s shop</strong><span>Tap any “Shop” button — it opens Herbalife&apos;s secure store.</span></li>
            <li><strong>Choose your products</strong><span>Pick shakes and protein that suit your taste and routine.</span></li>
            <li><strong>Get personal support</strong><span>Call, text or email {site.distributorName} with any question.</span></li>
          </ol>
        </section>

        <section id="contact" className="section meet">
          <div className="avatar" aria-hidden="true">A</div>
          <div>
            <p className="eyebrow">Meet your distributor</p>
            <h2>Hi, I&apos;m {site.distributorName}.</h2>
            <p>
              I&apos;m a {site.distributorTitle}. I&apos;ll help you choose products that fit your goals and taste, and share easy
              recipes to keep protein simple every day.
            </p>
            <div className="contact">
              <a className="btn btn-primary" href={`tel:${site.phoneE164}`}>Call {site.phoneDisplay}</a>
              <a className="btn btn-ghost" href={`sms:${site.phoneE164}`}>Text me</a>
              <a className="btn btn-ghost" href={`mailto:${site.email}?subject=${encodeURIComponent("Herbalife protein question")}`}>Email me</a>
            </div>
          </div>
        </section>

        <section id="faq" className="section">
          <h2 className="center">Questions</h2>
          <div className="faq">
            {faqs.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="final">
          <h2>Ready to make protein easy?</h2>
          <p>Visit {site.distributorName}&apos;s Herbalife shop today.</p>
          <a className="btn btn-gold" {...shop}>Shop with {site.distributorName} →</a>
        </section>
      </main>

      <footer className="footer">
        <p>
          <strong>{site.distributorName} · {site.distributorTitle}</strong> ·{" "}
          <a href={`tel:${site.phoneE164}`}>{site.phoneDisplay}</a> · <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
        <p>
          This website is operated by an independent Herbalife distributor and is not an official Herbalife website. Herbalife®
          and Formula 1® are trademarks of Herbalife, referenced here by an independent distributor.
        </p>
        <p>
          *These statements have not been evaluated by the Food and Drug Administration. These products are not intended to
          diagnose, treat, cure, or prevent any disease.
        </p>
        <p>
          Herbalife products are foods and dietary supplements, not drugs, and are not a substitute for any medication,
          including GLP-1 medications. Always follow your healthcare provider&apos;s advice. Results vary; weight management
          requires a balanced diet and regular exercise. No testimonials or income claims are made on this page.
        </p>
        <p>
          Privacy: this page does not collect personal data or use tracking cookies. The YouTube video loads only when you press
          play.
        </p>
        <p className="copy">© {new Date().getFullYear()} {site.name}</p>
      </footer>

      <a className="sticky-cta" {...shop}>Shop with {site.distributorName} →</a>
    </>
  );
}
