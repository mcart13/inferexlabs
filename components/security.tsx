"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Lock, BadgeCheck, FileText, ShieldCheck, Users } from "lucide-react";

const practices = [
  {
    title: "Least-privilege access",
    description: "Only the tools and data needed for the workflow.",
    icon: Lock
  },
  {
    title: "Owner approval",
    description: "Anything customer-facing is reviewed before it goes live.",
    icon: BadgeCheck
  },
  {
    title: "Clear handoff",
    description: "You get documentation for what was built and how it works.",
    icon: FileText
  },
  {
    title: "No model training",
    description: "Your customer data is not used to train shared models.",
    icon: ShieldCheck
  },
  {
    title: "Human fallback",
    description: "Automation handles routine steps; people stay in control.",
    icon: Users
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
                Data & Access
              </span>

              <h2 className="font-serif text-headline text-cream">
                Simple, careful, and
                <br />
                <span className="text-muted-foreground">owner-controlled.</span>
              </h2>

              <p className="text-lg text-muted-foreground leading-relaxed">
                Your automation should make the business easier to run, not create a new dependency
                or expose customer information. Access stays limited, documented, and easy to
                revoke.
              </p>
            </motion.div>

            {/* Callout */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-10 p-6 bg-surface border border-border border-l-2 border-l-amber rounded-r-md"
            >
              <p className="font-serif text-lg text-cream mb-2">
                Automation handles the routine. You stay in control of anything a customer sees.
              </p>
              <p className="text-sm text-muted-foreground">
                The goal is fewer dropped leads and less busywork, without handing over the keys.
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
                  className="group flex items-start gap-5 p-6 bg-surface border border-border rounded-lg hover:border-amber/30 hover:shadow-sm transition-all"
                >
                  <div className="h-12 w-12 bg-background border border-border rounded-md flex items-center justify-center text-muted-foreground group-hover:text-amber group-hover:border-amber/30 transition-colors shrink-0">
                    <practice.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-medium text-base text-cream mb-1">{practice.title}</h3>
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
