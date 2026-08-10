/**
 * Central site configuration for Operation Air Ministry.
 * Mark unknown values clearly so they can be updated when verified.
 */

export const organization = {
  name: "Operation Air Ministry",
  shortName: "OAM",
  tagline: "Bringing relief, dignity and safer homes to qualifying seniors in Liberty County.",
  footerStatement:
    "Helping qualifying seniors in Liberty County find relief from dangerous summer heat.",
  location: "Liberty County",
  email: "hlove1957@aol.com",
  emailUrl: "mailto:hlove1957@aol.com",
  phone: "936-641-3428",
  phoneUrl: "tel:+19366413428",
  phoneDisplay: "936-641-3428",
} as const;

/**
 * PENDING / NOT PROVIDED — replace when verified client assets are supplied.
 */
export const pendingLinks = {
  /** PENDING: No verified donation URL supplied */
  donationUrl: null as string | null,
  /** PENDING: No social URLs supplied */
  social: {
    facebook: null as string | null,
    instagram: null as string | null,
    twitter: null as string | null,
  },
  /** NOT PROVIDED: No physical address supplied */
  physicalAddress: null as string | null,
  /** PENDING: Connect a real form endpoint (Formspree, Netlify Forms, etc.) */
  formEndpoint: null as string | null,
  /**
   * NOT PROVIDED: No approved client photography supplied.
   * Site currently uses abstract environmental visuals in /public/images.
   */
  approvedPhotography: false,
  /** NOT PROVIDED: No real testimonials supplied */
  realTestimonialsProvided: false,
} as const;

/** Internal routes used when external donation/support links are unavailable */
export const fallbackRoutes = {
  donation: "/contact?purpose=donation",
  assistance: "/contact?purpose=assistance",
  testimonial: "/contact?purpose=testimonial",
  volunteer: "/contact?purpose=volunteer",
  support: "/contact?purpose=donation",
} as const;

export const seoDefaults = {
  siteName: "Operation Air Ministry",
  titleTemplate: "%s | Operation Air Ministry",
  defaultTitle: "Operation Air Ministry | Cooling Assistance for Seniors",
  defaultDescription:
    "Operation Air Ministry helps qualifying seniors on fixed incomes in Liberty County access working air-conditioning units through sourcing, delivery and installation assistance.",
  /** PENDING: Replace with production canonical origin */
  canonicalBase: "https://www.operationairministry.example",
  locale: "en_US",
  twitterHandle: null as string | null,
} as const;

export const introSessionKey = "oam-intro-seen";

export type ContactPurpose =
  | "assistance"
  | "donation"
  | "volunteer"
  | "testimonial"
  | "general";

export const contactPurposeMap: Record<
  string,
  { value: string; label: string }
> = {
  assistance: {
    value: "assistance",
    label: "Request Air-Conditioning Assistance",
  },
  donation: {
    value: "donation",
    label: "Donate or Support",
  },
  volunteer: {
    value: "volunteer",
    label: "Volunteer",
  },
  testimonial: {
    value: "testimonial",
    label: "Share a Testimonial",
  },
  general: {
    value: "general",
    label: "General Question",
  },
};

export const contactReasons = [
  contactPurposeMap.assistance,
  contactPurposeMap.donation,
  contactPurposeMap.volunteer,
  contactPurposeMap.testimonial,
  contactPurposeMap.general,
] as const;
