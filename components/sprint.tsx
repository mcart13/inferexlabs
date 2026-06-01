"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { SendIcon, CheckIcon, CheckedIcon } from "@/components/ui/animated-icons";

const steps = [
  {
    week: "Week 1",
    title: "Discovery & Roadmap",
    description:
      "Deep dive into your operations. We map processes, identify AI opportunities, and build a prioritized roadmap based on ROI potential.",
    details: ["Stakeholder interviews", "Data audit", "Opportunity scoring"],
    status: "discovery"
  },
  {
    week: "Weeks 2-3",
    title: "Pilot Development",
    description:
      "We build and deploy a working pilot that demonstrates value. Real data, real integration with your systems.",
    details: ["Model development", "Integration work", "Testing & validation"],
    status: "build"
  },
  {
    week: "Week 4",
    title: "Launch & Handoff",
    description:
      "Production deployment with monitoring, documentation, and team training. You own the solution.",
    details: ["Production deploy", "Dashboard setup", "Team training"],
    status: "deliver"
  }
];

export function Sprint() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <div ref={sectionRef} className="relative py-32 bg-surface">
      {/* Background */}
      <div className="absolute inset-0 bg-dots opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="h-10 w-10 bg-amber flex items-center justify-center">
              <SendIcon size={16} color="hsl(0 0% 2%)" />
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
            Pilot to production in 4 weeks.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-muted-foreground"
          >
            No indefinite consulting. We build, test, and deploy working AI solutions with clear
            deliverables at each phase.
          </motion.p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[19px] md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

          <div className="space-y-12">
            {steps.map((step, i) => (
              <motion.div
                key={step.week}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
                className={`relative grid md:grid-cols-2 gap-8 md:gap-16 ${
                  i % 2 === 0 ? "" : "md:direction-rtl"
                }`}
              >
                {/* Timeline node */}
                <div className="absolute left-0 md:left-1/2 top-0 md:-translate-x-1/2 z-10">
                  <div className="h-10 w-10 bg-background border-2 border-amber flex items-center justify-center font-mono text-sm text-amber">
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
                    className={`bg-background border border-border p-8 hover:border-amber/30 transition-colors ${
                      i % 2 === 0 ? "" : "md:direction-ltr"
                    }`}
                  >
                    <div
                      className={`flex items-center gap-3 mb-4 ${
                        i % 2 === 0 ? "md:justify-end" : ""
                      }`}
                    >
                      <span className="font-mono text-[10px] uppercase tracking-widest text-amber">
                        {step.week}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl text-cream mb-3">{step.title}</h3>

                    <p className="text-muted-foreground mb-6 leading-relaxed">{step.description}</p>

                    <div className={`flex flex-wrap gap-3 ${i % 2 === 0 ? "md:justify-end" : ""}`}>
                      {step.details.map((detail) => (
                        <span
                          key={detail}
                          className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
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
              <div className="h-10 w-10 bg-amber flex items-center justify-center">
                <CheckedIcon size={20} color="hsl(0 0% 2%)" strokeWidth={2.5} />
              </div>
            </div>
            <div className="pl-16 md:pl-0 md:text-center pt-2 md:pt-12">
              <span className="font-mono text-sm uppercase tracking-wider text-amber">
                Production Ready
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
