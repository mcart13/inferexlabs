"use client";

import { motion, useAnimationControls } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { Database, GitBranch, AlertTriangle, Cpu, Workflow, BarChart3 } from "lucide-react";

// Blueprint content sections that animate in
const documentSections = [
  { id: 1, title: "01 / DATA REQUIREMENTS", width: "70%" },
  { id: 2, title: "02 / SYSTEM ARCHITECTURE", width: "85%" },
  { id: 3, title: "03 / MODEL + THRESHOLDING", width: "60%" },
  { id: 4, title: "04 / 4-WEEK PILOT PLAN", width: "75%" }
];

const codeLines = [
  "def evaluate_workflow(process):",
  "    roi = calculate_impact(process)",
  "    if roi.confidence > 0.85:",
  "        return recommend_pilot()",
  "    return gather_more_data()"
];

// Floating particles that drift across the document
type ParticleConfig = {
  delay: number;
  duration: number;
  yStart: number;
  yEnd: number;
  repeatDelay: number;
};

function mulberry32(seed: number) {
  return () => {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildParticleConfig(index: number): ParticleConfig {
  const rand = mulberry32(0x1a2b3c4d + index * 101);
  return {
    delay: index * 1.5,
    duration: 4 + index * 0.5,
    yStart: 50 + rand() * 100,
    yEnd: 30 + rand() * 100,
    repeatDelay: 2 + rand() * 3
  };
}

function FloatingParticle({ delay, duration, yStart, yEnd, repeatDelay }: ParticleConfig) {
  return (
    <motion.div
      className="absolute w-1 h-1 bg-amber/60 rounded-full"
      initial={{ opacity: 0, x: -20, y: yStart }}
      animate={{
        opacity: [0, 1, 1, 0],
        x: [0, 280],
        y: [yStart, yEnd]
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        repeatDelay,
        ease: "linear"
      }}
    />
  );
}

// Scanning line effect
function ScanLine() {
  return (
    <motion.div
      className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber/50 to-transparent"
      initial={{ top: 0, opacity: 0 }}
      animate={{ top: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
      transition={{
        duration: 3,
        repeat: Infinity,
        repeatDelay: 4,
        ease: "linear"
      }}
    />
  );
}

// Typing animation for code block
function TypedCodeBlock() {
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);

  useEffect(() => {
    if (currentLineIndex >= codeLines.length) {
      // Reset after a delay
      const timeout = setTimeout(() => {
        setDisplayedLines([]);
        setCurrentLineIndex(0);
        setCurrentCharIndex(0);
      }, 5000);
      return () => clearTimeout(timeout);
    }

    const currentLine = codeLines[currentLineIndex];

    if (currentCharIndex < currentLine.length) {
      const timeout = setTimeout(
        () => {
          setDisplayedLines((prev) => {
            const newLines = [...prev];
            newLines[currentLineIndex] = currentLine.slice(0, currentCharIndex + 1);
            return newLines;
          });
          setCurrentCharIndex((prev) => prev + 1);
        },
        30 + Math.random() * 20
      );
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setCurrentLineIndex((prev) => prev + 1);
        setCurrentCharIndex(0);
      }, 200);
      return () => clearTimeout(timeout);
    }
  }, [currentLineIndex, currentCharIndex]);

  return (
    <div className="font-mono text-[8px] leading-relaxed text-amber/70 space-y-0.5">
      {displayedLines.map((line, i) => (
        <div key={i} className="flex">
          <span className="text-muted-foreground/50 w-4 select-none">{i + 1}</span>
          <span className="text-emerald-400/80">{line}</span>
        </div>
      ))}
      {currentLineIndex < codeLines.length && (
        <motion.span
          className="inline-block w-1.5 h-2.5 bg-amber ml-4"
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.5, repeat: Infinity }}
        />
      )}
    </div>
  );
}

// Animated diagram/chart
function AnimatedDiagram() {
  return (
    <div className="relative h-12 flex items-end justify-between gap-1 px-2">
      {[0.4, 0.7, 0.5, 0.9, 0.6, 0.8, 0.95].map((height, i) => (
        <motion.div
          key={i}
          className="w-2 bg-gradient-to-t from-amber/40 to-amber/80 rounded-t-sm"
          initial={{ height: 0 }}
          animate={{ height: `${height * 100}%` }}
          transition={{
            duration: 0.8,
            delay: 1.5 + i * 0.1,
            ease: "easeOut"
          }}
        />
      ))}
      {/* Trend line */}
      <motion.svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 100 48"
        preserveAspectRatio="none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 2.5 }}
      >
        <motion.path
          d="M 4 38 Q 25 32, 50 24 T 96 8"
          fill="none"
          stroke="hsl(var(--amber))"
          strokeWidth={1}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </motion.svg>
    </div>
  );
}

// Connection node that pulses
function ConnectionNode({ x, y, delay }: { x: string; y: string; delay: number }) {
  return (
    <motion.div
      className="absolute w-2 h-2"
      style={{ left: x, top: y }}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay, type: "spring", stiffness: 300 }}
    >
      <div className="w-full h-full bg-amber rounded-full" />
      <motion.div
        className="absolute inset-0 bg-amber rounded-full"
        animate={{ scale: [1, 2, 1], opacity: [0.6, 0, 0.6] }}
        transition={{ duration: 2, repeat: Infinity, delay: delay + 0.5 }}
      />
    </motion.div>
  );
}

