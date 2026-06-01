"use client";

import { config } from "@/lib/config";
import { ButtonLink } from "@/components/ui/button";
import { CalButton } from "@/components/ui/cal-button";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import { PlugConnectedIcon, ChartBarIcon, GearIcon } from "@/components/ui/animated-icons";

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 50]);

  const technologies = ["AWS", "GCP", "Azure", "Snowflake", "Databricks"];

  return (
    <section ref={containerRef} className="relative min-h-screen overflow-hidden bg-background">
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid opacity-30" />

      {/* Ambient glow */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-amber/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-amber/3 rounded-full blur-[120px] pointer-events-none" />

      {/* Decorative elements */}
      <div className="absolute top-20 right-10 font-mono text-xs text-muted-foreground/30 hidden lg:block">
        <div className="space-y-1">
          <div>MODEL.READY</div>
          <div>PIPELINE.ACTIVE</div>
          <div className="text-amber/50">ROI.TRACKING</div>
        </div>
      </div>

      <motion.div
        style={{ opacity, scale, y }}
        className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-32 pb-20 lg:pt-48 lg:pb-32"
      >
        <div className="grid gap-16 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Editorial Typography */}
          <div className="lg:col-span-7 space-y-10">
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-3"
            >
              <span className="status-live font-mono text-xs uppercase tracking-widest text-muted-foreground">
                Now accepting new clients
              </span>
            </motion.div>

            {/* Main headline - dramatic serif */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="font-serif text-display-xl text-cream leading-[0.9] tracking-tight"
              >
                AI that
                <br />
                <span className="text-gradient-amber">moves the needle.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-xl md:text-2xl text-muted-foreground max-w-xl font-light leading-relaxed"
              >
                We integrate AI into your operations to solve high-value business problems.
                <span className="block mt-2 text-cream/80 font-normal">
                  Real ROI. Fixed-scope delivery.
                </span>
              </motion.p>
            </div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <CalButton className="group relative bg-amber text-background hover:bg-amber/90 font-mono text-sm uppercase tracking-wider h-14 px-8 rounded-none border-0 overflow-hidden">
                <span className="relative z-10 flex items-center gap-2">
                  Free 15-min AI Teardown
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
                <div className="absolute inset-0 bg-cream opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </CalButton>
              <ButtonLink
                variant="outline"
                href="#pricing"
                size="lg"
                className="font-mono text-sm uppercase tracking-wider h-14 px-8 rounded-none border-border text-muted-foreground hover:text-cream hover:border-cream/30 hover:bg-surface transition-all"
              >
                View pricing
              </ButtonLink>
            </motion.div>

            {/* Tech stack */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="pt-10 border-t border-border"
            >
              <div className="flex items-center gap-2 mb-4">
                <PlugConnectedIcon size={16} className="text-amber" />
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Built for production
                </p>
              </div>
              <div className="flex flex-wrap gap-x-8 gap-y-3">
                {technologies.map((tool, i) => (
                  <motion.span
                    key={tool}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.8 + i * 0.1 }}
                    className="text-sm text-muted-foreground hover:text-cream transition-colors cursor-default"
                  >
                    {tool}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Terminal-style visualization */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative">
              {/* Terminal window */}
              <div className="relative bg-surface border border-border overflow-hidden">
                {/* Terminal header */}
                <div className="flex items-center justify-between px-4 py-3 bg-surface-elevated border-b border-border">
                  <div className="flex items-center gap-2">
                    <GearIcon size={16} className="text-amber" strokeWidth={1.5} />
                    <span className="font-mono text-xs text-muted-foreground">
                      inferex_pipeline.log
                    </span>
                  </div>
                  <div className="flex gap-1.5">
                    <div className="h-2.5 w-2.5 rounded-full bg-muted-foreground/20" />
                    <div className="h-2.5 w-2.5 rounded-full bg-muted-foreground/20" />
                    <div className="h-2.5 w-2.5 rounded-full bg-amber/60" />
                  </div>
                </div>

                {/* Terminal content */}
                <div className="p-6 font-mono text-sm space-y-4">
                  {/* Log entries with staggered animation */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="space-y-3"
                  >
                    <LogEntry time="09:14:22" status="info" message="New document batch received" />
                    <LogEntry
                      time="09:14:23"
                      status="process"
                      message="Running extraction pipeline..."
                    />
                    <LogEntry
                      time="09:14:28"
                      status="success"
                      message="Data extracted → validating"
                    />
                    <LogEntry
                      time="09:14:29"
                      status="success"
                      message="Validation passed → syncing ERP"
                    />
                    <LogEntry time="09:14:30" status="success" message="ERP sync complete" />
                    <LogEntry time="09:14:31" status="waiting" message="Awaiting next batch..." />
                  </motion.div>

                  {/* Cursor blink */}
                  <div className="flex items-center gap-2 pt-4 border-t border-border/50">
                    <span className="text-amber">$</span>
                    <span className="text-cream/60">_</span>
                    <span className="w-2 h-4 bg-amber animate-blink" />
                  </div>
                </div>
              </div>

              {/* Floating info cards */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="absolute -bottom-6 -left-6 bg-surface border border-amber/20 p-4 shadow-xl"
              >
                <div className="flex items-center gap-2 mb-1">
                  <ChartBarIcon size={14} className="text-amber" />
                  <span className="font-mono text-[10px] uppercase tracking-wider text-amber">
                    Every Project
                  </span>
                </div>
                <div className="text-lg font-serif text-cream">Fixed Scope</div>
                <div className="text-xs text-muted-foreground">No surprise invoices</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 }}
                className="absolute -top-4 -right-4 bg-surface border border-border p-3 shadow-xl"
              >
                <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-1">
                  Start with
                </div>
                <div className="text-lg font-serif text-cream">Free Teardown</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
}

function LogEntry({
  time,
  status,
  message
}: {
  time: string;
  status: "info" | "success" | "process" | "waiting";
  message: string;
}) {
  const statusColors = {
    info: "text-blue-400",
    success: "text-emerald-400",
    process: "text-amber",
    waiting: "text-muted-foreground"
  };

  const statusIcons = {
    info: "◆",
    success: "✓",
    process: "⟳",
    waiting: "◌"
  };

  return (
    <div className="flex items-start gap-3 group">
      <span className="text-muted-foreground/50 text-xs shrink-0">{time}</span>
      <span className={`${statusColors[status]} shrink-0`}>{statusIcons[status]}</span>
      <span className="text-cream/80 group-hover:text-cream transition-colors">{message}</span>
    </div>
  );
}
