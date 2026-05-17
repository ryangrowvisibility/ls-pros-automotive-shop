import type { Metadata } from "next";
import { Familjen_Grotesk, Schibsted_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const familjen = Familjen_Grotesk({
  variable: "--font-familjen",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ls-pros-automotive-shop.vercel.app"),
  title: "LS Pros Automotive Shop | Factory-Trained GM Techs in South Sacramento",
  description:
    "Family-owned auto repair on Butte Ave since 2014. Factory-trained GM technicians, honest diagnostics, brakes, electrical and engine work at independent-shop prices. 4.9 stars across 62 reviews.",
  openGraph: {
    title: "LS Pros Automotive Shop | South Sacramento Auto Repair",
    description:
      "Factory-trained GM techs at independent-shop prices. Family-owned on Butte Ave since 2014. 4.9 stars, 62 reviews.",
    type: "website",
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: "LS Pros Automotive Shop",
  description:
    "Family-owned auto repair shop with factory-trained GM technicians in South Sacramento.",
  telephone: "+1-916-736-2265",
  address: {
    "@type": "PostalAddress",
    streetAddress: "7946 Butte Ave",
    addressLocality: "Sacramento",
    addressRegion: "CA",
    postalCode: "95826",
    addressCountry: "US",
  },
  url: "https://ls-pros-automotive-shop.vercel.app",
  foundingDate: "2014",
  areaServed: "South Sacramento, CA",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "62",
  },
  sameAs: ["https://www.facebook.com/p/Ls-Pros-100068535866672/"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${familjen.variable} ${schibsted.variable} ${jetbrains.variable} antialiased`}
    >
      <body className="min-h-[100dvh]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
