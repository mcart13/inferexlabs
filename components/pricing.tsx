"use client";

import { config } from "@/lib/config";
import { ButtonLink } from "@/components/ui/button";
import { CalButton } from "@/components/ui/cal-button";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { CheckIcon, ArrowRightIcon, ZapIcon } from "@/components/ui/animated-icons";

const pricing = [
  {
    title: "AI Opportunity Audit",
    timeline: "1 week",
    price: "$5,000",
    description:
      "Identify the highest-ROI AI opportunities in your operations. Walk away with a prioritized roadmap, not a sales pitch.",
    bullets: [
      "Process & data assessment",
      "AI opportunity identification",
      "Prioritized implementation roadmap"
    ],
    highlight: false,
    badge: "Start Here"
  },
  {
    title: "Strategic AI Pilot",
    timeline: "4–6 weeks",
    price: "$10,000",
    description:
      "A working proof-of-concept deployed against real data. Prove value before committing to full implementation.",
    bullets: [
      "Production-ready pilot build",
      "Integration with your stack",
      "Measurable success criteria"
    ],
    highlight: true,
    badge: "Most Popular"
  },
  {
    title: "Implementation Retainer",
    timeline: "Monthly",
    price: "$8,000",
    period: "/mo",
    description:
      "Full implementation of your AI roadmap. One major project per month with ongoing support and iteration.",
    bullets: ["Production AI deployment", "System integrations", "Training & documentation"],
    highlight: false
  },
  {
    title: "Growth Retainer",
    timeline: "Monthly",
    price: "$15,000",
    period: "/mo",
    description:
      "Accelerated AI transformation. Multiple projects in parallel with dedicated resources and priority support.",
    bullets: [
      "Multiple concurrent projects",
      "Priority response time",
      "Quarterly strategy reviews"
    ],
    highlight: false
  }
];

export function Pricing() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <div ref={sectionRef} className="py-32 bg-background relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-amber/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="font-mono text-xs uppercase tracking-widest text-amber mb-4 block"
          >
            Pricing
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-headline text-cream mb-4"
          >
            Clear scope. Clear numbers.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            Audit → Pilot → Retainer. Prove value at every step before committing to more.
          </motion.p>
        </div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {pricing.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
              className={`relative group ${item.highlight ? "lg:-mt-4 lg:mb-4" : ""}`}
            >
              {/* Badge */}
              {item.badge && (
                <div className="absolute -top-4 left-6 z-10">
                  <div className="flex items-center gap-1.5 bg-amber px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-background">
                    <ZapIcon size={12} color="hsl(0 0% 2%)" strokeWidth={2.5} />
                    {item.badge}
                  </div>
                </div>
              )}

              <div
                className={`h-full flex flex-col bg-surface border transition-all ${
                  item.highlight
                    ? "border-amber/50 shadow-lg shadow-amber/5"
                    : "border-border hover:border-amber/30"
                }`}
              >
                {/* Header */}
                <div className="p-8 pb-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-serif text-2xl text-cream">{item.title}</h3>
                    <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-1 bg-background border border-border text-muted-foreground whitespace-nowrap">
                      {item.timeline}
                    </span>
                  </div>

                  <div className="flex items-baseline gap-1 mb-4">
                    <span className="font-serif text-4xl text-cream">{item.price}</span>
                    {item.period && (
                      <span className="font-mono text-sm text-muted-foreground">{item.period}</span>
                    )}
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Divider */}
                <div className="mx-8 h-px bg-border" />

                {/* Features */}
                <div className="p-8 flex-1">
                  <ul className="space-y-4">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <div
                          className={`h-5 w-5 flex items-center justify-center shrink-0 ${
                            item.highlight
                              ? "bg-amber/20 text-amber"
                              : "bg-surface-elevated text-muted-foreground"
                          }`}
                        >
                          <CheckIcon size={12} className="text-current" />
                        </div>
                        <span className="text-sm text-cream/80">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <div className="p-8 pt-0">
                  <CalButton
                    className={`w-full flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-wider h-12 rounded-none transition-all ${
                      item.highlight
                        ? "bg-amber text-background hover:bg-cream"
                        : "bg-background border border-border text-cream hover:border-amber/50 hover:text-amber"
                    }`}
                  >
                    Book Discovery Call
                    <ArrowRightIcon size={12} className="text-current" />
                  </CalButton>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
