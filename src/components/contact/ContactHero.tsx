"use client";

import { AtmosphericParticles } from "@/components/effects/AtmosphericParticles";
import { HeroImage } from "@/components/ui/AtmosphericImage";
import { SplitHeading } from "@/components/ui/SplitHeading";

export function ContactHero() {
  return (
    <section
      className="hero-block"
      style={{
        minHeight: "70dvh",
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
          "radial-gradient(ellipse at 70% 20%, rgba(111,156,152,0.4), transparent 50%), linear-gradient(165deg, #25221f 0%, #3d342c 55%, #5a6e6b)",
      }}
      aria-labelledby="contact-hero"
    >
      <HeroImage image="sunriseShade" priority overlay="cool" />
      <AtmosphericParticles mode="cool" density={16} />
      <div className="section-narrow" style={{ position: "relative", zIndex: 2 }}>
        <p className="eyebrow" style={{ color: "var(--sand)" }}>
          Contact
        </p>
        <SplitHeading
          as="h1"
          text="Let’s bring relief where it is needed."
          className="display display-xl"
        />
        <p id="contact-hero" className="sr-only">
          Let’s bring relief where it is needed.
        </p>
        <p className="lead" style={{ color: "var(--sand)", marginTop: "1.25rem" }}>
          Contact Operation Air Ministry to request assistance, support the
          mission, volunteer or share a community story.
        </p>
      </div>
    </section>
  );
}
