import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "cool"
  | "ghost-light"
  | "on-dark";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  className?: string;
  external?: boolean;
  onClick?: () => void;
  "aria-label"?: string;
};

const variantClass: Record<ButtonVariant, string> = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  cool: "btn-cool",
  "ghost-light": "btn-ghost-light",
  "on-dark": "btn-on-dark",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  external,
  onClick,
  "aria-label": ariaLabel,
}: ButtonProps) {
  const classes = cn("btn", variantClass[variant], className);

  if (external || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={classes}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {children}
    </Link>
  );
}
