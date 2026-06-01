"use client";

import { CalButton } from "@/components/ui/cal-button";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, BadgePercent, LineChart, ShieldCheck } from "lucide-react";

const bullets = [
  {
    title: "Discounted first install",
    icon: BadgePercent
  },
  {
    title: "Before/after workflow numbers",
    icon: LineChart
  },
  {
    title: "No fake testimonials or inflated claims",
    icon: ShieldCheck
  }
];

export function LocalProof() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <div ref={sectionRef} className="py-32 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-fine opacity-30" />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <div className="bg-surface border border-border rounded-xl p-8 md:p-12 shadow-sm">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="font-mono text-xs uppercase tracking-widest text-amber mb-4 block"
          >
            Local Proof
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-headline text-cream mb-6 max-w-3xl"
          >
            Looking for 3 founding Branson clients.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-muted-foreground leading-relaxed max-w-3xl mb-10"
          >
            I&apos;m currently installing a small number of local automation systems at a reduced
            setup price in exchange for honest feedback, before/after numbers, and permission to
            publish the result as a local case study.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid gap-4 sm:grid-cols-3 mb-10"
          >
            {bullets.map((bullet) => (
              <div
                key={bullet.title}
                className="flex items-start gap-3 p-4 bg-background border border-border rounded-lg"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-md bg-amber/10 text-amber shrink-0">
                  <bullet.icon className="h-4 w-4" />
                </span>
                <span className="text-sm text-cream/90 leading-snug">{bullet.title}</span>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <CalButton className="group inline-flex items-center justify-center gap-2 bg-amber text-amber-foreground hover:bg-amber-muted text-base h-14 px-8 rounded-md border-0 transition-colors">
              Apply for Founding Client Pricing
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </CalButton>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
