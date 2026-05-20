import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
  preload: true,
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://simplybeauty.ba"),
  title: "Simply Beauty | Beauty Studio Han Pijesak",
  description:
    "Simply Beauty je moderni beauty studio u Han Pijesku posvećen profesionalnoj njezi lica, trepavica, obrva i noktiju. Microneedling, CC Glow, Hydrafacial, lash i brow lifting, manikir i pedikir.",
  keywords: [
    "beauty salon Han Pijesak",
    "microneedling",
    "CC Glow",
    "Hydrafacial",
    "lash lifting",
    "brow lifting",
    "njega lica",
    "manikir",
    "pedikir",
    "beauty studio Bosna",
    "Simply Beauty",
  ],
  openGraph: {
    type: "website",
    locale: "bs_BA",
    url: "https://simplybeauty.ba",
    siteName: "Simply Beauty",
    title: "Simply Beauty | Beauty Studio Han Pijesak",
    description:
      "Profesionalni beauty tretmani u Han Pijesku. Njega lica, trepavice, obrve i nokti.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Simply Beauty — Beauty Studio Han Pijesak",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Simply Beauty | Beauty Studio Han Pijesak",
    description:
      "Profesionalni beauty tretmani u Han Pijesku. Njega lica, trepavice, obrve i nokti.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  alternates: {
    canonical: "/",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: "Simply Beauty",
  description:
    "Moderni beauty studio u Han Pijesku posvećen profesionalnoj njezi lica, trepavica, obrva i noktiju.",
  url: "https://simplybeauty.ba",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Han Pijesak",
    addressRegion: "Republika Srpska",
    addressCountry: "BA",
  },
  sameAs: ["https://www.instagram.com/simplybeauty.zs/"],
  priceRange: "$$",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Beauty tretmani",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Microneedling" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "CC Glow" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Hydrafacial" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Lash lifting" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Brow lifting" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Manikir" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Pedikir" },
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="bs" className={`${cormorant.variable} ${dmSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
