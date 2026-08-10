"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { primaryNav } from "@/data/navigation";
import { organization } from "@/data/config";
import { getAssistanceHref, getSupportHref, cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/ButtonLink";

type Props = {
  variant?: "auto" | "solid" | "transparent" | "dark";
};

export function Header({ variant = "auto" }: Props) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);
  const menuId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  if (menuPath !== pathname) {
    setMenuPath(pathname);
    if (open) setOpen(false);
  }

  const isIntro = pathname === "/";
  const isDarkHero =
    pathname === "/home" ||
    pathname === "/about" ||
    pathname === "/services" ||
    pathname === "/testimonials" ||
    pathname === "/contact";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("lock-scroll", open);
    return () => document.body.classList.remove("lock-scroll");
  }, [open]);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key !== "Tab" || !menuRef.current) return;

      const focusable = menuRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  let headerClass = "site-header--solid";
  if (variant === "transparent" || (variant === "auto" && !scrolled && (isIntro || isDarkHero))) {
    headerClass = "site-header--transparent";
  } else if (variant === "dark") {
    headerClass = "site-header--dark";
  } else if (scrolled && isDarkHero) {
    headerClass = "site-header--solid";
  }

  if (isIntro && !scrolled) {
    headerClass = "site-header--transparent";
  }

  return (
    <>
      <header className={cn("site-header", headerClass)}>
        <div
          className="section-narrow"
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
            paddingInline: "clamp(1.25rem, 4vw, 3rem)",
          }}
        >
          <Link
            href="/home"
            className="display logo-text"
            style={{
              fontSize: "clamp(0.88rem, 1.6vw, 1.15rem)",
              letterSpacing: "0.04em",
              textDecoration: "none",
              fontWeight: 600,
              maxWidth: "min(14rem, 55vw)",
              lineHeight: 1.2,
              minWidth: 0,
              flex: "1 1 auto",
            }}
          >
            {organization.name.toUpperCase()}
          </Link>

          <nav
            className="nav-desktop"
            aria-label="Primary"
          >
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link"
                aria-current={pathname === item.href ? "page" : undefined}
                style={{ fontSize: "0.95rem" }}
              >
                {item.label}
              </Link>
            ))}
            <ButtonLink
              href={getSupportHref()}
              variant={headerClass.includes("solid") ? "secondary" : "ghost-light"}
              className="header-cta"
            >
              Support the Mission
            </ButtonLink>
            <ButtonLink
              href={getAssistanceHref()}
              variant="primary"
              className="header-cta"
            >
              Request Assistance
            </ButtonLink>
          </nav>

          <button
            type="button"
            className="nav-menu-btn btn btn-ghost-light"
            style={{
              minHeight: 48,
              minWidth: 48,
              flex: "0 0 auto",
              borderColor: "currentColor",
              color: "inherit",
              padding: "0.5rem 0.85rem",
            }}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen(true)}
          >
            Menu
          </button>
        </div>
      </header>

      {open && (
        <div
          ref={menuRef}
          id={menuId}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 150,
            width: "100%",
            maxWidth: "100%",
            background: "var(--charcoal)",
            color: "var(--warm-cream)",
            display: "flex",
            flexDirection: "column",
            padding: "1rem",
            overflowY: "auto",
            overflowX: "hidden",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "2rem",
            }}
          >
            <span className="display" style={{ fontSize: "1.1rem", fontWeight: 600 }}>
              {organization.name}
            </span>
            <button
              ref={closeRef}
              type="button"
              className="btn btn-ghost-light"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            >
              Close
            </button>
          </div>

          <nav aria-label="Mobile primary" style={{ display: "grid", gap: "0.5rem" }}>
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                style={{
                  fontSize: "1.75rem",
                  fontFamily: "var(--font-display)",
                  textDecoration: "none",
                  padding: "0.75rem 0",
                  borderBottom: "1px solid rgba(245,235,221,0.15)",
                }}
                aria-current={pathname === item.href ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div style={{ marginTop: "auto", display: "grid", gap: "1rem", paddingTop: "2rem" }}>
            <a href={organization.phoneUrl} style={{ fontSize: "1.35rem", fontWeight: 700 }}>
              Call {organization.phone}
            </a>
            <a href={organization.emailUrl} style={{ fontSize: "1.05rem" }}>
              {organization.email}
            </a>
            <ButtonLink href={getAssistanceHref()} variant="primary">
              Request Assistance
            </ButtonLink>
            <ButtonLink href={getSupportHref()} variant="ghost-light">
              Support the Mission
            </ButtonLink>
          </div>
        </div>
      )}
    </>
  );
}
