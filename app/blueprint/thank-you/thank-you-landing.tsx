"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { MinimalHeader } from "@/components/landing/minimal-header";
import { MinimalFooter } from "@/components/landing/minimal-footer";
import { CalButton } from "@/components/ui/cal-button";
import { config } from "@/lib/config";
import {
  Download,
  Calendar,
  CheckCircle2,
  ArrowRight,
  FileText,
  Target,
  Route,
  AlertCircle
} from "lucide-react";

export function ThankYouLanding() {
  // Fire tracking event for book teardown clicks
  const handleBookClick = () => {
    if (typeof window !== "undefined" && (window as any).dataLayer) {
      (window as any).dataLayer.push({
        event: "book_teardown_click",
        source: "blueprint_thank_you"
      });
    }
  };

  // Fire tracking event for PDF downloads
  const handleDownloadClick = () => {
    if (typeof window !== "undefined" && (window as any).dataLayer) {
      (window as any).dataLayer.push({
        event: "blueprint_download_click",
        source: "blueprint_thank_you"
      });
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <MinimalHeader />

      <main className="flex-1 pt-16">
        {/* Hero: Confirmation + Primary CTA */}
        <section className="relative overflow-hidden">
          {/* Background effects */}
          <div className="absolute inset-0 bg-grid opacity-20" />
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-amber/5 rounded-full blur-[180px] pointer-events-none" />

          <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 lg:py-28">
            {/* Success badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="flex items-center justify-center gap-3 mb-8"
            >
              <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-4 py-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span className="font-mono text-xs uppercase tracking-wider text-emerald-400">
                  Success
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-center max-w-2xl mx-auto mb-12"
            >
              <h1 className="font-serif text-4xl md:text-5xl text-cream mb-4">
                Your blueprint is ready.
              </h1>
              <p className="text-lg text-muted-foreground">
                We also offer a free 15-minute AI Opportunity Teardown (no pitch).
              </p>
            </motion.div>

            {/* Two-column: Cal Embed + Download */}
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
              {/* Primary: Book the Teardown */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-surface border border-amber/20 p-6 lg:p-8 relative"
              >
                <div className="absolute -top-3 left-6 bg-amber text-background px-3 py-1 font-mono text-[10px] uppercase tracking-wider">
                  Recommended
                </div>

                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-3">
                    <Calendar className="h-5 w-5 text-amber" />
                    <h2 className="font-mono text-sm uppercase tracking-wider text-cream">
                      Book Your AI Teardown
                    </h2>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    15 minutes. No pitch. Get a clear picture of one AI opportunity in your
                    business.
                  </p>
                </div>

                {/* What you'll get */}
                <ul className="space-y-3 mb-8">
                  {[
                    { icon: Target, text: "One workflow mapped" },
                    { icon: Route, text: "Data sources + integration path" },
                    { icon: AlertCircle, text: "Risks + next steps" }
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-cream">
                      <item.icon className="h-4 w-4 text-amber shrink-0" />
                      {item.text}
                    </li>
                  ))}
                </ul>

                {/* Cal.com Button */}
                <CalButton
                  onClick={handleBookClick}
                  className="group w-full bg-amber text-background hover:bg-cream font-mono text-sm uppercase tracking-wider h-14 px-8 transition-colors flex items-center justify-center gap-2"
                >
                  <span>Book Free Teardown</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </CalButton>

                <p className="text-xs text-muted-foreground text-center mt-4 font-mono">
                  Pick a time that works for you
                </p>
              </motion.div>

              {/* Secondary: Download PDF */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="bg-surface border border-border p-6 lg:p-8"
              >
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-3">
                    <FileText className="h-5 w-5 text-amber" />
                    <h2 className="font-mono text-sm uppercase tracking-wider text-cream">
                      Download Your Blueprint
                    </h2>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    The AI Implementation Blueprint is ready for immediate download.
                  </p>
                </div>

                {/* PDF Preview */}
                <div className="aspect-[8.5/11] max-h-48 bg-background border border-border/50 relative overflow-hidden mb-6 mx-auto">
                  <div className="absolute inset-0 p-4">
                    <div className="h-2 w-16 bg-amber/30 mb-3" />
                    <div className="space-y-1.5">
                      <div className="h-1 w-full bg-border" />
                      <div className="h-1 w-4/5 bg-border" />
                      <div className="h-1 w-3/5 bg-border" />
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 opacity-20">
                    <FileText className="h-8 w-8 text-amber" />
                  </div>
                </div>

                {/* Download Button */}
                <a
                  href="/ai-implementation-blueprint.pdf"
                  download="AI-Implementation-Blueprint.pdf"
                  onClick={handleDownloadClick}
                  className="group w-full bg-background border border-border hover:border-amber/30 text-cream font-mono text-sm uppercase tracking-wider h-14 px-8 transition-colors flex items-center justify-center gap-2"
                >
                  <Download className="h-4 w-4" />
                  <span>Download the Blueprint (PDF)</span>
                </a>
              </motion.div>
            </div>
          </div>
        </section>

        {/* What Happens Next */}
        <section className="border-t border-border bg-surface/30">
          <div className="max-w-5xl mx-auto px-6 py-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-2xl mx-auto"
            >
              <span className="font-mono text-xs uppercase tracking-widest text-amber mb-4 block">
                What Happens Next
              </span>
              <h2 className="font-serif text-2xl md:text-3xl text-cream mb-4">
                If there's a fit, we'll recommend a fixed-scope pilot.
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                No lengthy proposals. No vague timelines. Just a clear scope with measurable success
                criteria starting at $5,000 for a single workflow pilot.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Bottom CTA repeat */}
        <section className="border-t border-border">
          <div className="max-w-3xl mx-auto px-6 py-16 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h2 className="font-serif text-2xl md:text-3xl text-cream">
                Ready to talk specifics?
              </h2>
              <CalButton
                onClick={handleBookClick}
                className="inline-flex items-center gap-2 bg-amber text-background hover:bg-cream font-mono text-sm uppercase tracking-wider h-14 px-8 transition-colors"
              >
                <Calendar className="h-4 w-4" />
                <span>Book Your AI Teardown</span>
              </CalButton>
            </motion.div>
          </div>
        </section>
      </main>

      <MinimalFooter />
    </div>
  );
}
