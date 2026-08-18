/**
 * Testimonials data file.
 * When real stories are approved, add entries here.
 * Do not invent names, quotes, or photos.
 */

export type Testimonial = {
  id: string;
  quote: string;
  attribution: string;
  role?: string;
  permissionConfirmed: boolean;
};

/**
 * REAL TESTIMONIALS: not provided.
 * Keep this array empty until permissioned stories are supplied.
 */
export const testimonials: Testimonial[] = [];

export const testimonialsEmptyState = {
  heading: "Community stories will be shared here with permission.",
  supporting:
    "If Operation Air Ministry has helped you or someone you know, you may contact the ministry to share your experience.",
  ctaLabel: "Share Your Story",
  ctaHref: "/contact?purpose=testimonial",
} as const;
