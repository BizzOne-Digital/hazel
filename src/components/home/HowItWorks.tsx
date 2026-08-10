"use client";

import { howItWorksSteps } from "@/data/steps";
import { Reveal } from "@/components/ui/Reveal";

export function HowItWorks() {
  return (
    <section
      className="section"
      style={{
        background:
          "linear-gradient(180deg, transparent, color-mix(in srgb, var(--cool-pale) 35%, transparent) 40%, transparent)",
      }}
      aria-labelledby="how-heading"
    >
      <div className="section-narrow">
        <Reveal>
          <p className="eyebrow">The process</p>
          <h2 id="how-heading" className="display display-md">
            How it works
          </h2>
        </Reveal>

        <ol
          style={{
            listStyle: "none",
            padding: 0,
            margin: "3rem 0 0",
            display: "grid",
            gap: "2rem",
            position: "relative",
          }}
        >
          {/* Flowing cool-air connector line */}
          <div
            aria-hidden
            className="how-flow-line"
            style={{
              position: "absolute",
              left: "1.35rem",
              top: "1rem",
              bottom: "1rem",
              width: 2,
              background:
                "linear-gradient(180deg, var(--burnt-orange), var(--relief-teal), var(--cool-pale))",
              opacity: 0.45,
            }}
          />

          {howItWorksSteps.map((step, i) => (
            <Reveal key={step.number} delay={i * 0.08} as="li">
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "auto minmax(0, 1fr)",
                  gap: "1rem",
                  alignItems: "start",
                  minWidth: 0,
                }}
              >
                <span
                  className="display"
                  style={{
                    fontSize: "1.5rem",
                    color: i < 2 ? "var(--terracotta)" : "var(--relief-teal)",
                    fontWeight: 600,
                    minWidth: "3rem",
                  }}
                  aria-hidden
                >
                  {step.number}
                </span>
                <div>
                  <h3
                    className="display"
                    style={{ fontSize: "1.5rem", margin: "0 0 0.4rem" }}
                  >
                    {step.title}
                  </h3>
                  <p style={{ margin: 0, color: "var(--warm-brown)", maxWidth: "36rem" }}>
                    {step.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
