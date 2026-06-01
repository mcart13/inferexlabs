import { Composition, Folder } from "remotion";
import { Video } from "./Video";
import { LinkedInAd } from "./LinkedInAd";
import { linkedInAdSchema } from "./schemas/linkedInAd";
import { LinkedInChurnAd } from "./compositions/LinkedInChurnAd/LinkedInChurnAd";
import { linkedInChurnAdSchema } from "./schemas/linkedInChurnAd";
import { ChurnBlueprintAd } from "./compositions/ChurnBlueprintAds/ChurnBlueprintAd";
import { churnBlueprintAdSchema } from "./schemas/churnBlueprintAd";
import {
  ChurnBlueprintAdHours,
  churnBlueprintAdHoursSchema,
  churnBlueprintAdHoursDefaults
} from "./compositions/ChurnBlueprintAds/ChurnBlueprintAdHours";
import { Hook } from "./scenes/Hook";
import { Problem } from "./scenes/Problem";
import { Transformation } from "./scenes/Transformation";
import { CTA } from "./scenes/CTA";
import { timing } from "./lib/animations";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Main video composition (16:9) */}
      <Composition
        id="Video"
        component={Video}
        durationInFrames={timing.totalFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      {/* Churn Blueprint Ads (TOF LinkedIn) */}
      <Folder name="ChurnBlueprintAds">
        <Composition
          id="ChurnBlueprintSpreadsheet-1x1"
          component={ChurnBlueprintAd}
          durationInFrames={450}
          fps={30}
          width={1080}
          height={1080}
          schema={churnBlueprintAdSchema}
          defaultProps={{
            headline: "That spreadsheet you’re using for churn prediction is lying.",
            line2: "Signals live in: product usage + billing + support + CRM",
            line3: "Daily features → risk score → CRM fields + Slack/email alerts",
            endLine1: "Free download: B2B SaaS Churn Prediction Blueprint",
            endLine2: "",
            ctaText: "Download",
            url: "inferexlabs.com/churn-blueprint-spreadsheet",
            variant: "spreadsheet",
            showCounter: false,
            counterEnd: 20,
            primaryColor: "#FFBF00",
            accentColor: "#FFBF00",
            backgroundColor: "#050505",
            textColor: "#EDE8DF",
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
          }}
        />
        <Composition
          id="ChurnBlueprintSpreadsheet-4x5"
          component={ChurnBlueprintAd}
          durationInFrames={450}
          fps={30}
          width={1080}
          height={1350}
          schema={churnBlueprintAdSchema}
          defaultProps={{
            headline: "That spreadsheet you’re using for churn prediction is lying.",
            line2: "Signals live in: product usage + billing + support + CRM",
            line3: "Daily features → risk score → CRM fields + Slack/email alerts",
            endLine1: "Free download: B2B SaaS Churn Prediction Blueprint",
            endLine2: "",
            ctaText: "Download",
            url: "inferexlabs.com/churn-blueprint-spreadsheet",
            variant: "spreadsheet",
            showCounter: false,
            counterEnd: 20,
            primaryColor: "#FFBF00",
            accentColor: "#FFBF00",
            backgroundColor: "#050505",
            textColor: "#EDE8DF",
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
          }}
        />
        <Composition
          id="ChurnBlueprintHours-1x1"
          component={ChurnBlueprintAd}
          durationInFrames={450}
          fps={30}
          width={1080}
          height={1080}
          schema={churnBlueprintAdSchema}
          defaultProps={{
            headline: "20+ hours/week wasted on manual health scoring",
            line2: "Automate churn risk scoring from real signals",
            line3: "Push scores into HubSpot/Salesforce + Slack alerts",
            endLine1: "Free technical blueprint",
            endLine2: "B2B SaaS Churn Prediction Blueprint",
            ctaText: "Download",
            url: "inferexlabs.com/churn-blueprint-hours",
            variant: "hours",
            showCounter: true,
            counterEnd: 20,
            primaryColor: "#FFBF00",
            accentColor: "#FFBF00",
            backgroundColor: "#050505",
            textColor: "#EDE8DF",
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
          }}
        />
        <Composition
          id="ChurnBlueprintHours-4x5"
          component={ChurnBlueprintAd}
          durationInFrames={450}
          fps={30}
          width={1080}
          height={1350}
          schema={churnBlueprintAdSchema}
          defaultProps={{
            headline: "20+ hours/week wasted on manual health scoring",
            line2: "Automate churn risk scoring from real signals",
            line3: "Push scores into HubSpot/Salesforce + Slack alerts",
            endLine1: "Free technical blueprint",
            endLine2: "B2B SaaS Churn Prediction Blueprint",
            ctaText: "Download",
            url: "inferexlabs.com/churn-blueprint-hours",
            variant: "hours",
            showCounter: true,
            counterEnd: 20,
            primaryColor: "#FFBF00",
            accentColor: "#FFBF00",
            backgroundColor: "#050505",
            textColor: "#EDE8DF",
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
          }}
        />
        {/* NEW DRAMATIC Hours variant with enhanced visual effects */}
        <Composition
          id="ChurnBlueprintHoursDramatic-1x1"
          component={ChurnBlueprintAdHours}
          durationInFrames={450}
          fps={30}
          width={1080}
          height={1080}
          schema={churnBlueprintAdHoursSchema}
          defaultProps={churnBlueprintAdHoursDefaults}
        />
        <Composition
          id="ChurnBlueprintHoursDramatic-4x5"
          component={ChurnBlueprintAdHours}
          durationInFrames={450}
          fps={30}
          width={1080}
          height={1350}
          schema={churnBlueprintAdHoursSchema}
          defaultProps={churnBlueprintAdHoursDefaults}
        />
        <Composition
          id="ChurnBlueprint60Days-1x1"
          component={ChurnBlueprintAd}
          durationInFrames={450}
          fps={30}
          width={1080}
          height={1080}
          schema={churnBlueprintAdSchema}
          defaultProps={{
            headline: "Most churn is predictable 60+ days early.",
            line2: "The signals are already in your usage, billing, and support data.",
            line3: "Architecture + integration patterns + thresholding + workflow alerts",
            endLine1: "Download the B2B SaaS Churn Prediction Blueprint",
            endLine2: "",
            ctaText: "Download",
            url: "inferexlabs.com/churn-blueprint-60days",
            variant: "60days",
            showCounter: false,
            counterEnd: 20,
            primaryColor: "#FFBF00",
            accentColor: "#FFBF00",
            backgroundColor: "#050505",
            textColor: "#EDE8DF",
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
          }}
        />
        <Composition
          id="ChurnBlueprint60Days-4x5"
          component={ChurnBlueprintAd}
          durationInFrames={450}
          fps={30}
          width={1080}
          height={1350}
          schema={churnBlueprintAdSchema}
          defaultProps={{
            headline: "Most churn is predictable 60+ days early.",
            line2: "The signals are already in your usage, billing, and support data.",
            line3: "Architecture + integration patterns + thresholding + workflow alerts",
            endLine1: "Download the B2B SaaS Churn Prediction Blueprint",
            endLine2: "",
            ctaText: "Download",
            url: "inferexlabs.com/churn-blueprint-60days",
            variant: "60days",
            showCounter: false,
            counterEnd: 20,
            primaryColor: "#FFBF00",
            accentColor: "#FFBF00",
            backgroundColor: "#050505",
            textColor: "#EDE8DF",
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
          }}
        />
      </Folder>
      {/* LinkedIn Ad - Square format with visual editing */}
      <Composition
        id="LinkedInAd"
        component={LinkedInAd}
        durationInFrames={450}
        fps={30}
        width={1080}
        height={1080}
        schema={linkedInAdSchema}
        defaultProps={{
          counter: {
            topLabel: "Every week, your team loses",
            maxValue: 100,
            unit: "hours",
            bottomLabel: "on tasks AI could handle",
            dangerColor: "#FF3B30",
            numberFontSize: 480,
            unitFontSize: 80,
            labelFontSize: 34,
            plusFontSize: 175,
            plusColor: "#FF3B30",
            plusSlideDistance: 45,
            plusOffsetX: 157,
            plusOffsetY: -47,
            plusStartY: -952,
            dustOffsetX: 0,
            dustOffsetY: -88,
            dustDelayFrames: 5,
            verticalGap: 30
          },
          relief: {
            value: "5",
            unit: "min",
            label: "Same task. With AI.",
            successColor: "#34C759",
            valueFontSize: 330,
            unitFontSize: 120,
            labelFontSize: 45,
            valueUnitGap: 20,
            verticalGap: 30
          },
          cta: {
            brandName: "Inferex Labs",
            tagline: "AI that moves the needle.",
            ctaText: "Get the Free AI Blueprint",
            url: "inferexlabs.com",
            brandFontSize: 150,
            taglineFontSize: 26,
            ctaFontSize: 30,
            urlFontSize: 25,
            verticalGap: 40,
            ctaPaddingX: 50,
            ctaPaddingY: 22
          },
          accentColor: "#F5A623"
        }}
      />
      {/* LinkedIn Churn Prediction Ad - 15s square format */}
      <Composition
        id="LinkedInChurnAd"
        component={LinkedInChurnAd}
        durationInFrames={450}
        fps={30}
        width={1080}
        height={1080}
        schema={linkedInChurnAdSchema}
        defaultProps={{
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
            brandName: "Inferex Labs",
            url: "inferexlabs.com"
          },
          logoPath: "brand/logo-256.png",
          primaryColor: "#FFBF00",
          accentColor: "#FFBF00",
          backgroundColor: "#050505",
          textColor: "#EDE8DF",
          layout: {
            global: { logo: { x: 0, y: 0, scale: 2, rotate: 0, opacity: 1 } },
            hook: {
              headline: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
              gauge: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
              orbit: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 }
            },
            pain: {
              scatter: { x: 0, y: -426, scale: 1, rotate: 0, opacity: 1 },
              line1: { x: 0, y: 168, scale: 1, rotate: 0, opacity: 1 },
              line2: { x: 0, y: 163, scale: 1, rotate: 0, opacity: 1 },
              textStack: { gap: 24 },
              manualIcon: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 }
            },
            promise: {
              pulseLottie: { x: 226, y: -9, scale: 1, rotate: 0, opacity: 1 },
              pipelineLottie: { x: 0, y: 254, scale: 2, rotate: 0, opacity: 1 },
              modelCard: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
              outputs: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
              pipelineLogos: {
                salesforce: { x: -43, y: -122, scale: 1, rotate: 0, opacity: 1, size: 100 },
                zendesk: { x: 313, y: -7, scale: 0.75, rotate: 0, opacity: 1, size: 54 },
                stripe: { x: 189, y: -49, scale: 1, rotate: 0, opacity: 1, size: 65 },
                intercom: { x: 208, y: -103, scale: 0.7, rotate: 0, opacity: 1, size: 61 },
                amplitude: { x: 165, y: -15, scale: 1, rotate: 0, opacity: 1, size: 49 },
                snowflake: { x: 50, y: -56, scale: 1, rotate: 0, opacity: 1, size: 35 },
                ix: { x: 219, y: -83, scale: 1, rotate: 0, opacity: 1, size: 64 }
              },
              line1: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
              line2: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
              textStack: { gap: 16 }
            },
            cta: {
              orbit: { x: 0, y: 29, scale: 1, rotate: 0, opacity: 1 },
              blueprintCard: { x: 0, y: 80, scale: 1, rotate: 0, opacity: 1 },
              successBadge: { x: 0, y: 79, scale: 1, rotate: 0, opacity: 1 },
              preText: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
              headline: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
              button: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
              footer: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
              contentStack: { gap: 20 }
            }
          }
        }}
      />
      {/* Individual scenes for development/preview */}
      <Folder name="Scenes">
        <Composition
          id="Hook"
          component={Hook}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="Problem"
          component={Problem}
          durationInFrames={360}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="Transformation"
          component={Transformation}
          durationInFrames={390}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="CTA"
          component={CTA}
          durationInFrames={450}
          fps={30}
          width={1920}
          height={1080}
        />
      </Folder>
    </>
  );
};
