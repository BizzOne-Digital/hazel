"use client";

import { useScroll, useTransform, motion } from "framer-motion";
import { useRef } from "react";
import { organization } from "@/data/config";
import { getAssistanceHref, getSupportHref } from "@/lib/utils";
import { AtmosphericParticles } from "@/components/effects/AtmosphericParticles";
import { CoolAirWave } from "@/components/effects/CoolAirWave";
import { HeatHaze } from "@/components/effects/HeatHaze";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { MagneticCTA } from "@/components/ui/MagneticCTA";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { HeroImage } from "@/components/ui/AtmosphericImage";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const coolOpacity = useTransform(scrollYProgress, [0, 0.55], [0, 1]);
  const heatOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0.15]);

  return (
    <section
      ref={ref}
      className="bg-heat hero-block"
      style={{
        position: "relative",
        minHeight: "100dvh",
        display: "flex",
        alignItems: "flex-end",
        padding:
          "calc(var(--header-h) + 1.5rem) clamp(1rem, 4vw, 3rem) clamp(2.5rem, 8vw, 5rem)",
        color: "var(--warm-cream)",
        overflow: "hidden",
        width: "100%",
        maxWidth: "100%",
      }}
      aria-labelledby="home-hero-heading"
    >
      <motion.div
        style={{ opacity: reduced ? 1 : heatOpacity, position: "absolute", inset: 0 }}
        aria-hidden
      >
        <HeroImage image="heatAtmosphere" priority overlay="heat" />
      </motion.div>

      {!reduced && (
        <motion.div style={{ opacity: heatOpacity, position: "absolute", inset: 0, zIndex: 1 }} aria-hidden>
          <HeatHaze />
          <AtmosphericParticles mode="heat" density={26} />
        </motion.div>
      )}
      {!reduced ? (
        <motion.div style={{ opacity: coolOpacity, position: "absolute", inset: 0, zIndex: 1 }} aria-hidden>
          <HeroImage image="coolRelief" overlay="cool" />
          <CoolAirWave />
          <AtmosphericParticles mode="cool" density={20} />
        </motion.div>
      ) : (
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 1,
            background:
              "linear-gradient(120deg, transparent 30%, rgba(111,156,152,0.25) 100%)",
          }}
        />
      )}

      {/* Organic visual plane with framed imagery (desktop) */}
      <div
        className="organic-mask hero-side-frame"
        style={{
          position: "absolute",
          right: "-5%",
          top: "10%",
          width: "min(48vw, 520px)",
          height: "min(70vh, 640px)",
          border: "1px solid rgba(245,235,221,0.2)",
          overflow: "hidden",
          zIndex: 1,
        }}
      >
        <HeroImage image="shadedHome" overlay="none" sizes="50vw" />
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(160deg, rgba(217,120,61,0.25), rgba(111,156,152,0.35))",
          }}
        />
      </div>

      <div className="section-narrow" style={{ position: "relative", zIndex: 2, width: "100%" }}>
        <p className="eyebrow" style={{ color: "var(--sand)" }}>
          Liberty County ministry
        </p>
        <SplitHeading
          as="h1"
          text={"COOL AIR IS NOT A LUXURY.\nIT IS A LIFELINE."}
          className="display display-xl"
        />
        <p
          id="home-hero-heading"
          className="sr-only"
        >
          Cool air is not a luxury. It is a lifeline.
        </p>
        <p
          className="lead"
          style={{ color: "var(--sand)", marginTop: "1.5rem", marginBottom: "2rem" }}
        >
          Dangerous summer heat can place seniors at serious risk. Operation Air
          Ministry helps qualifying seniors on fixed incomes in Liberty County
          receive a working air-conditioning unit for a safer, more comfortable
          home.
        </p>
        <div className="cta-row">
          <MagneticCTA>
            <ButtonLink href={getAssistanceHref()} variant="primary">
              Request Assistance
            </ButtonLink>
          </MagneticCTA>
          <ButtonLink href={getSupportHref()} variant="ghost-light">
            Support the Mission
          </ButtonLink>
        </div>
        <p style={{ marginTop: "1.75rem" }}>
          <a
            href={organization.phoneUrl}
            style={{
              fontSize: "1.25rem",
              fontWeight: 700,
              color: "var(--cool-pale)",
              textDecoration: "underline",
              textUnderlineOffset: 4,
            }}
          >
            Call {organization.phone}
          </a>
        </p>
      </div>
    </section>
  );
}
