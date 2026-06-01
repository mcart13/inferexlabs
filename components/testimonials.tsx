"use client";

import { motion, AnimatePresence, useInView } from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";
import Image from "next/image";

const testimonials = [
  {
    id: 1,
    quote:
      "We had data coming from Apple Health, Fitbit, Oura, and lab results in different formats. Inferex built the ingestion layer and the alerting pipeline. They pushed back on some of our initial designs around patient-facing alerts and made sure we had human-in-the-loop review before we'd surface anything clinical. That kind of pushback is valuable when you're a small team moving fast.",
    author: "Vishvam Rawal",
    role: "CTO",
    company: "Prana",
    image: "/testimonials/vishvam-rawal.jpg",
    metric: "4+",
    metricLabel: "Sources Unified",
    signal: "SIGNAL_STRONG"
  },
  {
    id: 2,
    quote:
      "We're nine people. We can't ship custom integrations for every practice management system ourselves. Inferex built the abstraction layer and the first three connectors. Now adding a new one takes hours instead of weeks. They also handled consent flows and PHI correctly, which saved us from having awkward conversations later.",
    author: "Gokul Kumarresen",
    role: "Co-Founder & CTO",
    company: "Asha Health",
    image: "/testimonials/gokul-kumarresen.jpg",
    metric: "3",
    metricLabel: "Connectors Built",
    signal: "SIGNAL_CLEAR"
  },
  {
    id: 3,
    quote:
      "Our AI agents were working, but the infrastructure underneath was held together with duct tape. Inferex rebuilt our EHR session management. Our system runs 24/7 now across 100+ medical groups without us babysitting it.",
    author: "Xiao Zhang",
    role: "Co-Founder & CTO",
    company: "Honey Health",
    image: "/testimonials/xiao-zhang.jpg",
    metric: "100+",
    metricLabel: "Medical Groups",
    signal: "SIGNAL_LOCKED"
  },
  {
    id: 4,
    quote:
      "We needed a malleable system to handle scaling hospital call volume. SLA-aware transfers, failover to humans, observability into why calls were getting dropped. Inferex built the decision engine and the ops dashboard. They knew Twilio and understood that 'AI handles everything' isn't how hospitals actually work. They got that without us having to explain it.",
    author: "Domenic Donato",
    role: "CEO & Co-Founder",
    company: "Attuned Intelligence",
    image: "/testimonials/domenic-donato.jpg",
    metric: "24/7",
    metricLabel: "Coverage",
    signal: "SIGNAL_VERIFIED"
  }
];

function SignalBar({ strength }: { strength: number }) {
  return (
    <div className="flex items-end gap-0.5 h-4">
      {[1, 2, 3, 4, 5].map((bar) => (
        <motion.div
          key={bar}
          className={`w-1 rounded-sm ${bar <= strength ? "bg-amber" : "bg-border"}`}
          style={{ height: `${bar * 20}%` }}
          animate={{
            opacity: bar <= strength ? [0.7, 1, 0.7] : 0.3
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            delay: bar * 0.1
          }}
        />
      ))}
    </div>
  );
}

function GlitchText({ children }: { children: string }) {
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    const interval = setInterval(
      () => {
        setGlitch(true);
        setTimeout(() => setGlitch(false), 100);
      },
      4000 + Math.random() * 2000
    );
    return () => clearInterval(interval);
  }, []);

  return (
    <span className="relative inline-block">
      <span className={glitch ? "opacity-0" : ""}>{children}</span>
      {glitch && (
        <>
          <span className="absolute inset-0 text-amber/80 translate-x-[2px] translate-y-[1px]">
            {children}
          </span>
          <span className="absolute inset-0 text-cream/80 -translate-x-[1px] -translate-y-[1px]">
            {children}
          </span>
        </>
      )}
    </span>
  );
}

function ScanLine() {
  return (
    <motion.div
      className="absolute inset-0 pointer-events-none overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div
        className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber/30 to-transparent"
        animate={{
          top: ["-2px", "100%"]
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "linear"
        }}
      />
    </motion.div>
  );
}

function FloatingMetric({ value, label, delay }: { value: string; label: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8, y: -20 }}
      transition={{ duration: 0.6, delay }}
      className="absolute -right-4 md:right-8 top-1/2 -translate-y-1/2 z-20"
    >
      <motion.div
        className="relative bg-surface border border-amber/30 p-4 md:p-6 shadow-2xl"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Corner accents */}
        <div className="absolute -top-px -left-px w-3 h-3 border-t-2 border-l-2 border-amber" />
        <div className="absolute -top-px -right-px w-3 h-3 border-t-2 border-r-2 border-amber" />
        <div className="absolute -bottom-px -left-px w-3 h-3 border-b-2 border-l-2 border-amber" />
        <div className="absolute -bottom-px -right-px w-3 h-3 border-b-2 border-r-2 border-amber" />

        <div className="font-mono text-[10px] uppercase tracking-widest text-amber mb-2">
          {label}
        </div>
        <div className="font-serif text-4xl md:text-5xl text-cream">{value}</div>
      </motion.div>
    </motion.div>
  );
}

