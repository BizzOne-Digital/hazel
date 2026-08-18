"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { footerNav } from "@/data/navigation";
import { organization, introSessionKey } from "@/data/config";
import { getAssistanceHref, getSupportHref } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  const router = useRouter();

  const replayIntro = () => {
    try {
      sessionStorage.removeItem(introSessionKey);
    } catch {
      /* ignore */
    }
    router.push("/");
  };

  return (
    <footer className="site-footer">
      <div className="section-narrow">
        <div
          className="grid-safe grid-safe-3-lg"
          style={{
            gap: "2rem",
            marginBottom: "3rem",
          }}
        >
          <div>
            <Link
              href="/home"
              aria-label={`${organization.name} home`}
              style={{
                display: "inline-block",
                textDecoration: "none",
                color: "inherit",
                marginBottom: "1rem",
              }}
            >
              <Logo className="logo--footer" decorative />
            </Link>
            <p style={{ color: "var(--sand)", maxWidth: "28rem", margin: 0 }}>
              {organization.footerStatement}
            </p>
          </div>

          <div>
            <p style={{ fontWeight: 700, marginBottom: "0.75rem" }}>Explore</p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.5rem" }}>
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={replayIntro}
                  style={{
                    background: "none",
                    border: "none",
                    color: "inherit",
                    font: "inherit",
                    textDecoration: "underline",
                    textUnderlineOffset: 3,
                    cursor: "pointer",
                    padding: 0,
                    minHeight: 48,
                  }}
                >
                  Replay Intro
                </button>
              </li>
            </ul>
          </div>

          <div>
            <p style={{ fontWeight: 700, marginBottom: "0.75rem" }}>Connect</p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.65rem" }}>
              <li>
                <a href={organization.phoneUrl} style={{ fontSize: "1.2rem", fontWeight: 700 }}>
                  Call {organization.phone}
                </a>
              </li>
              <li>
                <a href={organization.emailUrl}>{organization.email}</a>
              </li>
              <li>
                <Link href={getAssistanceHref()}>Request Assistance</Link>
              </li>
              <li>
                <Link href={getSupportHref()}>Donate with PayPal</Link>
              </li>
              <li>
                <Link href="/donate#other-ways">Support the Mission</Link>
              </li>
            </ul>
          </div>
        </div>

        <hr
          style={{
            border: 0,
            borderTop: "1px solid rgba(245,235,221,0.15)",
            margin: "0 0 1.5rem",
          }}
        />
        <p style={{ margin: 0, color: "var(--sand)", fontSize: "0.95rem" }}>
          © {new Date().getFullYear()} {organization.name}. Serving qualifying seniors in{" "}
          {organization.location}.
        </p>
      </div>
    </footer>
  );
}
