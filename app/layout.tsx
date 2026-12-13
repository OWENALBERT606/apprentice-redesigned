import type { Metadata } from "next";
import { Rethink_Sans } from "next/font/google";
import "./globals.css";
import { Support } from "@/components/site/support";
import { Analytics } from "@/components/site/analytics";
import { JsonLd } from "@/components/site/json-ld";
import { siteConfig } from "@/config/site";
import { organization, organizationId, siteUrl } from "@/lib/seo";
const inter = Rethink_Sans({ subsets: ["latin"], display: "swap" });

const description =
  "APPRENTICE is a nonprofit empowering communities in South Sudan through education, skills, health, clean water and sponsorship. Donate, volunteer or sponsor a child.";

export const metadata: Metadata = {
  title: {
    default: "APPRENTICE | Community empowerment in South Sudan",
    template: "%s",
  },
  metadataBase: new URL(siteConfig.url),
  description,
  applicationName: "APPRENTICE",
  authors: [{ name: "APPRENTICE", url: siteUrl }],
  creator: "APPRENTICE",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "APPRENTICE | Community empowerment in South Sudan",
    description: description,
    siteName: "APPRENTICE",
  },
  twitter: {
    card: "summary_large_image",
    title: "APPRENTICE | Community empowerment in South Sudan",
    description,
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  manifest: "/site.webmanifest",
  // Set these in the hosting settings after adding the site to each search console.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
};

const siteMarkup = {
  "@context": "https://schema.org",
  "@graph": [
    organization,
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "APPRENTICE",
      inLanguage: "en",
      publisher: { "@id": organizationId },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <JsonLd data={siteMarkup} />
        {children}
        <Support />
        <Analytics />
      </body>
    </html>
  );
}
