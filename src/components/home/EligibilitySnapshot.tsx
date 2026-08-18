"use client";

import { eligibilityCriteria, eligibilityNotice } from "@/data/eligibility";
import { getAssistanceHref } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";

export function EligibilitySnapshot() {
  return (
    <section
      className="section"
      style={{ background: "var(--charcoal)", color: "var(--warm-cream)" }}
      aria-labelledby="eligibility-heading"
    >
      <div className="section-narrow">
        <Reveal>
          <h2 id="eligibility-heading" className="display display-md">
            Who may qualify?
          </h2>
        </Reveal>

        <ul
          className="grid-safe grid-safe-3"
          style={{
            listStyle: "none",
            padding: 0,
            margin: "2.5rem 0",
            gap: "1.5rem",
          }}
        >
          {eligibilityCriteria.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.1} as="li">
              <p
                className="display"
                style={{
                  fontSize: "clamp(1.4rem, 2.5vw, 1.85rem)",
                  margin: "0 0 0.5rem",
                  color: i === 2 ? "var(--cool-pale)" : "var(--sand)",
                }}
              >
                {item.title}
              </p>
              <p style={{ margin: 0, color: "rgba(245,235,221,0.75)" }}>
                {item.description}
              </p>
            </Reveal>
          ))}
        </ul>

        <Reveal>
          <p
            style={{
              borderLeft: "3px solid var(--relief-teal)",
              paddingLeft: "1rem",
              color: "var(--sand)",
              maxWidth: "40rem",
            }}
          >
            {eligibilityNotice}
          </p>
          <div style={{ marginTop: "2rem" }}>
            <ButtonLink href={getAssistanceHref()} variant="cool">
              Ask About Eligibility
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
