import { z } from "zod";
import { zColor, zTextarea } from "@remotion/zod-types";
import { brand } from "../brand/brand";

const layoutTransformSchema = z.object({
  x: z.number().describe("X offset in px"),
  y: z.number().describe("Y offset in px"),
  scale: z.number().describe("Scale multiplier"),
  rotate: z.number().describe("Rotation in degrees"),
  opacity: z.number().describe("Opacity multiplier (0-1)")
});

const spacingSchema = z.object({
  gap: z.number().describe("Gap in px")
});

const layoutSchema = z.object({
  headline: layoutTransformSchema,
  line2: layoutTransformSchema,
  line3: layoutTransformSchema,
  diagram: layoutTransformSchema,
  timeline: layoutTransformSchema,
  beforeAfter: layoutTransformSchema,
  counter: layoutTransformSchema,
  endCard: layoutTransformSchema,
  ctaButton: layoutTransformSchema,
  url: layoutTransformSchema,
  textStack: spacingSchema
});

export const churnBlueprintAdSchema = z.object({
  headline: zTextarea().describe("Headline (0-3s)"),
  line2: zTextarea().describe("Support line (3-7s)"),
  line3: zTextarea().describe("Diagram caption (7-11s)"),
  endLine1: zTextarea().describe("End card primary line"),
  endLine2: zTextarea().describe("End card secondary line"),
  ctaText: z.string().describe("CTA button label"),
  url: z.string().describe("End card URL"),
  variant: z.enum(["spreadsheet", "hours", "60days"]).describe("Ad variant"),
  showCounter: z.boolean().describe("Show animated counter"),
  counterEnd: z.number().describe("Counter end value"),
  primaryColor: zColor().describe("Primary brand color"),
  accentColor: zColor().describe("Accent color"),
  backgroundColor: zColor().describe("Background color"),
  textColor: zColor().describe("Text color"),
  layout: layoutSchema.describe("Layout overrides")
});

export type ChurnBlueprintAdProps = z.infer<typeof churnBlueprintAdSchema>;

export const churnBlueprintAdDefaults: ChurnBlueprintAdProps = {
  headline: "Your churn spreadsheet is lying.",
  line2: "Signals live in: product usage + billing + support + CRM",
  line3: "Daily features -> risk score -> CRM fields + Slack/email alerts",
  endLine1: "Free download: B2B SaaS Churn Prediction Blueprint",
  endLine2: "",
  ctaText: "Download",
  url: "inferexlabs.com/churn-blueprint",
  variant: "spreadsheet",
  showCounter: false,
  counterEnd: 20,
  primaryColor: brand.primaryColor,
  accentColor: brand.accentColor,
  backgroundColor: brand.backgroundColor,
  textColor: brand.textColor,
  layout: {
    headline: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
    line2: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
    line3: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
    diagram: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
    timeline: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
    beforeAfter: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
    counter: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
    endCard: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
    ctaButton: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
    url: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
    textStack: { gap: 18 }
  }
};
