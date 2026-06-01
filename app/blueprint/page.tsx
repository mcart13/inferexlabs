import { Metadata } from "next";
import { BlueprintLanding } from "./blueprint-landing";

export const metadata: Metadata = {
  title: "AI Implementation Blueprint",
  description:
    "Download the AI Implementation Blueprint: a practical framework for CTOs to ship one high-ROI AI workflow into production.",
  robots: {
    index: false,
    follow: false
  }
};

export default function BlueprintPage() {
  return <BlueprintLanding />;
}
