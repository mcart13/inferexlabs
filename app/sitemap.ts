import { MetadataRoute } from "next";
import { config } from "@/lib/config";

const buildTime = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = config.siteUrl;

  // Core pages - high priority
  const corePages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: buildTime,
      changeFrequency: "weekly",
      priority: 1.0
    }
  ];

  // Note: Excluded pages (noindex or paid-only):
  // - /blueprint (noindex set)
  // - /teardown (noindex set)
  // - /blueprint/thank-you (noindex set)
  // - /churn-blueprint (paid-only, noindex)
  // - /churn-blueprint-hours (paid-only, noindex)
  // - /churn-blueprint-60days (paid-only, noindex)
  // - /churn-blueprint-spreadsheet (paid-only, noindex)
  // - /churn-blueprint/thank-you (noindex set)

  return [...corePages];
}
