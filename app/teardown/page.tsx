import { Metadata } from "next";
import { TeardownLanding } from "./teardown-landing";

export const metadata: Metadata = {
  title: "Free AI Opportunity Teardown",
  description:
    "Book a free 15-minute AI Opportunity Teardown. Get one workflow mapped with data sources, integration path, and next steps.",
  robots: {
    index: false,
    follow: false
  }
};

export default function TeardownPage() {
  return <TeardownLanding />;
}
