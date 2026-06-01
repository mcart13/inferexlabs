"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, Lock, Eye, FileSearch, UserCheck } from "lucide-react";

const practices = [
  {
    title: "Human-in-the-loop",
    description: "Critical decisions always route through human approval.",
    icon: UserCheck
  },
  {
    title: "Least-privilege",
    description: "Scoped access and time-bound credentials for all systems.",
    icon: Lock
  },
  {
    title: "Full Audit Trails",
    description: "Complete logging with model versioning for every operation.",
    icon: FileSearch
  },
  {
    title: "Data Isolation",
    description: "Your data never trains shared models. Enterprise-grade separation.",
    icon: Eye
  },
  {
    title: "Bring Your Own Keys",
    description: "Use your own AI vendor accounts and API keys.",
    icon: Shield
  }
];

export function Security() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <div ref={sectionRef} className="py-32 bg-background border-t border-border relative">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-amber/5 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid gap-16 lg:grid-cols-12 lg:items-start">
          {/* Left content */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <span className="font-mono text-xs uppercase tracking-widest text-amber">
                Security
              </span>

              <h2 className="font-serif text-headline text-cream">
                Enterprise-grade,
                <br />
                <span className="text-muted-foreground">built in by default.</span>
              </h2>

              <p className="text-lg text-muted-foreground leading-relaxed">
                We treat your operational data with the same care you do. Every AI solution ships
                with review gates, full traceability, and compliance-ready controls.
              </p>
            </motion.div>

            {/* Important callout */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-10 p-6 bg-surface border-l-2 border-amber"
            >
              <p className="font-serif text-lg text-cream mb-2">
                AI augments your team. It doesn't replace human judgment.
              </p>
              <p className="text-sm text-muted-foreground">
                Our solutions automate the mundane so your people can focus on decisions that
                matter.
              </p>
            </motion.div>
          </div>

          {/* Right - practices grid */}
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="space-y-4">
              {practices.map((practice, i) => (
                <motion.div
                  key={practice.title}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
                  className="group flex items-start gap-5 p-6 bg-surface border border-border hover:border-amber/30 transition-colors"
                >
                  <div className="h-12 w-12 bg-background border border-border flex items-center justify-center text-muted-foreground group-hover:text-amber group-hover:border-amber/30 transition-colors shrink-0">
                    <practice.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-mono text-sm uppercase tracking-wider text-cream mb-1">
                      {practice.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{practice.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
