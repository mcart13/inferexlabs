import { Metadata } from "next";
import { ChurnThankYouLanding } from "./thank-you-landing";

export const metadata: Metadata = {
  title: "Your Churn Blueprint is Ready",
  description:
    "Download the B2B SaaS Churn Prediction Blueprint and book your free AI Opportunity Teardown.",
  robots: {
    index: false,
    follow: false
  }
};

export default function ChurnBlueprintThankYouPage() {
  return <ChurnThankYouLanding />;
}
