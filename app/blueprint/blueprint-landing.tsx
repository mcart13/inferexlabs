"use client";

import { Suspense } from "react";
import { motion } from "framer-motion";
import { MinimalHeader } from "@/components/landing/minimal-header";
import { MinimalFooter } from "@/components/landing/minimal-footer";
import { LeadCaptureForm } from "@/components/landing/lead-capture-form";
import { AnimatedPdfPreview } from "@/components/landing/animated-pdf-preview";
import { config } from "@/lib/config";
import { Shield, Lock, UserCheck, CheckCircle2 } from "lucide-react";

const ASSET_ID = "ai_blueprint";

export function BlueprintLanding() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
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
                    AI Isn't Magic.
                    <br />
                    <span className="text-gradient-amber">It's a System.</span>
                  </h1>

                  <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-lg">
                    Download the AI Implementation Blueprint: a practical, production-oriented
                    framework for CTOs and engineering leaders to ship one high-ROI AI workflow.
                  </p>
                </div>

                {/* Form */}
                <div className="space-y-4">
                  <Suspense fallback={<div className="h-14 bg-surface animate-pulse" />}>
                    <LeadCaptureForm
                      asset={ASSET_ID}
                      redirectTo="/blueprint/thank-you"
                      buttonText="Get the Blueprint"
                    />
                  </Suspense>
                  <p className="text-xs text-muted-foreground font-mono">
                    Work email required. No spam, ever.
                  </p>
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
                Manual processes are costing more than you think.
              </h2>
              <ul className="space-y-4">
                {[
                  "Hours lost to repeatable analysis and data entry.",
                  "Lagging indicators lead to reactive decisions.",
                  "Ad-hoc scripts and spreadsheets don't scale.",
                  "Most 'AI projects' fail at data + integration."
                ].map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.1 + i * 0.1 }}
                    className="flex items-start gap-4 text-muted-foreground"
                  >
                    <span className="text-amber font-mono text-sm mt-0.5">—</span>
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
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
                The Solution
              </span>
              <h2 className="font-serif text-3xl md:text-headline text-cream mb-6">
                A practical approach to shipping AI in production.
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                This blueprint gives you the framework we use with mid-market SaaS, Healthcare, and
                Finance companies to identify, scope, and deploy AI workflows that actually work.
              </p>
              <ul className="space-y-3">
                {[
                  "How to pick the first use case",
                  "What data you actually need",
                  "How to integrate outputs into real workflows"
                ].map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.1 + i * 0.1 }}
                    className="flex items-center gap-3 text-cream"
                  >
                    <CheckCircle2 className="h-5 w-5 text-amber shrink-0" />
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
                  { step: "01", title: "Enter work email", desc: "No personal emails, please." },
                  { step: "02", title: "Get the PDF instantly", desc: "Direct download." },
                  {
                    step: "03",
                    title: "Identify your pilot",
                    desc: "Use it to find 1 opportunity + success metrics."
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
                  Built by engineers, for engineering leaders.
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We're not consultants who hand off slide decks. We're engineers who ship
                  production AI systems. Our work integrates directly with your stack like CRMs, ERPs,
                  data warehouses and delivers measurable results.
                </p>
                <div className="flex items-center gap-6 pt-4 border-t border-border">
                  <a
                    href="https://github.com/mcart13"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs uppercase tracking-wider text-muted-foreground hover:text-amber transition-colors"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://linkedin.com/company/inferex-labs"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs uppercase tracking-wider text-muted-foreground hover:text-amber transition-colors"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>

              <div className="relative">
                <div className="aspect-square max-w-sm mx-auto lg:mx-0 lg:ml-auto relative">
                  <div className="absolute inset-0 bg-surface border border-border" />
                  <div className="absolute inset-4 bg-background border border-border/50 flex items-center justify-center">
                    <div className="text-center">
                      <div className="h-20 w-20 bg-amber flex items-center justify-center mx-auto mb-4">
                        <span className="font-mono text-background text-2xl font-bold">IX</span>
                      </div>
                      <p className="font-serif text-xl text-cream">{config.brandName}</p>
                      <p className="text-sm text-muted-foreground mt-1">AI Implementation</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Security & Trust */}
        <section className="border-t border-border bg-surface/30">
          <div className="max-w-5xl mx-auto px-6 py-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <span className="font-mono text-xs uppercase tracking-widest text-amber mb-4 block">
                Security
              </span>
              <h2 className="font-serif text-3xl md:text-headline text-cream mb-8">
                Security-first by default.
              </h2>
              <div className="grid gap-6 md:grid-cols-3">
                {[
                  {
                    icon: Shield,
                    title: "NDA-first engagements",
                    desc: "Every project starts with legal protection."
                  },
                  {
                    icon: Lock,
                    title: "Isolated environments",
                    desc: "Your data never touches shared infrastructure."
                  },
                  {
                    icon: UserCheck,
                    title: "Compliance-aligned",
                    desc: "Processes aligned with SOC 2 / GDPR principles."
                  }
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
                    className="p-6 bg-background border border-border"
                  >
                    <item.icon className="h-8 w-8 text-amber mb-4" />
                    <h3 className="font-mono text-sm uppercase tracking-wider text-cream mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="border-t border-border">
          <div className="max-w-3xl mx-auto px-6 py-20 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <h2 className="font-serif text-3xl md:text-headline text-cream">
                Ready to ship your first AI workflow?
              </h2>
              <p className="text-lg text-muted-foreground max-w-lg mx-auto">
                Get the blueprint and start mapping your pilot project today.
              </p>
              <div className="max-w-md mx-auto">
                <Suspense fallback={<div className="h-14 bg-surface animate-pulse" />}>
                  <LeadCaptureForm
                    asset={ASSET_ID}
                    redirectTo="/blueprint/thank-you"
                    buttonText="Get the Blueprint"
                  />
                </Suspense>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <MinimalFooter />
    </div>
  );
}
