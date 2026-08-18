import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="section"
      style={{
        minHeight: "70dvh",
        display: "flex",
        alignItems: "center",
        paddingTop: "calc(var(--header-h) + 3rem)",
      }}
    >
      <div className="section-narrow">
        <h1 className="display display-lg">Page not found</h1>
        <p className="lead" style={{ margin: "1rem 0 2rem" }}>
          The page you requested is not available. Return home or contact the
          ministry for help.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
          <ButtonLink href="/home" variant="primary">
            Go to Home
          </ButtonLink>
          <Link
            href="/contact"
            style={{
              minHeight: 48,
              display: "inline-flex",
              alignItems: "center",
              textDecoration: "underline",
            }}
          >
            Contact
          </Link>
        </div>
      </div>
    </main>
  );
}
