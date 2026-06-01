"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  GearIcon,
  LayersIcon,
  ChartBarIcon,
  AlertTriangleIcon,
  PlugConnectedIcon,
  ClockIcon
} from "@/components/ui/animated-icons";

const painPoints = [
  {
    title: "B2B SaaS",
    description:
      "You don't know which customers are at risk until it's too late. Account managers fly blind on renewal calls.",
    icon: ClockIcon
  },
  {
    title: "Healthcare Ops",
    description:
      "Your team spends hundreds of hours manually processing referrals, invoices, and insurance forms.",
    icon: AlertTriangleIcon
  },
  {
    title: "Finance & Fintech",
    description:
      "Data scattered across a dozen systems. Forecasting based on lagging indicators from spreadsheets.",
    icon: ChartBarIcon
  }
];

const workflows = [
  {
    id: "01",
    title: "Process Automation",
    description:
      "Audit existing workflows and deploy AI tools for document processing, email categorization, and data extraction.",
    inputs: ["Invoice Processing", "Document OCR", "Email Triage"],
    icon: GearIcon,
    highlight: true
  },
  {
    id: "02",
    title: "Custom AI Solutions",
    description:
      "Build bespoke ML models for your unique challenges like sales forecasting, churn prediction, quality control.",
    inputs: ["Predictive Models", "Classification", "Anomaly Detection"],
    icon: LayersIcon,
    highlight: false
  },
  {
    id: "03",
    title: "Tool Integration",
    description:
      "Implement and customize third-party AI platforms, deeply integrated with your existing tech stack.",
    inputs: ["LLM Integration", "API Orchestration", "Data Pipelines"],
    icon: PlugConnectedIcon,
    highlight: false
  },
  {
    id: "04",
    title: "Analytics & BI",
    description:
      "Transform raw data into actionable dashboards with AI-powered insights and automated reporting.",
    inputs: ["Real-time Dashboards", "KPI Tracking", "Forecasting"],
    icon: ChartBarIcon,
    highlight: true
  }
];

export function Workflows() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <div ref={sectionRef} className="py-32 bg-background relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-grid-fine opacity-20" />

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
              The manual work that's costing you $100k/year.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6 lg:col-start-7"
          >
            <p className="text-lg text-muted-foreground leading-relaxed">
              Your competitors are already using AI to become faster and leaner. We help you catch
              up with <span className="text-cream">production-ready solutions</span> that deliver
              measurable ROI and not 50-page strategy decks.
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
              className="bg-background p-8 group hover:bg-surface transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 bg-surface border border-border flex items-center justify-center text-muted-foreground group-hover:text-amber group-hover:border-amber/30 transition-colors shrink-0">
                  <point.icon size={16} className="text-current" />
                </div>
                <div>
                  <h3 className="font-mono text-sm uppercase tracking-wider text-cream mb-2">
                    {point.title}
                  </h3>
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
              What We Build
            </span>
            <div className="flex-1 h-px bg-border" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="font-serif text-headline text-cream max-w-2xl mb-4"
          >
            AI solutions that integrate with your stack.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-muted-foreground text-lg"
          >
            We focus on three high-impact areas where AI delivers immediate, measurable value.
          </motion.p>
        </div>

        {/* Workflow cards - asymmetric grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {workflows.map((workflow, i) => (
            <motion.div
              key={workflow.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 + i * 0.1 }}
              className={`group relative bg-surface border border-border p-8 transition-all hover:border-amber/30 ${
                workflow.highlight ? "md:row-span-1" : ""
              }`}
            >
              {/* Card number */}
              <span className="absolute top-6 right-6 font-mono text-6xl font-bold text-border group-hover:text-amber/20 transition-colors">
                {workflow.id}
              </span>

              <div className="relative z-10">
                {/* Icon */}
                <div className="h-12 w-12 bg-background border border-border flex items-center justify-center mb-6 group-hover:border-amber/30 group-hover:text-amber transition-all">
                  <workflow.icon size={20} className="text-current" />
                </div>

                {/* Content */}
                <h3 className="font-serif text-2xl text-cream mb-3">{workflow.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{workflow.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {workflow.inputs.map((input) => (
                    <span
                      key={input}
                      className="font-mono text-[10px] uppercase tracking-wider px-2 py-1 bg-background border border-border text-muted-foreground"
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
