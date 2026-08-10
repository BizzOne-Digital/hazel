import { organization } from "@/data/config";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  /** Show only the SVG mark */
  markOnly?: boolean;
  /** Accessible name when the logo is not inside a labeled link */
  title?: string;
  /** Hide from AT when a parent link already labels the destination */
  decorative?: boolean;
};

/** Brand mark: warm sun + cool airflow */
function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      className={cn("logo-mark", className)}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="40" height="40" rx="10" fill="#25221F" />
      <circle cx="25" cy="14" r="8" fill="#D9783D" />
      <circle cx="25" cy="14" r="4" fill="#F5EBDD" opacity="0.35" />
      <path
        d="M7 27c6-6.5 14-9 22-7"
        stroke="#6F9C98"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M9 33c6.5-5 15-7 23-5"
        stroke="#C7DEDF"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Site logo — SVG mark with optional wordmark.
 * Wordmark color follows `currentColor` for header theme changes.
 */
export function Logo({
  className,
  markOnly = false,
  title = organization.name,
  decorative = false,
}: LogoProps) {
  const a11y = decorative
    ? { "aria-hidden": true as const }
    : { role: "img" as const, "aria-label": title };

  if (markOnly) {
    return (
      <span className={cn("logo logo--mark", className)} {...a11y}>
        <LogoMark />
      </span>
    );
  }

  return (
    <span className={cn("logo", className)} {...a11y}>
      <LogoMark />
      <span className="logo-wordmark" aria-hidden="true">
        <span className="logo-wordmark__line">Operation Air</span>
        <span className="logo-wordmark__line">Ministry</span>
      </span>
    </span>
  );
}
