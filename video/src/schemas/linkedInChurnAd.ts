import { z } from "zod";
import { zColor, zTextarea } from "@remotion/zod-types";
import { brand } from "../brand/brand";

/**
 * Schema for the LinkedIn Churn Prediction Ad
 * 15 seconds, 1080x1080 square format
 */

// Hook Scene (0-3s): "Your churn health score is probably wrong."
const hookSceneSchema = z.object({
  headline: zTextarea().describe("Main hook text"),
  emphasisWord: z.string().describe("Word to emphasize with accent color"),
  showGauge: z.boolean().describe("Show unstable gauge animation")
});

// Pain Scene (3-7s): Two lines about scattered signals and manual work
const painSceneSchema = z.object({
  line1: zTextarea().describe("First pain point line"),
  line1Emphasis: z.string().describe("Words to emphasize in line 1"),
  line2: zTextarea().describe("Second pain point line"),
  line2Emphasis: z.string().describe("Words to emphasize in line 2"),
  toolCount: z.number().min(1).max(10).describe("Number of tool tiles to show")
});

// Promise Scene (7-12s): Building proactive system, operationalizing
const promiseSceneSchema = z.object({
  line1: zTextarea().describe("First promise line"),
  line1Emphasis: z.string().describe("Words to emphasize in line 1"),
  line2: zTextarea().describe("Second promise line"),
  line2Emphasis: z.string().describe("Words to emphasize in line 2")
});

// CTA Scene (12-15s): Free blueprint download
const ctaSceneSchema = z.object({
  preText: zTextarea().describe("Text above the main CTA (e.g., 'Free technical blueprint')"),
  headline: zTextarea().describe("Main CTA headline"),
  buttonText: z.string().describe("Download button text"),
  brandName: z.string().describe("Brand name to display"),
  url: z.string().describe("URL to display")
});

const layoutTransformSchema = z.object({
  x: z.number().describe("X offset in px"),
  y: z.number().describe("Y offset in px"),
  scale: z.number().describe("Scale multiplier"),
  rotate: z.number().describe("Rotation in degrees"),
  opacity: z.number().describe("Opacity multiplier (0-1)")
});

const logoLayoutSchema = layoutTransformSchema.extend({
  size: z.number().describe("Logo size in px")
});

const spacingSchema = z.object({
  gap: z.number().describe("Gap in px")
});

const layoutSchema = z.object({
  global: z.object({
    logo: layoutTransformSchema
  }),
  hook: z.object({
    headline: layoutTransformSchema,
    gauge: layoutTransformSchema,
    orbit: layoutTransformSchema
  }),
  pain: z.object({
    scatter: layoutTransformSchema,
    line1: layoutTransformSchema,
    line2: layoutTransformSchema,
    textStack: spacingSchema,
    manualIcon: layoutTransformSchema
  }),
  promise: z.object({
    pulseLottie: layoutTransformSchema,
    pipelineLottie: layoutTransformSchema,
    modelCard: layoutTransformSchema,
    outputs: layoutTransformSchema,
    pipelineLogos: z.object({
      salesforce: logoLayoutSchema,
      zendesk: logoLayoutSchema,
      stripe: logoLayoutSchema,
      intercom: logoLayoutSchema,
      amplitude: logoLayoutSchema,
      snowflake: logoLayoutSchema,
      ix: logoLayoutSchema
    }),
    line1: layoutTransformSchema,
    line2: layoutTransformSchema,
    textStack: spacingSchema
  }),
  cta: z.object({
    orbit: layoutTransformSchema,
    blueprintCard: layoutTransformSchema,
    successBadge: layoutTransformSchema,
    preText: layoutTransformSchema,
    headline: layoutTransformSchema,
    button: layoutTransformSchema,
    footer: layoutTransformSchema,
    contentStack: spacingSchema
  })
});

// Main composition schema
export const linkedInChurnAdSchema = z.object({
  // Scene content
  hook: hookSceneSchema,
  pain: painSceneSchema,
  promise: promiseSceneSchema,
  cta: ctaSceneSchema,

  // Global styling
  logoPath: z.string().describe("Logo path in public/ (e.g., brand/logo-256.png)"),
  primaryColor: zColor().describe("Primary brand color (subtle background glow)"),
  accentColor: zColor().describe("Primary accent color (amber)"),
  backgroundColor: zColor().describe("Background color"),
  textColor: zColor().describe("Primary text color"),
  layout: layoutSchema.describe("Per-element layout overrides")
});

export type LinkedInChurnAdProps = z.infer<typeof linkedInChurnAdSchema>;

// Default props matching the video script requirements
export const linkedInChurnAdDefaultProps: LinkedInChurnAdProps = {
  hook: {
    headline: "Your churn health score is probably wrong.",
    emphasisWord: "wrong",
    showGauge: true
  },
  pain: {
    line1: "Signals are scattered across 5 tools.",
    line1Emphasis: "5 tools",
    line2: "Teams waste hours manually checking risk.",
    line2Emphasis: "hours",
    toolCount: 5
  },
  promise: {
    line1: "Build a proactive churn prediction system.",
    line1Emphasis: "proactive",
    line2: "Operationalize it in CRM + playbooks.",
    line2Emphasis: "CRM + playbooks"
  },
  cta: {
    preText: "Free technical blueprint",
    headline: "B2B SaaS Churn Prediction Blueprint",
    buttonText: "Download",
    brandName: brand.name,
    url: brand.urlOrHandle
  },
  logoPath: brand.logoPath,
  primaryColor: brand.primaryColor,
  accentColor: brand.accentColor,
  backgroundColor: brand.backgroundColor,
  textColor: brand.textColor,
  layout: {
    global: {
      logo: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 }
    },
    hook: {
      headline: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
      gauge: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
      orbit: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 }
    },
    pain: {
      scatter: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
      line1: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
      line2: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
      textStack: { gap: 24 },
      manualIcon: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 }
    },
    promise: {
      pulseLottie: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
      pipelineLottie: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
      modelCard: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
      outputs: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
      pipelineLogos: {
        salesforce: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1, size: 44 },
        zendesk: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1, size: 32 },
        stripe: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1, size: 50 },
        intercom: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1, size: 32 },
        amplitude: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1, size: 32 },
        snowflake: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1, size: 30 },
        ix: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1, size: 64 }
      },
      line1: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
      line2: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
      textStack: { gap: 16 }
    },
    cta: {
      orbit: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
      blueprintCard: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
      successBadge: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
      preText: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
      headline: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
      button: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
      footer: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
      contentStack: { gap: 20 }
    }
  }
};
