import { Metadata } from "next";
import { config } from "@/lib/config";
import { ChurnBlueprintLanding } from "../churn-blueprint/churn-blueprint-landing";

const pageTitle = "Your Churn Spreadsheet Is Lying";
const pageDescription =
  "Churn signals are scattered across product, billing, support, and CRM. Download the free blueprint to build a unified churn prediction system.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  robots: {
    index: false,
    follow: true
  },
  alternates: {
    canonical: `${config.siteUrl}/churn-blueprint-spreadsheet`
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `${config.siteUrl}/churn-blueprint-spreadsheet`,
    siteName: config.brandName,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${config.siteUrl}/og-churn-blueprint.png`,
        width: 1200,
        height: 630,
        alt: "Your Churn Spreadsheet Is Lying - Blueprint by Inferex Labs"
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

export default function ChurnBlueprintSpreadsheetPage() {
  return (
    <ChurnBlueprintLanding
      heroTitle="Your churn spreadsheet is lying."
      problemBullets={problemBullets}
      redirectTo="/churn-blueprint/thank-you"
      urlPath="inferexlabs.com/churn-blueprint-spreadsheet"
    />
  );
}
