"use client";

import { ButtonLink } from "@/components/ui/button";
import { CalButton } from "@/components/ui/cal-button";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  PhoneMissed,
  MessageSquareText,
  ListChecks,
  BellRing,
  Mail
} from "lucide-react";
import { useRef } from "react";

const channels = ["Missed Calls", "Web Forms", "Texts", "Email", "Reviews", "Booking Follow-Up"];

const activity = [
  { message: "New missed call detected", state: "incoming" as const, icon: PhoneMissed },
  { message: "Text-back sent automatically", state: "done" as const, icon: MessageSquareText },
  { message: "Inquiry captured in lead list", state: "done" as const, icon: ListChecks },
  { message: "Follow-up reminder scheduled", state: "done" as const, icon: BellRing },
  { message: "Owner digest updated", state: "done" as const, icon: Mail },
  { message: "Awaiting next inquiry", state: "waiting" as const, icon: null }
];

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.97]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 40]);

  return (
    <section ref={containerRef} className="relative min-h-screen overflow-hidden bg-background">
      {/* Subtle background grid */}
      <div className="absolute inset-0 bg-grid opacity-40" />

      {/* Soft ambient accents */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-amber/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[420px] h-[420px] bg-amber/5 rounded-full blur-[130px] pointer-events-none" />

      <motion.div
        style={{ opacity, scale, y }}
        className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-32 pb-20 lg:pt-44 lg:pb-28"
      >
        <div className="grid gap-16 lg:grid-cols-12 lg:items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-9">
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-3"
            >
              <span className="status-live font-mono text-xs uppercase tracking-widest text-muted-foreground">
                Now booking Branson businesses
              </span>
            </motion.div>

            {/* Headline */}
            <div className="space-y-5">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="font-serif text-display-xl text-cream leading-[0.95] tracking-tight"
              >
                More bookings.
                <br />
                <span className="text-gradient-amber">Less follow-up chaos.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-xl md:text-2xl text-muted-foreground max-w-xl font-light leading-relaxed"
              >
                Simple automation systems for Branson businesses that miss calls, lose inquiries, or
                spend too much time on repetitive admin.
              </motion.p>
            </div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <CalButton className="group flex items-center justify-center gap-2 bg-amber text-amber-foreground hover:bg-amber-muted text-base h-14 px-8 rounded-md border-0 transition-colors">
                Get a Free Workflow Teardown
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </CalButton>
              <ButtonLink
                variant="outline"
                href="#pricing"
                size="lg"
                className="text-base h-14 px-8 rounded-md border-border text-foreground hover:text-amber hover:border-amber/40 hover:bg-surface-elevated transition-all"
              >
                See Local Pricing
              </ButtonLink>
            </motion.div>

            {/* Channels covered */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="pt-8 border-t border-border"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-4">
                We capture inquiries from
              </p>
              <div className="flex flex-wrap gap-2.5">
                {channels.map((channel, i) => (
                  <motion.span
                    key={channel}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.8 + i * 0.08 }}
                    className="px-3 py-1.5 bg-surface border border-border rounded-md text-sm text-muted-foreground"
                  >
                    {channel}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: live lead activity panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative">
              <div className="relative bg-surface border border-border rounded-lg overflow-hidden shadow-sm">
                {/* Panel header */}
                <div className="flex items-center justify-between px-5 py-4 bg-surface-elevated border-b border-border">
                  <div className="flex items-center gap-2">
                    <span className="status-live" />
                    <span className="text-sm font-medium text-cream">Live lead activity</span>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Today
                  </span>
                </div>

                {/* Activity feed */}
                <div className="p-5 space-y-1">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="space-y-1"
                  >
                    {activity.map((item, i) => (
                      <motion.div
                        key={item.message}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.9 + i * 0.18 }}
                      >
                        <ActivityRow {...item} />
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </div>

              {/* Floating info cards */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 }}
                className="absolute -bottom-6 -left-6 bg-surface border border-amber/30 rounded-md p-4 shadow-md"
              >
                <div className="font-mono text-[10px] uppercase tracking-wider text-amber mb-1">
                  Every Project
                </div>
                <div className="text-lg font-serif text-cream">Fixed Scope</div>
                <div className="text-xs text-muted-foreground">No surprise invoices</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.6 }}
                className="absolute -top-4 -right-4 bg-surface border border-border rounded-md p-3 shadow-md"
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

function ActivityRow({
  message,
  state,
  icon: Icon
}: {
  message: string;
  state: "incoming" | "done" | "waiting";
  icon: React.ComponentType<{ className?: string }> | null;
}) {
  const indicator =
    state === "done" ? (
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber/10 text-amber shrink-0">
        {Icon ? <Icon className="h-3.5 w-3.5" /> : null}
      </span>
    ) : state === "incoming" ? (
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber text-amber-foreground shrink-0">
        {Icon ? <Icon className="h-3.5 w-3.5" /> : null}
      </span>
    ) : (
      <span className="flex h-6 w-6 items-center justify-center rounded-full border border-border text-muted-foreground shrink-0">
        <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/50 animate-pulse" />
      </span>
    );

  return (
    <div className="flex items-center gap-3 py-2 px-1 rounded-md">
      {indicator}
      <span
        className={
          state === "waiting" ? "text-sm text-muted-foreground italic" : "text-sm text-cream/90"
        }
      >
        {message}
      </span>
    </div>
  );
}
