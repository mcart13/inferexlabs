import { Metadata } from "next";
import Link from "next/link";
import { config } from "@/lib/config";

export const metadata: Metadata = {
  title: `Privacy Policy | ${config.brandName}`,
  description: `Privacy Policy for ${config.brandName}. Learn how we collect, use, and protect your personal information.`,
  robots: {
    index: true,
    follow: true
  }
};

export default function PrivacyPolicyPage() {
  const effectiveDate = "January 31, 2026";
  const lastUpdated = "January 31, 2026";

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-6 py-8">
          <Link
            href="/"
            className="text-muted-foreground hover:text-cream transition-colors font-mono text-sm"
          >
            ← Back to {config.brandName}
          </Link>
        </div>
      </header>

      {/* Content */}
      <article className="container mx-auto px-6 py-16 max-w-4xl">
        <header className="mb-16">
          <h1 className="font-serif text-4xl md:text-5xl text-cream mb-4">Privacy Policy</h1>
          <p className="text-muted-foreground font-mono text-sm">
            Effective Date: {effectiveDate} | Last Updated: {lastUpdated}
          </p>
        </header>

        <div className="prose prose-invert prose-cream max-w-none space-y-12">
          {/* Introduction */}
          <section>
            <p className="text-foreground/90 leading-relaxed">
              This Privacy Policy (&quot;Policy&quot;) describes how {config.legalName}, a limited
              liability company organized under the laws of the State of Delaware, doing business as
              &quot;{config.brandName}&quot; (&quot;Company,&quot; &quot;we,&quot; &quot;us,&quot;
              or &quot;our&quot;), collects, uses, discloses, and otherwise processes personal
              information in connection with our website located at{" "}
              <Link href={config.siteUrl} className="text-amber hover:underline">
                {config.siteUrl}
              </Link>{" "}
              (the &quot;Site&quot;) and any related services, sales, marketing, or events
              (collectively, the &quot;Services&quot;).
            </p>
            <p className="text-foreground/90 leading-relaxed mt-4">
              BY ACCESSING OR USING OUR SERVICES, YOU ACKNOWLEDGE THAT YOU HAVE READ, UNDERSTOOD,
              AND AGREE TO BE BOUND BY THIS PRIVACY POLICY. IF YOU DO NOT AGREE WITH THE TERMS OF
              THIS PRIVACY POLICY, YOU MUST NOT ACCESS OR USE THE SERVICES.
            </p>
          </section>

          {/* Section 1 */}
          <section>
            <h2 className="font-serif text-2xl text-cream mb-4 border-b border-border pb-2">
              1. Information We Collect
            </h2>

            <h3 className="font-mono text-lg text-cream/90 mt-6 mb-3">
              1.1 Information You Provide Directly
            </h3>
            <p className="text-foreground/80 leading-relaxed">
              We collect personal information that you voluntarily provide to us when you express
              interest in obtaining information about us or our products and Services, when you
              participate in activities on the Site, or otherwise when you contact us. The personal
              information we collect may include, without limitation:
            </p>
            <ul className="list-disc list-inside text-foreground/80 mt-4 space-y-2 ml-4">
              <li>
                <strong className="text-cream/90">Contact Information:</strong> name, email address,
                mailing address, phone number, and other similar contact data;
              </li>
              <li>
                <strong className="text-cream/90">Business Information:</strong> company name, job
                title, industry, company size, and business needs;
              </li>
              <li>
                <strong className="text-cream/90">Communications:</strong> information contained in
                your correspondence with us, including inquiry forms, email communications, and
                scheduling requests;
              </li>
              <li>
                <strong className="text-cream/90">Payment Information:</strong> billing address and
                payment card details (processed through our third-party payment processors).
              </li>
            </ul>

            <h3 className="font-mono text-lg text-cream/90 mt-6 mb-3">
              1.2 Information Collected Automatically
            </h3>
            <p className="text-foreground/80 leading-relaxed">
              When you access or use the Site, we automatically collect certain information,
              including:
            </p>
            <ul className="list-disc list-inside text-foreground/80 mt-4 space-y-2 ml-4">
              <li>
                <strong className="text-cream/90">Device Information:</strong> device type,
                operating system, unique device identifiers, browser type and version, and device
                settings;
              </li>
              <li>
                <strong className="text-cream/90">Usage Information:</strong> pages viewed, links
                clicked, date and time of access, duration of visits, and referring URLs;
              </li>
              <li>
                <strong className="text-cream/90">Location Information:</strong> approximate
                location derived from IP address;
              </li>
              <li>
                <strong className="text-cream/90">Log Data:</strong> IP address, access times, and
                server logs.
              </li>
            </ul>

            <h3 className="font-mono text-lg text-cream/90 mt-6 mb-3">
              1.3 Cookies and Tracking Technologies
            </h3>
            <p className="text-foreground/80 leading-relaxed">
              We and our third-party service providers may use cookies, web beacons, pixels, and
              similar tracking technologies to collect information about your interactions with the
              Site. For more information about our use of cookies and your choices, please see
              Section 6 below.
            </p>
          </section>

          {/* Section 2 */}
          <section>
            <h2 className="font-serif text-2xl text-cream mb-4 border-b border-border pb-2">
              2. How We Use Your Information
            </h2>
            <p className="text-foreground/80 leading-relaxed">
              We use the personal information we collect for the following purposes and as otherwise
              described in this Policy or at the time of collection:
            </p>
            <ul className="list-disc list-inside text-foreground/80 mt-4 space-y-2 ml-4">
              <li>
                <strong className="text-cream/90">Service Delivery:</strong> to provide, operate,
                maintain, and improve the Services, including to fulfill your requests and
                transactions;
              </li>
              <li>
                <strong className="text-cream/90">Communications:</strong> to respond to your
                inquiries, send you technical notices, updates, security alerts, and administrative
                messages, and provide customer support;
              </li>
              <li>
                <strong className="text-cream/90">Marketing:</strong> to send promotional
                communications about products, services, events, and other topics that may be of
                interest to you, subject to your marketing preferences;
              </li>
              <li>
                <strong className="text-cream/90">Analytics:</strong> to analyze usage trends and
                preferences, monitor and analyze the effectiveness of the Site and Services, and
                improve user experience;
              </li>
              <li>
                <strong className="text-cream/90">Legal Compliance:</strong> to comply with
                applicable laws, regulations, legal processes, or governmental requests;
              </li>
              <li>
                <strong className="text-cream/90">Protection:</strong> to detect, investigate, and
                prevent fraudulent transactions, abuse, and other illegal activities, protect the
                rights and property of the Company and others, and enforce our agreements.
              </li>
            </ul>
          </section>

          {/* Section 3 */}
          <section>
            <h2 className="font-serif text-2xl text-cream mb-4 border-b border-border pb-2">
              3. How We Share Your Information
            </h2>
            <p className="text-foreground/80 leading-relaxed">
              We may share your personal information in the following circumstances:
            </p>
            <ul className="list-disc list-inside text-foreground/80 mt-4 space-y-2 ml-4">
              <li>
                <strong className="text-cream/90">Service Providers:</strong> with third-party
                vendors, consultants, and other service providers who perform services on our
                behalf, such as hosting, analytics, payment processing, email delivery, and customer
                service;
              </li>
              <li>
                <strong className="text-cream/90">Business Transfers:</strong> in connection with,
                or during negotiations of, any merger, sale of company assets, financing, or
                acquisition of all or a portion of our business by another company;
              </li>
              <li>
                <strong className="text-cream/90">Legal Obligations:</strong> if required to do so
                by law or in response to valid requests by public authorities (e.g., a court or
                government agency);
              </li>
              <li>
                <strong className="text-cream/90">Protection of Rights:</strong> when we believe
                disclosure is necessary or appropriate to protect the rights, property, or safety of
                the Company, our clients, or others;
              </li>
              <li>
                <strong className="text-cream/90">With Your Consent:</strong> with your consent or
                at your direction.
              </li>
            </ul>
            <p className="text-foreground/80 leading-relaxed mt-4">
              We do not sell, rent, or otherwise disclose your personal information to third parties
              for their direct marketing purposes without your explicit consent.
            </p>
          </section>

          {/* Section 4 */}
          <section>
            <h2 className="font-serif text-2xl text-cream mb-4 border-b border-border pb-2">
              4. Data Retention
            </h2>
            <p className="text-foreground/80 leading-relaxed">
              We retain personal information for as long as necessary to fulfill the purposes for
              which it was collected, including to satisfy any legal, accounting, or reporting
              requirements. To determine the appropriate retention period, we consider the amount,
              nature, and sensitivity of the personal information, the potential risk of harm from
              unauthorized use or disclosure, the purposes for which we process the information, and
              applicable legal requirements.
            </p>
            <p className="text-foreground/80 leading-relaxed mt-4">
              When we no longer have a legitimate business need to process your personal
              information, we will either delete or anonymize it, or, if this is not possible (for
              example, because your personal information has been stored in backup archives), we
              will securely store your personal information and isolate it from any further
              processing until deletion is possible.
            </p>
          </section>

          {/* Section 5 */}
          <section>
            <h2 className="font-serif text-2xl text-cream mb-4 border-b border-border pb-2">
              5. Data Security
            </h2>
            <p className="text-foreground/80 leading-relaxed">
              We implement appropriate technical and organizational security measures designed to
              protect the security of any personal information we process. However, despite our
              safeguards and efforts to secure your information, no electronic transmission over the
              Internet or information storage technology can be guaranteed to be 100% secure. We
              cannot promise or guarantee that hackers, cybercriminals, or other unauthorized third
              parties will not be able to defeat our security and improperly collect, access, steal,
              or modify your information.
            </p>
            <p className="text-foreground/80 leading-relaxed mt-4">
              You are responsible for maintaining the confidentiality of any credentials used to
              access the Services and must notify us immediately of any unauthorized use of your
              account.
            </p>
          </section>

          {/* Section 6 */}
          <section>
            <h2 className="font-serif text-2xl text-cream mb-4 border-b border-border pb-2">
              6. Cookies and Tracking Technologies
            </h2>
            <p className="text-foreground/80 leading-relaxed">
              We use cookies and similar tracking technologies to collect and store information when
              you interact with our Site. Cookies are small text files that are stored on your
              device when you visit a website. We use the following types of cookies:
            </p>
            <ul className="list-disc list-inside text-foreground/80 mt-4 space-y-2 ml-4">
              <li>
                <strong className="text-cream/90">Essential Cookies:</strong> necessary for the Site
                to function and cannot be switched off in our systems;
              </li>
              <li>
                <strong className="text-cream/90">Analytics Cookies:</strong> allow us to count
                visits and traffic sources so we can measure and improve the performance of our
                Site;
              </li>
              <li>
                <strong className="text-cream/90">Functional Cookies:</strong> enable the Site to
                provide enhanced functionality and personalization;
              </li>
              <li>
                <strong className="text-cream/90">Advertising Cookies:</strong> may be set through
                our Site by our advertising partners to build a profile of your interests and show
                you relevant advertisements on other sites.
              </li>
            </ul>
            <p className="text-foreground/80 leading-relaxed mt-4">
              Most web browsers are set to accept cookies by default. You can usually choose to set
              your browser to remove or reject cookies. Please note that if you choose to remove or
              reject cookies, this could affect the availability and functionality of the Site.
            </p>
          </section>

          {/* Section 7 */}
          <section>
            <h2 className="font-serif text-2xl text-cream mb-4 border-b border-border pb-2">
              7. Third-Party Services
            </h2>
            <p className="text-foreground/80 leading-relaxed">
              The Site may contain links to third-party websites, applications, or services that are
              not operated by us. If you click on a third-party link, you will be directed to that
              third party&apos;s site. We strongly advise you to review the privacy policy of every
              site you visit. We have no control over and assume no responsibility for the content,
              privacy policies, or practices of any third-party sites or services.
            </p>
            <p className="text-foreground/80 leading-relaxed mt-4">
              Our Services may integrate with or use third-party services, including but not limited
              to Cal.com (scheduling), Resend (email delivery), and analytics providers. These
              third-party services have their own privacy policies, and we encourage you to read
              them.
            </p>
          </section>

          {/* Section 8 */}
          <section>
            <h2 className="font-serif text-2xl text-cream mb-4 border-b border-border pb-2">
              8. Your Privacy Rights
            </h2>

            <h3 className="font-mono text-lg text-cream/90 mt-6 mb-3">
              8.1 Rights Under Applicable Law
            </h3>
            <p className="text-foreground/80 leading-relaxed">
              Depending on your location and applicable law, you may have certain rights regarding
              your personal information, including:
            </p>
            <ul className="list-disc list-inside text-foreground/80 mt-4 space-y-2 ml-4">
              <li>
                <strong className="text-cream/90">Right to Access:</strong> the right to request
                access to and obtain a copy of your personal information;
              </li>
              <li>
                <strong className="text-cream/90">Right to Rectification:</strong> the right to
                request correction of inaccurate personal information;
              </li>
              <li>
                <strong className="text-cream/90">Right to Erasure:</strong> the right to request
                deletion of your personal information, subject to certain exceptions;
              </li>
              <li>
                <strong className="text-cream/90">Right to Data Portability:</strong> the right to
                receive your personal information in a structured, commonly used, and
                machine-readable format;
              </li>
              <li>
                <strong className="text-cream/90">Right to Opt-Out:</strong> the right to opt-out of
                certain processing activities, such as targeted advertising or the sale of personal
                information;
              </li>
              <li>
                <strong className="text-cream/90">Right to Non-Discrimination:</strong> the right
                not to receive discriminatory treatment for exercising your privacy rights.
              </li>
            </ul>

            <h3 className="font-mono text-lg text-cream/90 mt-6 mb-3">
              8.2 California Residents (CCPA/CPRA)
            </h3>
            <p className="text-foreground/80 leading-relaxed">
              If you are a California resident, you have additional rights under the California
              Consumer Privacy Act (&quot;CCPA&quot;) as amended by the California Privacy Rights
              Act (&quot;CPRA&quot;). These rights include the right to know what personal
              information we collect, use, disclose, and sell; the right to delete personal
              information; the right to correct inaccurate personal information; and the right to
              opt-out of the sale or sharing of personal information. We do not sell personal
              information as defined under the CCPA/CPRA.
            </p>

            <h3 className="font-mono text-lg text-cream/90 mt-6 mb-3">
              8.3 European Economic Area, United Kingdom, and Switzerland (GDPR)
            </h3>
            <p className="text-foreground/80 leading-relaxed">
              If you are located in the European Economic Area (&quot;EEA&quot;), the United
              Kingdom, or Switzerland, you have certain rights under the General Data Protection
              Regulation (&quot;GDPR&quot;) or equivalent legislation. Our legal bases for
              processing personal information include: (a) performance of a contract; (b) legitimate
              interests; (c) compliance with legal obligations; and (d) consent. You have the right
              to lodge a complaint with a supervisory authority if you believe our processing of
              your personal information violates applicable law.
            </p>

            <h3 className="font-mono text-lg text-cream/90 mt-6 mb-3">
              8.4 Exercising Your Rights
            </h3>
            <p className="text-foreground/80 leading-relaxed">
              To exercise any of these rights, please contact us using the contact information
              provided in Section 11 below. We will respond to your request in accordance with
              applicable law. We may need to verify your identity before processing your request.
            </p>
          </section>

          {/* Section 9 */}
          <section>
            <h2 className="font-serif text-2xl text-cream mb-4 border-b border-border pb-2">
              9. International Data Transfers
            </h2>
            <p className="text-foreground/80 leading-relaxed">
              We are based in the {config.location} and process and store information in the{" "}
              {config.location}. If you are accessing the Services from outside the{" "}
              {config.location}, please be aware that your information may be transferred to,
              stored, and processed in the {config.location} where our servers are located and our
              central database is operated.
            </p>
            <p className="text-foreground/80 leading-relaxed mt-4">
              By using the Services, you consent to the transfer of information to the{" "}
              {config.location} or to any other country in which we or our service providers
              maintain facilities and the use and disclosure of information about you as described
              in this Privacy Policy. We will take appropriate measures to ensure that your personal
              information receives an adequate level of protection.
            </p>
          </section>

          {/* Section 10 */}
          <section>
            <h2 className="font-serif text-2xl text-cream mb-4 border-b border-border pb-2">
              10. Children&apos;s Privacy
            </h2>
            <p className="text-foreground/80 leading-relaxed">
              The Services are not directed to individuals under the age of eighteen (18), and we do
              not knowingly collect personal information from children under 18. If we learn that we
              have collected personal information from a child under age 18, we will take steps to
              delete such information from our files as soon as possible. If you believe that we
              might have any information from or about a child under 18, please contact us at{" "}
              <a href={`mailto:${config.contactEmail}`} className="text-amber hover:underline">
                {config.contactEmail}
              </a>
              .
            </p>
          </section>

          {/* Section 11 */}
          <section>
            <h2 className="font-serif text-2xl text-cream mb-4 border-b border-border pb-2">
              11. Contact Us
            </h2>
            <p className="text-foreground/80 leading-relaxed">
              If you have any questions, concerns, or complaints about this Privacy Policy or our
              data practices, or if you wish to exercise your privacy rights, please contact us at:
            </p>
            <address className="not-italic text-foreground/80 mt-4 p-4 bg-surface border border-border rounded">
              <strong className="text-cream">{config.legalName}</strong>
              <br />
              Email:{" "}
              <a href={`mailto:${config.contactEmail}`} className="text-amber hover:underline">
                {config.contactEmail}
              </a>
              <br />
              Website:{" "}
              <Link href={config.siteUrl} className="text-amber hover:underline">
                {config.siteUrl}
              </Link>
            </address>
          </section>

          {/* Section 12 */}
          <section>
            <h2 className="font-serif text-2xl text-cream mb-4 border-b border-border pb-2">
              12. Changes to This Privacy Policy
            </h2>
            <p className="text-foreground/80 leading-relaxed">
              We may update this Privacy Policy from time to time. The updated version will be
              indicated by an updated &quot;Last Updated&quot; date at the top of this Privacy
              Policy. If we make material changes to this Privacy Policy, we may notify you either
              by prominently posting a notice of such changes or by directly sending you a
              notification. We encourage you to review this Privacy Policy frequently to be informed
              of how we are protecting your information.
            </p>
            <p className="text-foreground/80 leading-relaxed mt-4">
              Your continued use of the Services following the posting of changes constitutes your
              acceptance of such changes.
            </p>
          </section>

          {/* Governing Law */}
          <section>
            <h2 className="font-serif text-2xl text-cream mb-4 border-b border-border pb-2">
              13. Governing Law and Dispute Resolution
            </h2>
            <p className="text-foreground/80 leading-relaxed">
              This Privacy Policy and any disputes arising out of or related to this Privacy Policy
              or your use of the Services shall be governed by and construed in accordance with the
              laws of the State of Delaware, without regard to its conflict of law provisions. You
              agree to submit to the exclusive jurisdiction of the state and federal courts located
              in Delaware for the resolution of any disputes.
            </p>
          </section>
        </div>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-border">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} {config.legalName}. All rights reserved.
          </p>
        </footer>
      </article>
    </main>
  );
}
