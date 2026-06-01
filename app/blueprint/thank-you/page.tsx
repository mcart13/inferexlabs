import { Metadata } from "next";
import { ThankYouLanding } from "./thank-you-landing";

export const metadata: Metadata = {
  title: "Your Blueprint is Ready",
  description:
    "Download the AI Implementation Blueprint and book your free AI Opportunity Teardown.",
  robots: {
    index: false,
    follow: false
  }
};

export default function ThankYouPage() {
  return <ThankYouLanding />;
}
