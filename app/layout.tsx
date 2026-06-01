import "./globals.css";
import type { Metadata } from "next";
import { Fraunces, Inter, IBM_Plex_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { GoogleTagManager } from "@next/third-parties/google";
import { ThemeProvider } from "@/components/theme-provider";
import { CalEmbedInit } from "@/components/cal-embed-init";
import { config } from "@/lib/config";

// GTM container ID from environment variable
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

// Display serif for headlines - warm, characterful, optical sizing for presence
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  axes: ["opsz"]
});

// Body + UI sans - neutral, highly readable
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

// Humanist monospace for small labels and accents
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(config.siteUrl),
  title: {
    default: `${config.brandName} — ${config.tagline}`,
    template: `%s — ${config.brandName}`
  },
  description: config.metaDescription,
  alternates: {
    canonical: config.siteUrl
  },
  openGraph: {
    title: `${config.brandName} — ${config.tagline}`,
    description: config.metaDescription,
    url: config.siteUrl,
    siteName: config.brandName,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${config.siteUrl}/opengraph-image.png`,
        width: 1200,
        height: 630,
        alt: "Inferex Labs - Automation Systems for Branson Businesses"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: `${config.brandName} — ${config.tagline}`,
    description: config.metaDescription,
    images: [`${config.siteUrl}/opengraph-image.png`]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${plexMono.variable} ${inter.variable}`}
    >
      {GTM_ID && <GoogleTagManager gtmId={GTM_ID} />}
      <body className="min-h-screen bg-background text-foreground font-sans">
        <ThemeProvider>
          <CalEmbedInit />
          <a href="#content" className="skip-link">
            Skip to content
          </a>
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
