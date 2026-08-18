import type { Metadata } from "next";
import { organization, seoDefaults } from "@/data/config";

type PageSeo = {
  title: string;
  description: string;
  path: string;
};

export function buildMetadata({
  title,
  description,
  path,
}: PageSeo): Metadata {
  const url = `${seoDefaults.canonicalBase}${path}`;
  const fullTitle =
    title === seoDefaults.defaultTitle
      ? title
      : `${title} | ${organization.name}`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: seoDefaults.siteName,
      locale: seoDefaults.locale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: organization.name,
    description: seoDefaults.defaultDescription,
    email: organization.email,
    telephone: organization.phone,
    areaServed: {
      "@type": "AdministrativeArea",
      name: organization.location,
    },
    url: seoDefaults.canonicalBase,
  };
}
