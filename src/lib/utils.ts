import { fallbackRoutes } from "@/data/config";

/** Support/donation entry point — the on-site donate page */
export function getSupportHref(): string {
  return fallbackRoutes.donation;
}

export function getAssistanceHref(): string {
  return fallbackRoutes.assistance;
}

export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}
