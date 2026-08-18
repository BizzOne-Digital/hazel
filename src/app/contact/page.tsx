import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm, DirectContact } from "@/components/contact/ContactForm";
import { ContactHero } from "@/components/contact/ContactHero";
import { Reveal } from "@/components/ui/Reveal";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Contact Operation Air Ministry to request assistance, support the mission, volunteer or share a community story. Call 936-641-3428.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main id="main-content">
      <ContactHero />

      <section className="section" aria-labelledby="direct-contact">
        <div
          className="section-narrow grid-safe grid-safe-2-lg"
          style={{
            gap: "2.5rem",
          }}
        >
          <div>
            <Reveal>
              <h2 id="direct-contact" className="display display-md">
                Direct contact
              </h2>
              <p style={{ color: "var(--warm-brown)", marginBottom: "1.75rem" }}>
                Phone is often the fastest way to reach the ministry.
              </p>
            </Reveal>
            <DirectContact />
          </div>

          <div>
            <Reveal>
              <h2 className="display display-md" style={{ marginBottom: "1.25rem" }}>
                Send a message
              </h2>
            </Reveal>
            <Suspense
              fallback={
                <p style={{ color: "var(--warm-brown)" }}>Loading contact form…</p>
              }
            >
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-narrow">
          <p
            role="note"
            style={{
              borderLeft: "3px solid var(--terracotta)",
              paddingLeft: "1rem",
              color: "var(--warm-brown)",
              maxWidth: "40rem",
            }}
          >
            If you are experiencing a medical emergency, call 911.
          </p>
        </div>
      </section>
    </main>
  );
}
