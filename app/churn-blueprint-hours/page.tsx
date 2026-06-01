import { Metadata } from "next";
import { config } from "@/lib/config";
import { ChurnBlueprintLanding } from "../churn-blueprint/churn-blueprint-landing";

const pageTitle = "Stop Wasting 100+ Hours/Week on Manual Health Scoring";
const pageDescription =
  "Automate churn risk scoring from real signals and push it into your CS workflow. Download the free blueprint for B2B SaaS teams.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  robots: {
    index: false,
    follow: true
  },
  alternates: {
    canonical: `${config.siteUrl}/churn-blueprint-hours`
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `${config.siteUrl}/churn-blueprint-hours`,
    siteName: config.brandName,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${config.siteUrl}/og-churn-blueprint.png`,
        width: 1200,
        height: 630,
        alt: "Stop Manual Health Scoring - Churn Blueprint by Inferex Labs"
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
  "CS/RevOps pulls usage and ticket data manually.",
  "No repeatable intervention workflow.",
  "False alarms lead to alert fatigue.",
  "Engineering doesn't have bandwidth to productionize it."
];

export default function ChurnBlueprintHoursPage() {
  return (
    <ChurnBlueprintLanding
      heroTitle="Stop wasting 100+ hours/week on manual health scoring."
      heroSupport="Automate churn risk scoring from real signals and push it into your CS workflow (CRM + Slack/email alerts)."
      problemBullets={problemBullets}
      redirectTo="/churn-blueprint/thank-you"
      urlPath="inferexlabs.com/churn-blueprint-hours"
    />
  );
}
