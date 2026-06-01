"use client";

import { Suspense } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { MinimalHeader } from "@/components/landing/minimal-header";
import { MinimalFooter } from "@/components/landing/minimal-footer";
import { LeadCaptureForm } from "@/components/landing/lead-capture-form";
import { AnimatedPdfPreview } from "@/components/landing/animated-pdf-preview";
import { LottiePlayer } from "@/components/ui/lottie-player";
import { Security } from "@/components/security";
import { config } from "@/lib/config";
import { CheckCircle2 } from "lucide-react";

const ASSET_ID = "churn_blueprint";

type ChurnBlueprintLandingProps = {
  heroTitle: string;
  heroSupport?: string;
  problemBullets: string[];
  redirectTo?: string;
  urlPath?: string;
};

const heroSubhead =
  "A step-by-step technical guide to predicting churn 60+ days out and routing at-risk accounts into your CS workflow automatically.";

const whatsInside = [
  "Minimum viable dataset + data quality pitfalls (what you actually need)",
  "Reference architecture (usage + support + billing -> ETL -> feature store -> model -> CRM + alerts)",
  "Model selection + thresholding based on CS capacity",
  "A 4-week pilot timeline that ends with CRM + Slack/email integration"
];

const testimonials = [
  {
    quote:
      "Our AI agents were working, but the infrastructure underneath was held together with duct tape. Inferex rebuilt our EHR session management and orchestration layer. The system runs 24/7 now without us babysitting it.",
    author: "Xiao Zhang",
    role: "Co-Founder & CTO",
    company: "Honey Health",
    image: "/testimonials/xiao-zhang.jpg"
  },
  {
    quote:
      "Inferex built the decision engine and the ops dashboard. They understood that real-world workflows need graceful degradation and audit trails without us having to explain it.",
    author: "Domenic Donato",
    role: "CEO & Co-Founder",
    company: "Attuned Intelligence",
    image: "/testimonials/domenic-donato.jpg"
  }
];

