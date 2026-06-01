import { z } from "zod";
import { zColor } from "@remotion/zod-types";

// Counter Scene Props
const counterSceneSchema = z.object({
  // Content
  topLabel: z.string().describe("Text above the counter"),
  maxValue: z.number().min(1).max(100).describe("Counter maximum value"),
  unit: z.string().describe("Unit label (e.g., 'hours')"),
  bottomLabel: z.string().describe("Text below the counter"),
  dangerColor: zColor().describe("Color when counter is at max"),
  // Sizing
  numberFontSize: z.number().min(100).max(500).describe("Counter number font size"),
  unitFontSize: z.number().min(40).max(200).describe("Unit text font size"),
  labelFontSize: z.number().min(16).max(60).describe("Label text font size"),
  // Plus sign
  plusFontSize: z.number().min(50).max(400).describe("Plus sign font size"),
  plusColor: zColor().describe("Plus sign color"),
  plusSlideDistance: z.number().min(10).max(150).describe("How far number/unit slide apart"),
  plusOffsetX: z.number().min(-200).max(200).describe("Plus sign horizontal offset"),
  plusOffsetY: z.number().min(-200).max(200).describe("Plus sign vertical offset"),
  plusStartY: z
    .number()
    .min(-2000)
    .max(-200)
    .describe("Plus sign starting Y position (how far up it starts)"),
  // Dust effect
  dustOffsetX: z.number().min(-200).max(200).describe("Dust horizontal offset"),
  dustOffsetY: z.number().min(-200).max(200).describe("Dust vertical offset"),
  dustDelayFrames: z
    .number()
    .min(-10)
    .max(30)
    .describe("Frames to delay dust after plus slam (negative = earlier)"),
  // Spacing
  verticalGap: z.number().min(0).max(100).describe("Gap between elements")
});

// Relief Scene Props
const reliefSceneSchema = z.object({
  // Content
  value: z.string().describe("Main number/value"),
  unit: z.string().describe("Unit label (e.g., 'min')"),
  label: z.string().describe("Tagline below the value"),
  successColor: zColor().describe("Success/relief color"),
  // Sizing
  valueFontSize: z.number().min(100).max(400).describe("Main value font size"),
  unitFontSize: z.number().min(40).max(200).describe("Unit text font size"),
  labelFontSize: z.number().min(16).max(60).describe("Label text font size"),
  // Spacing
  valueUnitGap: z.number().min(0).max(50).describe("Gap between value and unit"),
  verticalGap: z.number().min(0).max(100).describe("Gap between elements")
});

// CTA Scene Props
const ctaSceneSchema = z.object({
  // Content
  brandName: z.string().describe("Company/brand name"),
  tagline: z.string().describe("Tagline below brand name"),
  ctaText: z.string().describe("Call-to-action button text"),
  url: z.string().describe("Website URL displayed"),
  // Sizing
  brandFontSize: z.number().min(40).max(150).describe("Brand name font size"),
  taglineFontSize: z.number().min(12).max(40).describe("Tagline font size"),
  ctaFontSize: z.number().min(14).max(40).describe("CTA button font size"),
  urlFontSize: z.number().min(10).max(30).describe("URL font size"),
  // Spacing
  verticalGap: z.number().min(0).max(100).describe("Gap between elements"),
  ctaPaddingX: z.number().min(20).max(100).describe("CTA button horizontal padding"),
  ctaPaddingY: z.number().min(10).max(60).describe("CTA button vertical padding")
});

// Main LinkedInAd Schema
export const linkedInAdSchema = z.object({
  // Scene content
  counter: counterSceneSchema,
  relief: reliefSceneSchema,
  cta: ctaSceneSchema,

  // Global styling
  accentColor: zColor().describe("Primary accent color (amber)")
});

// Type export for use in components
export type LinkedInAdProps = z.infer<typeof linkedInAdSchema>;

// Default props for the composition
export const linkedInAdDefaultProps: LinkedInAdProps = {
  counter: {
    topLabel: "Every week, your team loses",
    maxValue: 100,
    unit: "hours",
    bottomLabel: "on tasks AI could handle",
    dangerColor: "#FF3B30",
    numberFontSize: 280,
    unitFontSize: 80,
    labelFontSize: 24,
    plusFontSize: 175,
    plusColor: "#FF3B30",
    plusSlideDistance: 45,
    plusOffsetX: 0,
    plusOffsetY: 0,
    plusStartY: -800,
    dustOffsetX: 0,
    dustOffsetY: 0,
    dustDelayFrames: 0,
    verticalGap: 30
  },
  relief: {
    value: "5",
    unit: "min",
    label: "Same task. With AI.",
    successColor: "#34C759",
    valueFontSize: 220,
    unitFontSize: 80,
    labelFontSize: 24,
    valueUnitGap: 20,
    verticalGap: 30
  },
  cta: {
    brandName: "Inferex Labs",
    tagline: "AI Implementation Services",
    ctaText: "Get the Free AI Blueprint",
    url: "inferexlabs.com",
    brandFontSize: 72,
    taglineFontSize: 18,
    ctaFontSize: 22,
    urlFontSize: 16,
    verticalGap: 40,
    ctaPaddingX: 50,
    ctaPaddingY: 22
  },
  accentColor: "#F5A623"
};
