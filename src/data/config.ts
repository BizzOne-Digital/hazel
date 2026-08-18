/**
 * Central site configuration for Operation Air Ministry.
 * Mark unknown values clearly so they can be updated when verified.
 */

export const organization = {
  name: "Operation Air Ministry",
  shortName: "OAM",
  tagline:
    "Bringing relief, dignity and safer homes to qualifying seniors in Liberty County and Baytown, Texas.",
  footerStatement:
    "Helping qualifying seniors in Liberty County and Baytown, Texas find relief from dangerous summer heat.",
  location: "Liberty County and Baytown, Texas",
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
  /**
   * PENDING: Optional external donation URL.
   * Online giving now runs through the `/donate` page — see the `paypal`
   * config below. This stays available for a future third-party platform.
   */
  donationUrl: null as string | null,
  /** PENDING: No social URLs supplied */
  social: {
    facebook: null as string | null,
    instagram: null as string | null,
    twitter: null as string | null,
  },
  /** NOT PROVIDED: No physical address supplied */
  physicalAddress: null as string | null,
  /** Contact form API — sends via AOL SMTP when server env vars are set */
  formEndpoint: "/api/contact",
  /**
   * NOT PROVIDED: No approved client photography supplied.
   * Site currently uses abstract environmental visuals in /public/images.
   */
  approvedPhotography: false,
  /** NOT PROVIDED: No real testimonials supplied */
  realTestimonialsProvided: false,
} as const;

function envOrNull(value: string | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

/**
 * PayPal donation configuration.
 *
 * Primary option: `donateUrl` — the ministry's full PayPal donate link.
 * Optional fallbacks below can also be set via `.env.local`.
 */
export const paypal = {
  /**
   * Client-supplied PayPal donate link.
   * Opens PayPal’s secure donation page in a new tab.
   */
  donateUrl:
    envOrNull(process.env.NEXT_PUBLIC_PAYPAL_DONATE_URL) ??
    "https://www.paypal.com/donate/?business=XBDKEYTSFAKEG&no_recurring=0&item_name=I+provide+air+conditioners+to+senior+citizens+who+can%E2%80%99t+afford+one+on+a+fixed+income&currency_code=USD",
  hostedButtonId: envOrNull(process.env.NEXT_PUBLIC_PAYPAL_HOSTED_BUTTON_ID),
  businessEmail: envOrNull(process.env.NEXT_PUBLIC_PAYPAL_BUSINESS_EMAIL),
  paypalMeHandle: envOrNull(process.env.NEXT_PUBLIC_PAYPAL_ME_HANDLE),
  currency: "USD",
  itemName:
    "I provide air conditioners to senior citizens who can’t afford one on a fixed income",
  /** Suggested amounts shown as quick-select buttons (optional panel) */
  suggestedAmounts: [25, 50, 100, 250] as const,
  /**
   * NOT VERIFIED: 501(c)(3) status and tax-deductibility have not been
   * confirmed. Do not display tax-deductible language until verified.
   */
  taxDeductibleVerified: false,
} as const;

/** Internal routes used when external donation/support links are unavailable */
export const fallbackRoutes = {
  donation: "/donate",
  assistance: "/contact?purpose=assistance",
  testimonial: "/contact?purpose=testimonial",
  volunteer: "/contact?purpose=volunteer",
  support: "/donate",
} as const;

export const seoDefaults = {
  siteName: "Operation Air Ministry",
  titleTemplate: "%s | Operation Air Ministry",
  defaultTitle: "Operation Air Ministry | Cooling Assistance for Seniors",
  defaultDescription:
    "Operation Air Ministry helps qualifying seniors on fixed incomes in Liberty County and Baytown, Texas access working air-conditioning units through sourcing, delivery and installation assistance.",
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
