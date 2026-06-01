import { Metadata } from "next";
import { config } from "@/lib/config";
import { ChurnBlueprintLanding } from "../churn-blueprint/churn-blueprint-landing";

const pageTitle = "Predict Churn 60+ Days Earlier";
const pageDescription =
  "Build a production churn prediction system that flags risk early enough for CS to intervene. Free blueprint for B2B SaaS teams.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  robots: {
    index: false,
    follow: true
  },
  alternates: {
    canonical: `${config.siteUrl}/churn-blueprint-60days`
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `${config.siteUrl}/churn-blueprint-60days`,
    siteName: config.brandName,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${config.siteUrl}/og-churn-blueprint.png`,
        width: 1200,
        height: 630,
        alt: "Predict Churn 60+ Days Earlier - Blueprint by Inferex Labs"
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
  "Risk is visible in usage + support trends, but nobody is watching systematically.",
  "Renewal surprises are expensive.",
  "Churn prevention is a workflow problem, not a model problem.",
  "Most attempts die at data + integration."
];

export default function ChurnBlueprint60DaysPage() {
  return (
    <ChurnBlueprintLanding
      heroTitle="Predict churn 60+ days earlier."
      heroSupport="Build a production churn prediction system that flags risk early enough for CS to intervene--without living in a separate dashboard."
      problemBullets={problemBullets}
      redirectTo="/churn-blueprint/thank-you"
      urlPath="inferexlabs.com/churn-blueprint-60days"
    />
  );
}