export function AnimatedPdfPreview() {
  const [isHovered, setIsHovered] = useState(false);
  const particleConfigs = useMemo(
    () => Array.from({ length: 5 }, (_, i) => buildParticleConfig(i)),
    []
  );

  return (
    <motion.div
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {/* Outer glow on hover */}
      <motion.div
        className="absolute -inset-4 bg-amber/5 rounded-lg blur-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />

      {/* Main container */}
      <div className="relative bg-surface border border-border p-6 lg:p-8">
        {/* Corner accents */}
        <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-amber/50" />
        <div className="absolute top-0 right-0 w-8 h-8 border-r-2 border-t-2 border-amber/50" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 border-amber/50" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-amber/50" />

        {/* Document preview */}
        <div className="aspect-[8.5/11] bg-background border border-border/50 relative overflow-hidden mb-6">
          {/* Grid background */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `linear-gradient(hsl(var(--amber)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--amber)) 1px, transparent 1px)`,
              backgroundSize: "20px 20px"
            }}
          />

          {/* Scan line effect */}
          <ScanLine />

          {/* Floating particles */}
          {particleConfigs.map((config, i) => (
            <FloatingParticle key={i} {...config} />
          ))}

          {/* Document content */}
          <div className="absolute inset-0 p-4 flex flex-col">
            {/* Header */}
            <motion.div
              className="mb-4"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="flex items-center gap-2 mb-2">
                <motion.div
                  className="w-6 h-6 bg-amber flex items-center justify-center"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.5 }}
                >
                  <span className="font-mono text-[8px] text-background font-bold">IX</span>
                </motion.div>
                <div className="h-[1px] flex-1 bg-gradient-to-r from-amber/50 to-transparent" />
              </div>
              <motion.p
                className="font-mono text-[9px] uppercase tracking-widest text-amber"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                B2B SaaS Churn Prediction Blueprint
              </motion.p>
            </motion.div>

            {/* Section list */}
            <div className="space-y-2 mb-4">
              {documentSections.map((section, i) => (
                <motion.div
                  key={section.id}
                  className="flex items-center gap-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.8 + i * 0.15 }}
                >
                  <motion.div
                    className="w-1.5 h-1.5 bg-amber rounded-full"
                    animate={{
                      boxShadow: isHovered
                        ? [
                            "0 0 0 0 rgba(251,191,36,0)",
                            "0 0 0 4px rgba(251,191,36,0.3)",
                            "0 0 0 0 rgba(251,191,36,0)"
                          ]
                        : "none"
                    }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                  />
                  <span className="font-mono text-[7px] text-muted-foreground">
                    {section.title}
                  </span>
                  <div
                    className="flex-1 h-[1px] bg-border/50"
                    style={{ maxWidth: section.width }}
                  />
                </motion.div>
              ))}
            </div>

            {/* Code block section */}
            <motion.div
              className="bg-surface/50 border border-border/30 p-2 mb-3 rounded-sm"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 }}
            >
              <div className="flex items-center gap-1.5 mb-2">
                <Cpu className="w-2.5 h-2.5 text-amber/70" />
                <span className="font-mono text-[6px] uppercase text-muted-foreground whitespace-nowrap">
                  Example: ROI Evaluation
                </span>
              </div>
              <TypedCodeBlock />
            </motion.div>

            {/* Chart section */}
            <motion.div
              className="bg-surface/30 border border-border/30 p-2 rounded-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8 }}
            >
              <div className="flex items-center gap-1.5 mb-1">
                <BarChart3 className="w-2.5 h-2.5 text-amber/70" />
                <span className="font-mono text-[6px] uppercase text-muted-foreground">
                  Projected Impact
                </span>
              </div>
              <AnimatedDiagram />
            </motion.div>
          </div>

          {/* Glowing border effect */}
          <motion.div
            className="absolute inset-0 border border-amber/0 pointer-events-none"
            animate={{
              borderColor: isHovered ? "hsl(var(--amber) / 0.3)" : "hsl(var(--amber) / 0)"
            }}
            transition={{ duration: 0.3 }}
          />
        </div>

        {/* What's inside - with animated icons */}
        <div className="space-y-3">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            What's Inside
          </p>
          <ul className="space-y-2">
            {[
              { icon: Database, text: "Architecture + integration patterns", delay: 0 },
              { icon: GitBranch, text: "Success criteria + ROI measurement", delay: 0.1 },
              {
                icon: AlertTriangle,
                text: "Common failure modes and how to avoid them",
                delay: 0.2
              }
            ].map((item, i) => (
              <motion.li
                key={i}
                className="flex items-center gap-3 text-sm text-cream group cursor-default"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 2.8 + item.delay }}
                whileHover={{ x: 4 }}
              >
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <item.icon className="h-4 w-4 text-amber shrink-0 group-hover:text-cream transition-colors" />
                </motion.div>
                <span className="group-hover:text-amber transition-colors">{item.text}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Status indicator */}
        <motion.div
          className="absolute bottom-0.5 right-6 flex items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
        >
          <motion.div
            className="w-2 h-2 bg-emerald-500 rounded-full"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <span className="font-mono text-[9px] text-muted-foreground">Ready to download</span>
        </motion.div>
      </div>

      {/* Floating badge */}
      <motion.div
        className="absolute -top-4 -right-4 bg-amber text-background px-4 py-2 font-mono text-xs uppercase tracking-wider shadow-lg"
        initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ type: "spring", delay: 0.5 }}
        whileHover={{ scale: 1.05, rotate: 2 }}
      >
        PDF Download
      </motion.div>

      {/* Animated corner decoration */}
      <motion.div
        className="absolute -bottom-2 -left-2 w-16 h-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <svg viewBox="0 0 64 64" className="w-full h-full">
          <motion.path
            d="M 0 64 L 0 32 A 32 32 0 0 1 32 0 L 64 0"
            fill="none"
            stroke="hsl(var(--amber) / 0.2)"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, delay: 1.5 }}
          />
        </svg>
      </motion.div>
    </motion.div>
  );
}
