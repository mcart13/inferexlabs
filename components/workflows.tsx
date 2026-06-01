"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Building2,
  Map,
  UtensilsCrossed,
  PhoneIncoming,
  CalendarCheck,
  Star,
  LayoutDashboard
} from "lucide-react";

const painPoints = [
  {
    title: "Lodging & Property Managers",
    description:
      "Guest questions, booking requests, maintenance notes, and follow-up tasks spread across too many places.",
    icon: Building2
  },
  {
    title: "Attractions, Rentals & Tours",
    description:
      "Seasonal spikes create missed calls, slow replies, refund questions, and staff handoff problems.",
    icon: Map
  },
  {
    title: "Restaurants, Events & Local Services",
    description:
      "Group inquiries, event requests, reviews, and repeat-customer follow-up depend too much on memory.",
    icon: UtensilsCrossed
  }
];

const solutions = [
  {
    id: "01",
    title: "Missed Inquiry Recovery",
    description:
      "Automatically respond to missed calls, forms, and emails, then organize each lead so follow-up does not depend on memory.",
    inputs: ["Missed-call text-back", "Form capture", "Daily digest"],
    icon: PhoneIncoming,
    highlight: true
  },
  {
    id: "02",
    title: "Booking & Follow-Up Workflows",
    description:
      "Turn scattered inquiries into clear next steps with reminders, status tracking, and owner visibility.",
    inputs: ["Follow-up reminders", "Lead status", "Booking handoff"],
    icon: CalendarCheck,
    highlight: false
  },
  {
    id: "03",
    title: "Review & Repeat Guest System",
    description:
      "Ask happy customers for reviews and re-engage past guests or customers without manual chasing.",
    inputs: ["Review requests", "Repeat visits", "Customer follow-up"],
    icon: Star,
    highlight: false
  },
  {
    id: "04",
    title: "Back-Office Workflow Cleanup",
    description:
      "Replace repetitive spreadsheet, email, and copy-paste work with a simple internal system your team can actually use.",
    inputs: ["Admin dashboards", "Sheets cleanup", "Simple integrations"],
    icon: LayoutDashboard,
    highlight: true
  }
];

export function Workflows() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <div ref={sectionRef} className="py-32 bg-background relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-grid-fine opacity-30" />

      {/* Problem Section */}
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="grid lg:grid-cols-12 gap-12 mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <span className="font-mono text-xs uppercase tracking-widest text-amber mb-4 block">
              The Problem
            </span>
            <h2 className="font-serif text-headline text-cream">
              Missed inquiries and manual follow-up cost more than most owners realize.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6 lg:col-start-7"
          >
            <p className="text-lg text-muted-foreground leading-relaxed">
              When calls, forms, emails, texts, and Facebook messages live in different places, good
              leads get dropped. I build small systems that{" "}
              <span className="text-cream">capture the inquiry</span>, trigger the next step, and
              give the owner a clear daily view.
            </p>
          </motion.div>
        </div>

        {/* Pain points */}
        <div className="grid md:grid-cols-3 gap-px bg-border mb-32">
          {painPoints.map((point, i) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
              className="bg-surface p-8 group hover:bg-surface-elevated transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 bg-background border border-border rounded-md flex items-center justify-center text-muted-foreground group-hover:text-amber group-hover:border-amber/30 transition-colors shrink-0">
                  <point.icon className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-medium text-base text-cream mb-2">{point.title}</h3>
                  <p className="text-sm text-muted-foreground">{point.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Solution Section */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center gap-6 mb-12"
          >
            <span className="font-mono text-xs uppercase tracking-widest text-amber">
              What I Build
            </span>
            <div className="flex-1 h-px bg-border" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="font-serif text-headline text-cream max-w-2xl mb-4"
          >
            Small automation systems that fit how you already work.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-muted-foreground text-lg"
          >
            Start with the one workflow that is costing the most time or leads, then expand only if
            it is worth it.
          </motion.p>
        </div>

        {/* Solution cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {solutions.map((solution, i) => (
            <motion.div
              key={solution.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 + i * 0.1 }}
              className="group relative bg-surface border border-border rounded-lg p-8 transition-all hover:border-amber/30 hover:shadow-md"
            >
              {/* Card number */}
              <span className="absolute top-6 right-6 font-mono text-6xl font-bold text-border group-hover:text-amber/20 transition-colors">
                {solution.id}
              </span>

              <div className="relative z-10">
                {/* Icon */}
                <div className="h-12 w-12 bg-background border border-border rounded-md flex items-center justify-center mb-6 text-muted-foreground group-hover:border-amber/30 group-hover:text-amber transition-all">
                  <solution.icon className="h-5 w-5" />
                </div>

                {/* Content */}
                <h3 className="font-serif text-2xl text-cream mb-3">{solution.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{solution.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {solution.inputs.map((input) => (
                    <span
                      key={input}
                      className="text-xs px-2.5 py-1 bg-background border border-border rounded-md text-muted-foreground"
                    >
                      {input}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hover indicator */}
              <div className="absolute bottom-0 left-0 w-0 h-px bg-amber group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
