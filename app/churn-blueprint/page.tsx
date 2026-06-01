import { Metadata } from "next";
import { config } from "@/lib/config";
import { ChurnBlueprintLanding } from "./churn-blueprint-landing";

const pageTitle = "B2B SaaS Churn Prediction Blueprint";
const pageDescription =
  "Download the free blueprint: Build a proactive churn prediction system that unifies signals from usage, billing, and support into actionable CRM workflows.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  robots: {
    index: false,
    follow: true
  },
  alternates: {
    canonical: `${config.siteUrl}/churn-blueprint`
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `${config.siteUrl}/churn-blueprint`,
    siteName: config.brandName,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${config.siteUrl}/og-churn-blueprint.png`,
        width: 1200,
        height: 630,
        alt: "B2B SaaS Churn Prediction Blueprint by Inferex Labs"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: [`${config.siteUrl}/og-churn-blueprint.png`]
  }
};

const problemBullets = [
  "Signals live across 4-6 tools with no consistent join key.",
  "Health scores are manual and inconsistent.",
  "You find out at renewal time (too late).",
  "Dashboards don't trigger action, but workflows do."
];

export default function ChurnBlueprintPage() {
  return (
    <ChurnBlueprintLanding
      heroTitle="Build a proactive churn prediction system."
      heroSupport="This blueprint shows how to unify churn signals and operationalize intervention inside your CS workflow."
      problemBullets={problemBullets}
      redirectTo="/churn-blueprint/thank-you"
      urlPath="inferexlabs.com/churn-blueprint"
    />
  );
}
