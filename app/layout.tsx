import type { Metadata } from "next";

import { clashDisplay, satoshi } from "@/lib/fonts";
import { SITE } from "@/constants/site";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { Navbar } from "@/components/navbar/navbar";
import { Footer } from "@/components/footer/footer";
import { CookieConsent } from "@/components/cookie-consent";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.brand} | ${SITE.tagline}`,
    template: `%s | ${SITE.brand}`,
  },
  description: SITE.description,
  keywords: [
    "JEE coaching",
    "NEET coaching",
    "competitive exam coaching",
    "career counselling India",
    "SKC Education",
    "Soumyakalpana Consultancy",
  ],
  authors: [{ name: SITE.legalName }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.url,
    title: `${SITE.brand} | ${SITE.tagline}`,
    description: SITE.description,
    siteName: SITE.brand,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.brand} | ${SITE.tagline}`,
    description: SITE.description,
  },
  icons: {
    icon: "/images/brand/skc-logo.png",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: SITE.brand,
  legalName: SITE.legalName,
  url: SITE.url,
  logo: `${SITE.url}/images/brand/skc-logo.png`,
  foundingDate: String(SITE.founded),
  email: SITE.email,
  telephone: SITE.phone,
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "BE-183, Block B, Front Side, Ground Floor, Hari Nagar",
      addressLocality: "New Delhi",
      addressRegion: "Delhi",
      postalCode: "110064",
      addressCountry: "IN",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "Plot No. 1178/7D, Sector-9, CDA",
      addressLocality: "Cuttack",
      addressRegion: "Odisha",
      postalCode: "753014",
      addressCountry: "IN",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${clashDisplay.variable} ${satoshi.variable} h-full antialiased`}
    >
      <body className="noise relative min-h-full flex flex-col overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <SmoothScrollProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <CookieConsent />
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
