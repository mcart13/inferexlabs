"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { MinimalHeader } from "@/components/landing/minimal-header";
import { MinimalFooter } from "@/components/landing/minimal-footer";
import { CalButton } from "@/components/ui/cal-button";
import { Security } from "@/components/security";
import { config } from "@/lib/config";
import {
  Calendar,
  Target,
  Route,
  AlertCircle,
  Building2,
  Users,
  CheckCircle2,
  ArrowRight,
  Clock,
  Zap
} from "lucide-react";

// TODO: Update this when pilot pricing is finalized
const PILOT_STARTING_PRICE = "$5,000";

const problemBullets = [
  "Vendors pitch solutions before understanding your data.",
  "Internal teams are stretched thin on existing roadmaps.",
  "You've seen AI demos. You need a production system.",
  "The ROI case is unclear until you map it to a real workflow."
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

export function TeardownLanding() {
  // Fire tracking event for book teardown clicks
  const handleBookClick = () => {
    if (typeof window !== "undefined" && (window as any).dataLayer) {
      (window as any).dataLayer.push({
        event: "book_teardown_click",
        source: "teardown_landing"
      });
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <MinimalHeader />

      <main className="flex-1 pt-16">
        {/* Hero */}
        <section className="relative overflow-hidden">
          {/* Background effects */}
          <div className="absolute inset-0 bg-grid opacity-20" />
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-amber/5 rounded-full blur-[180px] pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto px-6 py-20 lg:py-28">
            <div className="text-center mb-12">
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-block font-mono text-xs uppercase tracking-widest text-amber border border-amber/30 px-3 py-1.5 bg-amber/5 mb-6"
              >
                Free 15-min Call
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-serif text-4xl md:text-5xl lg:text-display text-cream mb-6"
              >
                Find your highest-ROI AI opportunity in 15 minutes.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
              >
                Stop guessing where AI fits. Get a clear implementation path for one workflow, with
                data requirements and realistic timelines.
              </motion.p>
            </div>

            {/* Main content grid */}
            <div className="grid gap-8 lg:grid-cols-5 lg:gap-12">
              {/* Left: Who it's for + What you get */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="lg:col-span-2 space-y-8"
              >
                {/* Who it's for */}
                <div className="bg-surface border border-border p-6">
                  <h2 className="font-mono text-xs uppercase tracking-widest text-amber mb-4">
                    Who It's For
                  </h2>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3 text-sm text-cream">
                      <Building2 className="h-4 w-4 text-muted-foreground shrink-0" />
                      CTO / CIO / VP Engineering
                    </li>
                    <li className="flex items-center gap-3 text-sm text-cream">
                      <Users className="h-4 w-4 text-muted-foreground shrink-0" />
                      50–500 person companies
                    </li>
                    <li className="flex items-center gap-3 text-sm text-muted-foreground">
                      <span className="h-4 w-4 shrink-0" />
                      SaaS, Healthcare, Finance
                    </li>
                  </ul>
                </div>

                {/* What you'll get */}
                <div className="bg-surface border border-border p-6">
                  <h2 className="font-mono text-xs uppercase tracking-widest text-amber mb-4">
                    What You'll Get
                  </h2>
                  <ul className="space-y-4">
                    {[
                      {
                        icon: Target,
                        title: "One AI use case scoped",
                        desc: "With data requirements, integration points, and expected ROI"
                      },
                      {
                        icon: Route,
                        title: "Technical architecture sketch",
                        desc: "How it connects to your CRM, ERP, or data warehouse"
                      },
                      {
                        icon: AlertCircle,
                        title: "Honest feasibility assessment",
                        desc: "What's realistic in 4 weeks vs. what needs more time"
                      }
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <item.icon className="h-5 w-5 text-amber shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm text-cream font-medium">{item.title}</p>
                          <p className="text-xs text-muted-foreground">{item.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Pricing transparency */}
                <div className="p-4 border-l-2 border-amber bg-amber/5">
                  <p className="text-sm text-muted-foreground">
                    <span className="text-cream font-medium">No obligation.</span> If there's a fit,
                    pilot projects start at {PILOT_STARTING_PRICE}.
                  </p>
                </div>
              </motion.div>

              {/* Right: Cal Embed Area */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="lg:col-span-3"
              >
                <div className="bg-surface border border-amber/20 p-6 lg:p-8 relative">
                  <div className="absolute -top-3 left-6 bg-amber text-background px-3 py-1 font-mono text-[10px] uppercase tracking-wider">
                    Pick a Time
                  </div>

                  <div className="text-center mb-8">
                    <Calendar className="h-12 w-12 text-amber mx-auto mb-4 opacity-50" />
                    <h3 className="font-serif text-xl text-cream mb-2">AI Opportunity Teardown</h3>
                    <p className="text-sm text-muted-foreground">
                      15 minutes with an AI implementation engineer
                    </p>
                  </div>

                  {/* Benefits */}
                  <ul className="space-y-2 mb-8">
                    {[
                      "No sales pitch",
                      "Come with a specific workflow in mind",
                      "Leave with actionable next steps"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  {/* Cal.com Button */}
                  <CalButton
                    onClick={handleBookClick}
                    className="group w-full bg-amber text-background hover:bg-cream font-mono text-sm uppercase tracking-wider h-14 px-8 transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Book Your Teardown</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </CalButton>

                  <p className="text-xs text-muted-foreground text-center mt-4 font-mono">
                    Free • 15 min • No obligation
                  </p>
                </div>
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
                  You know AI could help, but where do you start?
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
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-surface border border-border p-6 lg:p-8"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-10 w-10 bg-amber/10 border border-amber/30 flex items-center justify-center">
                    <Zap className="h-5 w-5 text-amber" />
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-widest text-amber">
                      The Teardown
                    </p>
                    <p className="text-sm text-muted-foreground">15 min to clarity</p>
                  </div>
                </div>
                <p className="text-cream leading-relaxed">
                  In one call, we'll map a specific workflow, identify the data you need, and tell
                  you honestly whether AI makes sense for it. No pitch. No follow-up spam.
                </p>
                <div className="mt-6 pt-6 border-t border-border">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4 text-amber" />
                    <span>Takes 15 minutes. You'll leave with a clear next step.</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="border-t border-border">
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
                  Who We've Helped
                </span>
                <h2 className="font-serif text-3xl md:text-headline text-cream mt-3">
                  We build production AI systems for a living.
                </h2>
                <p className="text-muted-foreground mt-4 max-w-2xl">
                  The teardown comes from the same team that ships AI infrastructure for B2B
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
                    className="bg-surface border border-border p-6"
                  >
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      "{testimonial.quote}"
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

        {/* Security */}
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
                15 minutes. One workflow. Zero commitment.
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                See exactly where AI fits in your operations. No pitch, no follow-up spam. If
                there's a fit, pilots start at {PILOT_STARTING_PRICE}.
              </p>
              <CalButton
                onClick={handleBookClick}
                className="group bg-amber text-background hover:bg-cream font-mono text-sm uppercase tracking-wider h-14 px-8 transition-colors inline-flex items-center justify-center gap-2"
              >
                <span>Book Your Free Teardown</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </CalButton>
              <p className="text-xs text-muted-foreground font-mono">
                Free • 15 min • No obligation
              </p>
            </motion.div>
          </div>
        </section>
      </main>

      <MinimalFooter />
    </div>
  );
}
