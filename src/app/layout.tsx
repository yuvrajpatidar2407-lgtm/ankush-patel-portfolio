import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "./globals.css";
import { portfolioConfig } from "@/config/portfolio";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B192C",
};

export const metadata: Metadata = {
  metadataBase: new URL(portfolioConfig.seo.siteUrl),
  title: {
    default: portfolioConfig.seo.title,
    template: `%s | ${portfolioConfig.personal.fullName}`,
  },
  description: portfolioConfig.seo.description,
  keywords: [...portfolioConfig.seo.keywords],
  authors: [{ name: portfolioConfig.personal.fullName }],
  creator: portfolioConfig.personal.fullName,
  publisher: portfolioConfig.personal.fullName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    locale: "en_IN",
    url: "/",
    siteName: portfolioConfig.seo.websiteTitle,
    title: portfolioConfig.seo.title,
    description: portfolioConfig.seo.description,
    firstName: "Ankush",
    lastName: "Patel",
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioConfig.seo.title,
    description: portfolioConfig.seo.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const activeSocialUrls = portfolioConfig.socialLinks
    .filter((item) => item.external && item.url.trim().length > 0 && item.id !== "whatsapp")
    .map((item) => item.url);

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolioConfig.personal.fullName,
    url: portfolioConfig.seo.siteUrl,
    email: `mailto:${portfolioConfig.contact.emailAddress}`,
    jobTitle: portfolioConfig.personal.identityLine,
    description: portfolioConfig.seo.description,
    homeLocation: {
      "@type": "Place",
      name: portfolioConfig.personal.nativePlace,
    },
    workLocation: {
      "@type": "Place",
      name: portfolioConfig.personal.currentLocation,
    },
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Sage University",
      },
    ],
    knowsAbout: [
      "Criminal Law",
      "Civil Law",
      "Corporate Law",
      "Constitutional Law",
      "Legal Research",
      "Legal Drafting",
      "Public Policy",
      "Youth Leadership",
    ],
    sameAs: activeSocialUrls,
  };

  return (
    <html lang="en">
      <body className="bg-white text-navy-900 antialiased selection:bg-gold-500 selection:text-navy-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
