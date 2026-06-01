import "./globals.css";
import type { Metadata } from "next";
import { Instrument_Serif, JetBrains_Mono, DM_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { GoogleTagManager } from "@next/third-parties/google";
import { ThemeProvider } from "@/components/theme-provider";
import { CalEmbedInit } from "@/components/cal-embed-init";
import { config } from "@/lib/config";

// GTM container ID from environment variable
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

// Dramatic serif for headlines - editorial, commanding presence
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-serif",
  display: "swap"
});

// Monospace for UI elements - terminal/operations aesthetic
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap"
});

// Clean sans for body text
const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(config.siteUrl),
  title: {
    default: `${config.brandName} — ${config.tagline}`,
    template: `%s — ${config.brandName}`
  },
  description: config.valueProp,
  alternates: {
    canonical: config.siteUrl
  },
  openGraph: {
    title: `${config.brandName} — ${config.tagline}`,
    description: config.valueProp,
    url: config.siteUrl,
    siteName: config.brandName,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${config.siteUrl}/opengraph-image.png`,
        width: 1200,
        height: 630,
        alt: "Inferex Labs - AI Implementation Services"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: `${config.brandName} — ${config.tagline}`,
    description: config.valueProp,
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
      className={`${instrumentSerif.variable} ${jetbrainsMono.variable} ${dmSans.variable}`}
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
