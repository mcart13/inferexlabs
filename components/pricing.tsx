"use client";

import { CalButton } from "@/components/ui/cal-button";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { CheckIcon, ArrowRightIcon, ZapIcon } from "@/components/ui/animated-icons";

const pricing = [
  {
    title: "Missed Inquiry Recovery",
    timeline: "5–7 business days",
    price: "$750",
    period: " setup",
    monthly: "$199/mo",
    description: "Capture missed calls, forms, emails, and texts, then trigger fast follow-up.",
    bullets: [
      "Missed-call text-back",
      "Web form/email capture",
      "Follow-up templates",
      "Daily lead digest"
    ],
    highlight: true,
    badge: "Best First Step"
  },
  {
    title: "Workflow Fix",
    timeline: "10 business days",
    price: "$1,500",
    period: " setup",
    monthly: "$350/mo",
    description: "Automate one recurring admin, booking, or follow-up workflow.",
    bullets: [
      "One workflow mapped and rebuilt",
      "Simple dashboard or tracker",
      "Basic integrations",
      "Team handoff"
    ],
    highlight: false
  },
  {
    title: "Ops System",
    timeline: "2–3 weeks",
    price: "$3,500",
    period: " setup",
    monthly: "$750/mo",
    description: "Connect 2–3 workflows into a more complete operating system.",
    bullets: [
      "Multiple workflows",
      "Owner dashboard",
      "Integrations and reporting",
      "Monthly optimization"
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
            Clear local packages. No bloated software.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            Start with one workflow. Fixed setup cost, a simple monthly plan, and the option to
            expand only when it is worth it.
          </motion.p>
        </div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-3 gap-6">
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
                  <div className="flex items-center gap-1.5 bg-amber px-3 py-1.5 rounded-md font-mono text-[10px] uppercase tracking-wider text-amber-foreground">
                    <ZapIcon size={12} color="hsl(0 0% 100%)" strokeWidth={2.5} />
                    {item.badge}
                  </div>
                </div>
              )}

              <div
                className={`h-full flex flex-col bg-surface border rounded-lg transition-all ${
                  item.highlight
                    ? "border-amber/50 shadow-md shadow-amber/5"
                    : "border-border hover:border-amber/30 hover:shadow-sm"
                }`}
              >
                {/* Header */}
                <div className="p-8 pb-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-serif text-2xl text-cream">{item.title}</h3>
                    <span className="text-[10px] uppercase tracking-wider px-2 py-1 bg-background border border-border rounded-md text-muted-foreground whitespace-nowrap">
                      {item.timeline}
                    </span>
                  </div>

                  <div className="flex items-baseline gap-1 mb-1">
                    <span className="font-serif text-4xl text-cream">{item.price}</span>
                    <span className="text-sm text-muted-foreground">{item.period}</span>
                  </div>
                  <p className="text-sm text-amber font-medium mb-4">then {item.monthly}</p>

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
                          className={`h-5 w-5 rounded-md flex items-center justify-center shrink-0 ${
                            item.highlight
                              ? "bg-amber/15 text-amber"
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
                    className={`w-full flex items-center justify-center gap-2 text-sm h-12 rounded-md transition-all ${
                      item.highlight
                        ? "bg-amber text-amber-foreground hover:bg-amber-muted"
                        : "bg-background border border-border text-cream hover:border-amber/50 hover:text-amber"
                    }`}
                  >
                    Book Workflow Teardown
                    <ArrowRightIcon size={12} className="text-current" />
                  </CalButton>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Founding client + support boundary notes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-10 grid gap-4 md:grid-cols-2"
        >
          <div className="p-6 bg-surface border border-amber/30 rounded-lg">
            <p className="font-mono text-[10px] uppercase tracking-widest text-amber mb-2">
              Founding Branson Client Offer
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              First 3 local installs are{" "}
              <span className="text-cream">$500 setup + $199/month for 90 days</span> in exchange
              for honest feedback and permission to publish a before/after case study.
            </p>
          </div>
          <div className="p-6 bg-surface border border-border rounded-lg">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
              What Monthly Plans Include
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Monitoring, small fixes, and workflow adjustments. New workflows and major changes are
              quoted separately.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
