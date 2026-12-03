import type { Metadata, Viewport } from "next";
import { Archivo, Geist_Mono } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import QuestLog from "@/components/quest/QuestLog";
import { site } from "@/content/site";
import { services } from "@/content/services";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  style: ["normal", "italic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#0c0a09",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Mirage Consulting | Software, AI, 3D & Gamification",
    template: "%s | Mirage Consulting",
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    url: site.url,
    title: "Mirage Consulting | We make the mirage real",
    description: site.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mirage Consulting | We make the mirage real",
    description: site.description,
  },
  keywords: [
    "digital transformation",
    "software development",
    "applied AI",
    "AI agents",
    "3D configurator",
    "digital twin",
    "WebGL",
    "XR",
    "gamification",
    "serious games",
    "process automation",
    "data analytics",
    "cloud",
    "cybersecurity",
    "UAE",
    "Dubai",
    "Sharjah",
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  email: site.email,
  description: site.description,
  logo: `${site.url}/apple-icon`,
  parentOrganization: {
    "@type": "Organization",
    name: site.parent.name,
    url: site.parent.url,
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.line1,
    addressLocality: site.address.city,
    addressCountry: "AE",
  },
  knowsAbout: services.map((s) => s.name),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} ${geistMono.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ember focus:px-4 focus:py-2 focus:text-night"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <QuestLog />
      </body>
    </html>
  );
}
