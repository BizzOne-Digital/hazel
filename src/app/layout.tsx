import { Fraunces, Source_Sans_3 } from "next/font/google";
import type { Metadata } from "next";
import { SkipToContent } from "@/components/layout/SkipToContent";
import { SiteShell } from "@/components/layout/SiteShell";
import { organization, seoDefaults } from "@/data/config";
import { organizationJsonLd } from "@/lib/seo";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(seoDefaults.canonicalBase),
  title: {
    default: seoDefaults.defaultTitle,
    template: seoDefaults.titleTemplate,
  },
  description: seoDefaults.defaultDescription,
  openGraph: {
    type: "website",
    siteName: seoDefaults.siteName,
    locale: seoDefaults.locale,
    title: seoDefaults.defaultTitle,
    description: seoDefaults.defaultDescription,
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = organizationJsonLd();

  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${sourceSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col overflow-x-clip w-full max-w-full">
        <SkipToContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteShell>{children}</SiteShell>
        <span className="sr-only">{organization.name}</span>
      </body>
    </html>
  );
}
