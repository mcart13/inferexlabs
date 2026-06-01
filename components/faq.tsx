"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { faqData } from "@/lib/faq-data";

// Internal reference for the component
const faqs = faqData;

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <div ref={sectionRef} className="py-32 bg-surface">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="h-10 w-10 bg-surface-elevated border border-border flex items-center justify-center">
              <HelpCircle className="h-4 w-4 text-amber" />
            </div>
            <span className="font-mono text-xs uppercase tracking-widest text-amber">FAQ</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-headline text-cream"
          >
            Frequently asked questions
          </motion.h2>
        </div>

        {/* FAQ Items */}
        <div className="border border-border">
          {faqs.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.05 }}
              className={cn("group", index !== faqs.length - 1 && "border-b border-border")}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex w-full items-center justify-between p-6 text-left transition-colors hover:bg-surface-elevated"
              >
                <span
                  className={cn(
                    "font-mono text-sm uppercase tracking-wider transition-colors pr-4",
                    openIndex === index ? "text-amber" : "text-cream group-hover:text-amber"
                  )}
                >
                  {item.q}
                </span>
                <div
                  className={cn(
                    "h-8 w-8 flex items-center justify-center border border-border shrink-0 transition-all",
                    openIndex === index
                      ? "bg-amber border-amber text-background rotate-180"
                      : "text-muted-foreground group-hover:border-amber/50"
                  )}
                >
                  <ChevronDown className="h-4 w-4" />
                </div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden bg-background"
                  >
                    <p className="px-6 pb-6 pt-2 text-muted-foreground leading-relaxed">{item.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
