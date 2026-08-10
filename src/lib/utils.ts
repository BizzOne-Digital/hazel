import { pendingLinks, fallbackRoutes } from "@/data/config";

/** Returns verified donation URL or contact fallback */
export function getSupportHref(): string {
  return pendingLinks.donationUrl ?? fallbackRoutes.donation;
}

export function getAssistanceHref(): string {
  return fallbackRoutes.assistance;
}

export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}
