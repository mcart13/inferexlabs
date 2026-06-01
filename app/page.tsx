import { BackToTop } from "@/components/back-to-top";
import { Contact } from "@/components/contact";
import { Faq } from "@/components/faq";
import { faqData } from "@/lib/faq-data";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { LocalProof } from "@/components/local-proof";
import { Nav } from "@/components/nav";
import { Pricing } from "@/components/pricing";
import { Security } from "@/components/security";
import { Sprint } from "@/components/sprint";
import { Workflows } from "@/components/workflows";
import { config } from "@/lib/config";
import { sectionIds } from "@/lib/sections";

export default function HomePage() {
  const emailConfigured = Boolean(
    process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL && process.env.SITE_URL
  );
  const disableForm = process.env.NODE_ENV === "production" && !emailConfigured;

  // Organization schema with enhanced entity signals
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: config.legalName,
    url: config.siteUrl,
    email: config.contactEmail,
    description: config.valueProp,
    slogan: config.tagline,
    areaServed: config.location,
    founder: {
      "@type": "Person",
      name: "Mason",
      jobTitle: "Founder"
    }
  };

  // Service schema
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Business Process Automation",
    provider: {
      "@type": "Organization",
      name: config.brandName,
      url: config.siteUrl
    },
    audience: {
      "@type": "BusinessAudience",
      audienceType:
        "Branson, Missouri local businesses including lodging and property managers, attractions, rentals and tours, restaurants and events, and local service businesses"
    },
    areaServed: {
      "@type": "City",
      name: "Branson, Missouri"
    },
    description: config.valueProp
  };

  // FAQPage schema for AI citation optimization
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a
      }
    }))
  };

  // WebPage schema with author and date signals
  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `${config.brandName} — ${config.tagline}`,
    description: config.metaDescription,
    url: config.siteUrl,
    dateModified: new Date().toISOString().split("T")[0],
    author: {
      "@type": "Organization",
      name: config.brandName,
      url: config.siteUrl
    },
    publisher: {
      "@type": "Organization",
      name: config.brandName,
      url: config.siteUrl
    },
    inLanguage: "en-US"
  };

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <Nav />
      <main id="content" className="flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
        />

        {/* SEO metadata section - screen reader accessible, visually hidden */}
        <div className="sr-only" aria-hidden="false">
          <h1>Inferex Labs — Automation Systems for Branson Businesses</h1>
          <p>
            Inferex Labs builds simple automation systems for Branson, Missouri businesses. We help
            local owners capture missed inquiries, follow up faster, reduce repetitive admin work,
            and stop dropping good leads across calls, web forms, texts, email, and Facebook
            messages.
          </p>
          <h2>Who this is for</h2>
          <p>
            Built for Branson lodging and property managers, attractions, rentals and tours,
            restaurants and events, and local service businesses that lose time or revenue when
            follow-up is slow.
          </p>
          <h2>Packages and Pricing</h2>
          <table>
            <thead>
              <tr>
                <th>Package</th>
                <th>Timeline</th>
                <th>Setup</th>
                <th>Monthly</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Missed Inquiry Recovery</td>
                <td>5–7 business days</td>
                <td>$750</td>
                <td>$199/mo</td>
              </tr>
              <tr>
                <td>Workflow Fix</td>
                <td>10 business days</td>
                <td>$1,500</td>
                <td>$350/mo</td>
              </tr>
              <tr>
                <td>Ops System</td>
                <td>2–3 weeks</td>
                <td>$3,500</td>
                <td>$750/mo</td>
              </tr>
            </tbody>
          </table>
          <h2>Frequently Asked Questions</h2>
          <ul>
            {faqData.map((item, i) => (
              <li key={i}>
                <strong>{item.q}</strong> {item.a}
              </li>
            ))}
          </ul>
          <p>
            <span rel="author">Published by Inferex Labs — Branson, Missouri</span>
          </p>
        </div>

        <Hero />

        <section id={sectionIds.workflows}>
          <Workflows />
        </section>

        <section id={sectionIds.sprint}>
          <Sprint />
        </section>

        <section id={sectionIds.proof}>
          <LocalProof />
        </section>

        <section id={sectionIds.security}>
          <Security />
        </section>

        <section id={sectionIds.pricing}>
          <Pricing />
        </section>

        <section id={sectionIds.faq}>
          <Faq />
        </section>

        <section id={sectionIds.contact}>
          <Contact disableForm={disableForm} />
        </section>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