export function ChurnBlueprintLanding({
  heroTitle,
  heroSupport,
  problemBullets,
  redirectTo = "/churn-blueprint/thank-you",
  urlPath = "inferexlabs.com/churn-blueprint"
}: ChurnBlueprintLandingProps) {
  // JSON-LD structured data for SEO - static content, safe for dangerouslySetInnerHTML
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: heroTitle,
    description: heroSubhead,
    url: `${config.siteUrl}/${urlPath.replace("inferexlabs.com/", "")}`,
    publisher: {
      "@type": "Organization",
      name: config.brandName,
      url: config.siteUrl
    },
    mainEntity: {
      "@type": "DigitalDocument",
      name: "B2B SaaS Churn Prediction Blueprint",
      description:
        "A technical guide to building a proactive churn prediction system with AI for B2B SaaS companies.",
      author: {
        "@type": "Organization",
        name: config.brandName
      },
      encodingFormat: "application/pdf",
      isAccessibleForFree: true,
      audience: {
        "@type": "BusinessAudience",
        audienceType: "CTOs, VPs of Engineering, Data Teams, Customer Success Leaders"
      }
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* eslint-disable-next-line react/no-danger -- Static JSON-LD from config */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <MinimalHeader />

      <main className="flex-1 pt-16">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          {/* Background effects */}
          <div className="absolute inset-0 bg-grid opacity-20" />
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-amber/5 rounded-full blur-[150px] pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-amber/3 rounded-full blur-[120px] pointer-events-none" />

          <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 lg:py-28">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
              {/* Left: Copy */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-8"
              >
                <div className="space-y-6">
                  <span className="inline-block font-mono text-xs uppercase tracking-widest text-amber border border-amber/30 px-3 py-1.5 bg-amber/5">
                    Free Blueprint
                  </span>

                  <h1 className="font-serif text-4xl md:text-5xl lg:text-display text-cream leading-[1.1]">
                    {heroTitle}
                  </h1>

                  <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-lg">
                    {heroSubhead}
                  </p>
                  <p className="text-xs md:text-sm text-muted-foreground/80 font-mono max-w-lg">
                    Works with your existing CRMs, ERPs, data warehouses.
                  </p>

                  {heroSupport && (
                    <p className="text-sm md:text-base text-muted-foreground/90 leading-relaxed max-w-lg">
                      {heroSupport}
                    </p>
                  )}
                </div>

                {/* Form */}
                <div className="space-y-4">
                  <Suspense fallback={<div className="h-14 bg-surface animate-pulse" />}>
                    <LeadCaptureForm
                      asset={ASSET_ID}
                      redirectTo={redirectTo}
                      buttonText="Get the Churn Blueprint"
                    />
                  </Suspense>
                  <div className="flex flex-col gap-2 text-xs text-muted-foreground font-mono">
                    <span>Work email required. No spam, ever.</span>
                  </div>
                </div>
              </motion.div>

              {/* Right: Animated PDF Preview */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <AnimatedPdfPreview />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Problem / Agitation */}
        <section className="border-t border-border bg-surface/30">
          <div className="max-w-5xl mx-auto px-6 py-20">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-start">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="max-w-2xl"
              >
                <span className="font-mono text-xs uppercase tracking-widest text-amber mb-4 block">
                  The Problem
                </span>
                <h2 className="font-serif text-3xl md:text-headline text-cream mb-8">
                  Churn signals are everywhere, but action lives nowhere.
                </h2>
                <ul className="space-y-4">
                  {problemBullets.map((item, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.1 + i * 0.1 }}
                      className="flex items-start gap-4 text-muted-foreground"
                    >
                      <span className="text-amber font-mono text-sm mt-0.5">--</span>
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.05 }}
                className="flex items-center justify-center"
              >
                <LottiePlayer
                  src="/lottie/forget-password-animation.json"
                  className="mx-auto w-full max-w-sm aspect-square"
                  ariaLabel="Decorative animation illustrating scattered signals and missing action"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Solution / Promise */}
        <section className="border-t border-border">
          <div className="max-w-5xl mx-auto px-6 py-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              <span className="font-mono text-xs uppercase tracking-widest text-amber mb-4 block">
                What's Inside
              </span>
              <h2 className="font-serif text-3xl md:text-headline text-cream mb-6">
                The blueprint to operationalize churn prevention.
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                We build for teams who want a
                production-ready churn system (not another dashboard).
              </p>
              <ul className="space-y-3">
                {whatsInside.map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.1 + i * 0.1 }}
                    className="flex items-center gap-3 text-cream"
                  >
                    <CheckCircle2 className="h-5 w-5 text-amber shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </section>

        {/* How it works */}
        <section className="border-t border-border bg-surface/30">
          <div className="max-w-5xl mx-auto px-6 py-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <span className="font-mono text-xs uppercase tracking-widest text-amber mb-4 block">
                How It Works
              </span>
              <div className="grid gap-8 md:grid-cols-3">
                {[
                  { step: "01", title: "Enter work email", desc: "Work email only." },
                  { step: "02", title: "Get the PDF instantly", desc: "No sales call required." },
                  {
                    step: "03",
                    title: "Start your 4-week pilot",
                    desc: "Four milestones. Production-ready in one month."
                  }
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 + i * 0.15 }}
                    className="space-y-3"
                  >
                    <span className="font-mono text-4xl text-amber/30">{item.step}</span>
                    <h3 className="font-mono text-sm uppercase tracking-wider text-cream">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Credibility */}
        <section className="border-t border-border">
          <div className="max-w-5xl mx-auto px-6 py-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="grid gap-12 lg:grid-cols-2 items-center"
            >
              <div className="space-y-6">
                <span className="font-mono text-xs uppercase tracking-widest text-amber block">
                  About {config.brandName}
                </span>
                <h2 className="font-serif text-3xl md:text-headline text-cream">
                  Built by engineers, for growth teams that need a system.
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  We help B2B SaaS teams build churn prediction systems powered by your existing
                  data and operationalize them inside CRM + CS workflows. No hype. Just systems that
                  ship in 4 weeks.
                </p>
                <div className="border border-border bg-background p-5">
                  <div className="flex items-start gap-4">
                    <Image
                      src="/logo-256.png"
                      alt={`${config.brandName} logo`}
                      width={56}
                      height={56}
                      className="border border-border bg-surface"
                    />
                    <div className="space-y-2">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-widest text-amber">
                          Founder-led
                        </p>
                        <p className="font-serif text-lg text-cream">{config.brandName}</p>
                        <p className="text-xs text-muted-foreground">
                          Hands-on engineering studio focused on production churn systems and CRM
                          workflows.
                        </p>
                      </div>
                      <div className="flex items-center gap-4 pt-2">
                        <a
                          href="https://github.com/mcart13"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground hover:text-amber transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center -m-2 p-2"
                        >
                          GitHub
                          <span className="sr-only"> (opens in new tab)</span>
                        </a>
                        <a
                          href="https://linkedin.com/company/inferex-labs"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground hover:text-amber transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center -m-2 p-2"
                        >
                          LinkedIn
                          <span className="sr-only"> (opens in new tab)</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-surface border border-border p-8">
                <p className="font-mono text-xs uppercase tracking-widest text-amber mb-4">
                  Why trust this blueprint?
                </p>
                <ul className="space-y-4 text-sm text-muted-foreground">
                  <li>- Built from 12+ production deployments, not theory</li>
                  <li>- Covers the integration pitfalls most guides skip</li>
                  <li>- Includes a 4-week pilot plan you can start tomorrow</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="border-t border-border bg-surface/30">
          <div className="max-w-5xl mx-auto px-6 py-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="space-y-10"
            >
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-amber block">
                  Who Built This
                </span>
                <h2 className="font-serif text-3xl md:text-headline text-cream mt-3">
                  We build production AI systems for a living.
                </h2>
                <p className="text-muted-foreground mt-4 max-w-2xl">
                  The blueprint comes from the same team that ships AI infrastructure for B2B
                  companies. Here's what our clients say:
                </p>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                {testimonials.map((testimonial, i) => (
                  <motion.div
                    key={`${testimonial.author}-${i}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
                    className="bg-background border border-border p-6"
                  >
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      “{testimonial.quote}”
                    </p>
                    <div className="flex items-center gap-3 mt-6">
                      <Image
                        src={testimonial.image}
                        alt={`${testimonial.author} headshot`}
                        width={40}
                        height={40}
                        className="rounded-full border border-border"
                      />
                      <div>
                        <p className="text-sm text-cream">{testimonial.author}</p>
                        <p className="text-xs text-muted-foreground">
                          {testimonial.role} · {testimonial.company}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <Security />

        {/* Final CTA */}
        <section className="border-t border-border bg-surface/30">
          <div className="max-w-5xl mx-auto px-6 py-16 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h2 className="font-serif text-3xl text-cream">
                Get the blueprint. Start your pilot this week.
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Stop losing accounts you could have saved. The complete system in one 17-page PDF.
              </p>
              <div className="max-w-md mx-auto space-y-3">
                <Suspense fallback={<div className="h-14 bg-surface animate-pulse" />}>
                  <LeadCaptureForm
                    asset={ASSET_ID}
                    redirectTo={redirectTo}
                    buttonText="Get the Churn Blueprint"
                  />
                </Suspense>
                <p className="text-xs text-muted-foreground font-mono">No sales pitch.</p>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <MinimalFooter />
    </div>
  );
}
