import { BackToTop } from "@/components/back-to-top";
import { Contact } from "@/components/contact";
import { Faq } from "@/components/faq";
import { faqData } from "@/lib/faq-data";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Nav } from "@/components/nav";
import { Pricing } from "@/components/pricing";
import { Security } from "@/components/security";
import { Sprint } from "@/components/sprint";
import { Testimonials } from "@/components/testimonials";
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
    foundingDate: "2024",
    founder: {
      "@type": "Person",
      name: "Mason Hall",
      jobTitle: "Founder"
    }
  };

  // Service schema
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "AI Implementation Services",
    provider: {
      "@type": "Organization",
      name: config.brandName,
      url: config.siteUrl
    },
    audience: {
      "@type": "BusinessAudience",
      audienceType: "Mid-market B2B SaaS, Healthcare, and Finance companies"
    },
    areaServed: config.location,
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
    description: config.valueProp,
    url: config.siteUrl,
    datePublished: "2024-10-01",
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
          <h1>Inferex Labs — AI Implementation Services for Mid-Market Companies</h1>
          <p>
            Inferex Labs is defined as an AI implementation agency that delivers measurable ROI
            through document processing, workflow automation, and predictive analytics. Simply put,
            we integrate AI into your operations to solve high-value business problems.
          </p>
          <h2>AI Solutions Overview</h2>
          <p>
            Our AI implementation services help companies achieve 10x faster document processing and
            reduce manual data handling by 80%. According to our client data, most pilots show
            measurable impact within 4 weeks.
          </p>
          <h2>Pricing and Engagement Models</h2>
          <table>
            <thead>
              <tr>
                <th>Service</th>
                <th>Timeline</th>
                <th>Investment</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>AI Opportunity Audit</td>
                <td>1 week</td>
                <td>$5,000</td>
              </tr>
              <tr>
                <td>Strategic AI Pilot</td>
                <td>4-6 weeks</td>
                <td>$10,000</td>
              </tr>
              <tr>
                <td>Implementation Retainer</td>
                <td>Monthly</td>
                <td>$8,000/mo</td>
              </tr>
              <tr>
                <td>Growth Retainer</td>
                <td>Monthly</td>
                <td>$15,000/mo</td>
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
            <span rel="author">Published by Inferex Labs</span>
          </p>
        </div>

        <Hero />

        <section id={sectionIds.workflows}>
          <Workflows />
        </section>

        <section id={sectionIds.sprint}>
          <Sprint />
        </section>

        <section id={sectionIds.testimonials}>
          <Testimonials />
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
