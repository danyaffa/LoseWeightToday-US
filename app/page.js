import { site } from "@/lib/site";
import { getSiteUrl } from "@/lib/env";
import { seo } from "@/lib/seo";
import VideoEmbed from "./components/VideoEmbed";


const shop = { href: site.shopUrl, target: "_blank", rel: "noopener noreferrer" };

const whyProtein = [
  {
    t: "Find the protein per serving",
    d: "Look for protein on the Nutrition Facts label. Check whether the amount includes the milk you add.",
  },
  {
    t: "Compare portions",
    d: "Check the serving size on the label. A half portion provides half the listed protein.",
  },
  {
    t: "Easy on busy days",
    d: "Ready in minutes and simple to take with you — helpful when your appetite or routine changes.",
  },
];

const articles = {
  href: "https://weight-loss-shakes.herbalife.com/en-us/achieve-your-goals/healthy-weight",
  target: "_blank",
  rel: "noopener noreferrer",
};

const faqs = [
  [
    "How much weight can I expect to lose?",
    "Results vary. Your starting point, eating habits and activity all play a role. A registered dietitian can help you set a realistic goal."
  ],
  [
    "Are Herbalife products safe?",
    "Check the ingredients, allergen information and directions on the U.S. label. If you’re pregnant, breastfeeding or taking medication, ask your healthcare provider before using a new product."
  ],
  [
    "Is there scientific research behind Herbalife?",
    "Researchers have studied meal replacements and weight management. When reading a study, check which product was tested, who participated and what other changes they made."
  ],
  [
    "What is in a Formula 1 shake?",
    "The ingredients and amounts depend on the variety. Select a flavor in my shop to see the protein, vitamins and minerals listed on its Nutrition Facts label."
  ],
  [
    "Are your products suitable for vegetarians or dairy-free diets?",
    "It depends on the product. Check the ingredient list and allergen statement for the specific flavor, including any milk ingredients. Remember to check what you mix it with, too."
  ],
  [
    "Do I need to follow a strict diet?",
    "You can explore the recipes without committing to a diet. For a meal plan that fits your health needs and preferences, speak with a registered dietitian."
  ],
  [
    "What kind of support do you offer?",
    "I can help you find product information, compare flavors and locate recipes. Call, text or email me using the contact buttons above."
  ],
  [
    "How much does it cost?",
    "My Herbalife shop shows current U.S. prices. Check the order summary for shipping, taxes and the total before placing an order."
  ],
  [
    "Am I locked into purchasing?",
    "Browsing my shop doesn’t commit you to a purchase. Review the order type and terms at checkout before you confirm."
  ],
  [
    "Can I use Herbalife if I have diabetes or other conditions?",
    "Talk with your healthcare provider before changing your diet or starting a new product. Bring the product label and preparation instructions so you can review them together."
  ]
];

export default function Home() {
  const url = getSiteUrl();
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${url}/#website`,
      name: site.name,
      url,
      inLanguage: "en-US",
      publisher: { "@id": `${url}/#ariel` },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${url}/#webpage`,
      name: "Everyday protein ideas from Ariel, Herbalife Independent Distributor",
      description: seo.description,
      url,
      inLanguage: "en-US",
      isPartOf: { "@id": `${url}/#website` },
      about: { "@id": `${url}/#ariel` },
      primaryImageOfPage: `${url}/ariel.webp`,
      dateModified: new Date().toISOString(),
    },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": `${url}/#ariel`,
      name: site.distributorName,
      jobTitle: site.distributorTitle,
      telephone: site.phoneE164,
      image: `${url}/ariel.webp`,
      url,
      sameAs: [site.shopUrl],
      knowsAbout: ["Protein nutrition", "Meal replacement shakes", "Healthy recipes"],
      contactPoint: { "@type": "ContactPoint", telephone: site.phoneE164, contactType: "customer support", areaServed: "US", availableLanguage: "English" },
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
        </a>
        <nav aria-label="Main">
          <a href="#why">Why protein</a>
          <a href="#video">Video</a>
          <a {...articles}>Articles &amp; recipes</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a className="btn btn-gold btn-sm" {...shop}>Shop now</a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Hi, I’m {site.distributorName} · {site.distributorTitle}</p>
            <h1>
              Everyday protein, <em>your way.</em>
            </h1>
            <p className="lead">
              Prefer a berry shake or a warm bowl of oats? Browse Herbalife recipes or visit my Herbalife shop to compare flavors, ingredients and protein per serving.</p>
            <p className="note">
              <strong>Taking a GLP-1 medication?</strong> Ask your prescriber or registered dietitian how much protein you need and whether a shake fits your eating plan.</p>
            <div className="cta-row">
              <a className="btn btn-primary" {...shop}>Shop with {site.distributorName} →</a>
              <a className="btn btn-ghost" href="#video">Watch the protein video</a>
            </div>
            <p className="trust">I’m an independent distributor and may earn a commission on purchases through my shop.</p>
          </div>
          <div className="hero-art">
            <img className="portrait" src="/ariel.webp" width="900" height="896" alt="Ariel, Herbalife Independent Distributor" />
          </div>
        </section>

        <section id="why" className="section">
          <p className="eyebrow center">Why protein matters</p>
          <h2 className="center">Making room for protein in smaller meals</h2>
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

        <section id="ways" className="section band center">
          <h2>Articles &amp; recipes</h2>
          <p>Explore Herbalife’s healthy weight articles, overnight oats and shake recipes.</p>
          <a className="btn btn-primary" {...articles}>Browse articles &amp; recipes →</a>
        </section>

        <section className="section">
          <p className="eyebrow center">How it works</p>
          <h2 className="center">Three simple steps</h2>
          <ol className="steps">
            <li><strong>Open {site.distributorName}&apos;s shop</strong><span>Tap any “Shop” button — it opens Herbalife&apos;s secure store.</span></li>
            <li><strong>Choose your products</strong><span>Pick shakes and protein that suit your taste and routine.</span></li>
            <li><strong>Get personal support</strong><span>Call, text or email our team about products or orders.</span></li>
          </ol>
        </section>

        <section id="contact" className="section meet">
          <img className="avatar" src="/ariel.webp" alt="" width="110" height="110" />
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
              <a className="btn btn-ghost" href={`mailto:${site.email}?subject=${encodeURIComponent("Herbalife protein question")}`}>Email our team</a>
            </div>
          </div>
        </section>

        <section id="faq" className="section">
          <h2 className="center">Frequently Asked Questions</h2>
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

      <a className="sticky-cta" {...shop}>Shop with {site.distributorName} →</a>
    </>
  );
}