function TestimonialCard({
  testimonial,
  isActive
}: {
  testimonial: (typeof testimonials)[0];
  isActive: boolean;
}) {
  return (
    <AnimatePresence mode="wait">
      {isActive && (
        <motion.div
          key={testimonial.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        >
          {/* Scan line effect */}
          <ScanLine />

          {/* Signal status bar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="flex items-center gap-4 mb-8"
          >
            <div className="flex items-center gap-2 px-3 py-1.5 bg-surface border border-border">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                <GlitchText>{testimonial.signal}</GlitchText>
              </span>
            </div>
            <div className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
          </motion.div>

          {/* Quote */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative z-10 pr-4 md:pr-48"
          >
            {/* Large quote mark */}
            <div className="absolute -top-8 -left-4 font-serif text-[120px] md:text-[180px] leading-none text-amber/10 select-none pointer-events-none">
              "
            </div>

            <blockquote className="relative font-serif text-2xl md:text-4xl lg:text-5xl text-cream leading-[1.2] tracking-tight">
              {testimonial.quote}
            </blockquote>
          </motion.div>

          {/* Author info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-10 flex items-end justify-between"
          >
            <div className="flex items-center gap-6">
              {/* Avatar */}
              <div className="h-14 w-14 relative overflow-hidden border border-amber/30">
                <Image
                  src={testimonial.image}
                  alt={testimonial.author}
                  fill
                  className="object-cover"
                />
              </div>

              <div>
                <div className="font-mono text-sm uppercase tracking-wider text-cream">
                  {testimonial.author}
                </div>
                <div className="text-sm text-muted-foreground mt-0.5">{testimonial.role}</div>
                <div className="font-mono text-xs text-amber mt-1">{testimonial.company}</div>
              </div>
            </div>

            {/* Decorative element */}
            <div className="hidden md:block">
              <div className="font-mono text-[10px] text-muted-foreground/50 text-right">
                <div>TRANSMISSION.VERIFIED</div>
                <div>AUTH.CONFIRMED</div>
                <div className="text-amber/50">ID.{String(testimonial.id).padStart(4, "0")}</div>
              </div>
            </div>
          </motion.div>

          {/* Floating metric - positioned relative to the full card container */}
          <FloatingMetric value={testimonial.metric} label={testimonial.metricLabel} delay={0.6} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const nextTestimonial = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prevTestimonial = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  // Auto-rotation
  useEffect(() => {
    if (isPaused || !isInView) return;

    const interval = setInterval(() => {
      nextTestimonial();
    }, 7000);

    return () => clearInterval(interval);
  }, [isPaused, isInView, nextTestimonial]);

  return (
    <div ref={sectionRef} className="relative py-32 bg-background overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-amber/5 to-transparent pointer-events-none" />

      {/* Decorative corner elements */}
      <div className="absolute top-8 left-8 hidden lg:block">
        <div className="w-24 h-24 border-l-2 border-t-2 border-border" />
      </div>
      <div className="absolute bottom-8 right-8 hidden lg:block">
        <div className="w-24 h-24 border-r-2 border-b-2 border-border" />
      </div>

      {/* Noise overlay */}
      <div
        className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between mb-16"
        >
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 bg-surface-elevated border border-border flex items-center justify-center">
              <SignalBar strength={4} />
            </div>
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-amber block">
                Client Transmissions
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Verified outcomes from the field
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-2">
            <button
              onClick={prevTestimonial}
              className="h-10 w-10 border border-border flex items-center justify-center text-muted-foreground hover:text-cream hover:border-amber/50 transition-colors"
              aria-label="Previous testimonial"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={nextTestimonial}
              className="h-10 w-10 border border-border flex items-center justify-center text-muted-foreground hover:text-cream hover:border-amber/50 transition-colors"
              aria-label="Next testimonial"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </motion.div>

        {/* Testimonial display */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative min-h-[500px] md:min-h-[450px] pb-16"
        >
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
              isActive={index === activeIndex}
            />
          ))}

          {/* Progress indicators - anchored to bottom */}
          <div className="absolute -bottom-8 left-0 right-0 flex items-center gap-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className="group relative h-1 flex-1 max-w-[100px] bg-border overflow-hidden"
                aria-label={`Go to testimonial ${index + 1}`}
              >
                <motion.div
                  className="absolute inset-y-0 left-0 bg-amber"
                  initial={{ width: "0%" }}
                  animate={{
                    width: index === activeIndex ? "100%" : index < activeIndex ? "100%" : "0%"
                  }}
                  transition={{
                    duration: index === activeIndex ? 7 : 0.3,
                    ease: index === activeIndex ? "linear" : "easeOut"
                  }}
                />
                <div className="absolute inset-0 bg-amber/0 group-hover:bg-amber/20 transition-colors" />
              </button>
            ))}

            <span className="font-mono text-xs text-muted-foreground ml-4">
              {String(activeIndex + 1).padStart(2, "0")}/
              {String(testimonials.length).padStart(2, "0")}
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
