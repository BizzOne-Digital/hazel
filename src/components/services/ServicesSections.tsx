"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  assistanceProvided,
  freeOfChargeNotice,
  requestTimeline,
} from "@/data/steps";
import {
  eligibilityFinalNote,
  eligibilitySummary,
} from "@/data/eligibility";
import { getAssistanceHref } from "@/lib/utils";
import { AtmosphericParticles } from "@/components/effects/AtmosphericParticles";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import {
  EditorialImage,
  HeroImage,
} from "@/components/ui/AtmosphericImage";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function ServicesHero() {
  return (
    <section
      className="hero-block"
      style={{
        minHeight: "80dvh",
        display: "flex",
        alignItems: "flex-end",
        padding:
          "calc(var(--header-h) + 1.5rem) clamp(1rem, 4vw, 3rem) clamp(2.5rem, 7vw, 5rem)",
        position: "relative",
        overflow: "hidden",
        width: "100%",
        maxWidth: "100%",
        color: "var(--warm-cream)",
        background:
          "linear-gradient(160deg, #2a221c 0%, #4d392e 40%, #6f9c98 85%, #c7dedf 110%)",
      }}
      aria-labelledby="services-hero"
    >
      <HeroImage image="coolRelief" priority overlay="cool" />
      <AtmosphericParticles mode="mixed" density={24} />
      <div className="section-narrow" style={{ position: "relative", zIndex: 2 }}>
        <p className="eyebrow" style={{ color: "var(--sand)" }}>
          How we help
        </p>
        <SplitHeading
          as="h1"
          text="From urgent need to cooler air."
          className="display display-xl"
        />
        <p id="services-hero" className="sr-only">
          From urgent need to cooler air.
        </p>
        <p className="lead" style={{ color: "var(--sand)", marginTop: "1.25rem" }}>
          Our assistance process is designed to help qualifying seniors without
          a working air conditioner. Assistance is provided free of charge.
        </p>
      </div>
    </section>
  );
}

export function AssistanceProvided() {
  return (
    <section className="section" aria-labelledby="assistance-heading">
      <div className="section-narrow">
        <div
          className="grid-safe grid-safe-2-lg"
          style={{
            gap: "2rem",
            alignItems: "end",
            marginBottom: "2.5rem",
          }}
        >
          <Reveal>
            <h2 id="assistance-heading" className="display display-md">
              Assistance provided
            </h2>
            <p className="lead" style={{ marginTop: "1rem" }}>
              Volunteers help with practical steps — not commercial services —
              so a qualifying senior can regain reliable cooling at home.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <EditorialImage image="airflowLight" />
          </Reveal>
        </div>

        <Reveal>
          <p className="cost-notice" style={{ marginBottom: "2rem" }}>
            <strong>Free of charge.</strong> {freeOfChargeNotice}
          </p>
        </Reveal>

        <ul
          className="grid-safe grid-safe-2"
          style={{
            listStyle: "none",
            padding: 0,
            margin: 0,
            gap: "1.5rem",
          }}
        >
          {assistanceProvided.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08} as="li">
              <div
                className="editorial-frame"
                style={{
                  height: "100%",
                  borderColor:
                    i < 2
                      ? "color-mix(in srgb, var(--terracotta) 40%, transparent)"
                      : "color-mix(in srgb, var(--relief-teal) 45%, transparent)",
                }}
              >
                <p
                  className="display"
                  style={{
                    fontSize: "1.5rem",
                    margin: "0 0 0.5rem",
                    color: i < 2 ? "var(--terracotta)" : "var(--relief-teal)",
                  }}
                >
                  {item.title}
                </p>
                <p style={{ margin: 0, color: "var(--warm-brown)" }}>
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function EligibilityBlock() {
  return (
    <section
      className="section"
      style={{ background: "var(--charcoal)", color: "var(--warm-cream)" }}
      aria-labelledby="elig-req"
    >
      <div className="section-narrow">
        <Reveal>
          <h2 id="elig-req" className="display display-md">
            Eligibility requirements
          </h2>
          <p className="lead" style={{ color: "var(--sand)", marginTop: "1.25rem" }}>
            {eligibilitySummary}
          </p>
          <p style={{ color: "var(--cool-pale)", marginTop: "1.25rem", maxWidth: "40rem" }}>
            {eligibilityFinalNote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function RequestTimeline() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 40%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0.05, 1]);

  return (
    <section
      ref={ref}
      className="section"
      aria-labelledby="timeline-heading"
    >
      <div className="section-narrow">
        <Reveal>
          <h2 id="timeline-heading" className="display display-md">
            Request process
          </h2>
        </Reveal>

        <div
          style={{
            position: "relative",
            marginTop: "3rem",
            paddingLeft: "clamp(1.25rem, 4vw, 2.5rem)",
            width: "100%",
            maxWidth: "100%",
            minWidth: 0,
            overflow: "hidden",
          }}
        >
          <div
            aria-hidden
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              bottom: 0,
              width: 3,
              background: "color-mix(in srgb, var(--sand) 50%, transparent)",
              borderRadius: 2,
            }}
          />
          {!reduced && (
            <motion.div
              aria-hidden
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                width: 3,
                height: "100%",
                background:
                  "linear-gradient(180deg, var(--burnt-orange), var(--relief-teal))",
                transformOrigin: "top",
                scaleY: lineScale,
                borderRadius: 2,
              }}
            />
          )}

          <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "2.25rem" }}>
            {requestTimeline.map((step, i) => (
              <Reveal key={step.id} delay={i * 0.06} as="li">
                <div style={{ position: "relative" }}>
                  <span
                    aria-hidden
                    style={{
                      position: "absolute",
                      left: "calc(-1 * clamp(1.5rem, 4vw, 2.5rem) - 5px)",
                      top: "0.45rem",
                      width: 13,
                      height: 13,
                      borderRadius: "50%",
                      background: i < 2 ? "var(--terracotta)" : "var(--relief-teal)",
                      border: "2px solid var(--warm-cream)",
                    }}
                  />
                  <p
                    className="display"
                    style={{ fontSize: "clamp(1.35rem, 2.5vw, 1.85rem)", margin: "0 0 0.4rem" }}
                  >
                    {step.title}
                  </p>
                  <p style={{ margin: 0, color: "var(--warm-brown)", maxWidth: "36rem" }}>
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function NonprofitNote() {
  return (
    <section
      className="section"
      style={{
        background:
          "linear-gradient(180deg, color-mix(in srgb, var(--cool-pale) 40%, transparent), var(--warm-cream))",
      }}
      aria-labelledby="nonprofit-note"
    >
      <div className="section-narrow" style={{ textAlign: "center" }}>
        <Reveal>
          <h2 id="nonprofit-note" className="display display-md text-balance">
            A ministry, not a commercial service
          </h2>
          <p className="lead" style={{ margin: "1.25rem auto 1rem" }}>
            This is a nonprofit ministry. Air-conditioning assistance is not
            presented as a commercial service or pricing package.
          </p>
          <p
            className="lead"
            style={{ margin: "0 auto 2rem", fontWeight: 600 }}
          >
            There is no price and no fee. Qualifying seniors receive the unit
            free of charge.
          </p>
          <ButtonLink href={getAssistanceHref()} variant="primary">
            Contact Us About Assistance
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
