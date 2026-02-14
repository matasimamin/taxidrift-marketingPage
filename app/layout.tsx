import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import { faqEntries } from "@/lib/faq";
import { appDescription, brandName, ogImageUrl, siteUrl } from "@/lib/seo";
import "./globals.css";

const geistSans = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${brandName} - Digital plattform för taxiadministration`,
    template: `%s | ${brandName}`,
  },
  description: appDescription,
  keywords: [
    "taxiåkeri",
    "åkeribolag",
    "tidsrapportering",
    "schemaläggning",
    "fordonshantering",
    "TaxiDrift",
    "administration taxi",
  ],
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: siteUrl,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: `${brandName}  digitaliserar taxi- och åkeribolag`,
    description: appDescription,
    url: siteUrl,
    siteName: brandName,
    locale: "sv_SE",
    type: "website",
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: `${brandName} dashboard och app`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${brandName} | Scheman, tidsrapportering och fordonshantering`,
    description: appDescription,
    images: [ogImageUrl],
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#0F172A",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: brandName,
  applicationCategory: "BusinessApplication",
  operatingSystem: "iOS, Android, Web",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "SEK",
    description: "Kostnadsfri demo och testperiod",
  },
  description: appDescription,
  publisher: {
    "@type": "Organization",
    name: brandName,
    url: siteUrl,
  },
};

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqEntries.map((entry) => ({
    "@type": "Question",
    name: entry.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: entry.answer,
    },
  })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sv">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqStructuredData),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
