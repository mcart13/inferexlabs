"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { SendIcon, CheckIcon, CheckedIcon } from "@/components/ui/animated-icons";

const steps = [
  {
    title: "Free Workflow Teardown",
    description:
      "We review where inquiries, admin tasks, or handoffs are getting dropped and pick one workflow worth fixing.",
    details: ["20-minute call", "One workflow", "Clear recommendation"]
  },
  {
    title: "Fixed-Scope Setup",
    description: "I build the smallest useful system: capture, automate, notify, and track.",
    details: ["5–10 business days", "Simple tools", "No bloated app"]
  },
  {
    title: "Test & Train",
    description:
      "We test it with real inquiries or admin tasks, adjust the workflow, and document how to use it.",
    details: ["Real scenarios", "Owner review", "Team handoff"]
  },
  {
    title: "Monthly Tune-Up",
    description:
      "If it is useful, I monitor it, make small improvements, and quote new workflows separately.",
    details: ["Maintenance", "Small fixes", "Optional expansion"]
  }
];

export function Sprint() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <div ref={sectionRef} className="relative py-32 bg-surface-elevated">
      {/* Background */}
      <div className="absolute inset-0 bg-dots opacity-40" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="h-10 w-10 bg-amber rounded-md flex items-center justify-center">
              <SendIcon size={16} color="hsl(0 0% 100%)" />
            </div>
            <span className="font-mono text-xs uppercase tracking-widest text-amber">
              The Process
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-headline text-cream mb-4"
          >
            One useful workflow installed first.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-muted-foreground"
          >
            No giant software project. We start with one workflow that is costing time, leads, or
            follow-up quality, then build only what is needed.
          </motion.p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[19px] md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

          <div className="space-y-12">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
                className={`relative grid md:grid-cols-2 gap-8 md:gap-16 ${
                  i % 2 === 0 ? "" : "md:direction-rtl"
                }`}
              >
                {/* Timeline node */}
                <div className="absolute left-0 md:left-1/2 top-0 md:-translate-x-1/2 z-10">
                  <div className="h-10 w-10 bg-background border-2 border-amber rounded-md flex items-center justify-center font-mono text-sm text-amber">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                </div>

                {/* Content */}
                <div
                  className={`pl-16 md:pl-0 ${
                    i % 2 === 0 ? "md:pr-16 md:text-right" : "md:col-start-2 md:pl-16"
                  }`}
                >
                  <div
                    className={`bg-surface border border-border rounded-lg p-8 hover:border-amber/30 transition-colors ${
                      i % 2 === 0 ? "" : "md:direction-ltr"
                    }`}
                  >
                    <h3 className="font-serif text-2xl text-cream mb-3">{step.title}</h3>

                    <p className="text-muted-foreground mb-6 leading-relaxed">{step.description}</p>

                    <div className={`flex flex-wrap gap-3 ${i % 2 === 0 ? "md:justify-end" : ""}`}>
                      {step.details.map((detail) => (
                        <span
                          key={detail}
                          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground"
                        >
                          <CheckIcon size={12} className="text-amber" />
                          {detail}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* End marker */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="relative mt-12"
          >
            <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2">
              <div className="h-10 w-10 bg-amber rounded-md flex items-center justify-center">
                <CheckedIcon size={20} color="hsl(0 0% 100%)" strokeWidth={2.5} />
              </div>
            </div>
            <div className="pl-16 md:pl-0 md:text-center pt-2 md:pt-12">
              <span className="font-mono text-sm uppercase tracking-wider text-amber">
                Workflow Live
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
