"use client";

import { values } from "@/data/steps";
import { AtmosphericParticles } from "@/components/effects/AtmosphericParticles";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import {
  EditorialImage,
  HeroImage,
} from "@/components/ui/AtmosphericImage";
import { getAssistanceHref } from "@/lib/utils";

export function AboutHero() {
  return (
    <section
      className="bg-sunrise hero-block"
      style={{
        minHeight: "85dvh",
        display: "flex",
        alignItems: "flex-end",
        padding:
          "calc(var(--header-h) + 1.5rem) clamp(1rem, 4vw, 3rem) clamp(2.5rem, 7vw, 5rem)",
        color: "var(--warm-cream)",
        position: "relative",
        overflow: "hidden",
        width: "100%",
        maxWidth: "100%",
      }}
      aria-labelledby="about-hero"
    >
      <HeroImage image="sunriseShade" priority overlay="sunrise" />
      <AtmosphericParticles mode="mixed" density={22} />
      <div className="section-narrow" style={{ position: "relative", zIndex: 2 }}>
        <p className="eyebrow" style={{ color: "var(--sand)" }}>
          About us
        </p>
        <SplitHeading
          as="h1"
          text="Relief delivered with dignity."
          className="display display-xl"
        />
        <p id="about-hero" className="sr-only">
          Relief delivered with dignity.
        </p>
        <p className="lead" style={{ color: "var(--sand)", marginTop: "1.25rem" }}>
          Operation Air Ministry exists to help vulnerable seniors face
          dangerous summer temperatures with greater safety and comfort.
        </p>
      </div>
    </section>
  );
}

export function AboutMission() {
  return (
    <section className="section" aria-labelledby="about-mission">
      <div
        className="section-narrow grid-safe grid-safe-2-lg"
        style={{
          gap: "2rem",
          alignItems: "center",
        }}
      >
        <div>
          <Reveal>
            <h2 id="about-mission" className="display display-md">
              We provide. We deliver. We install.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lead" style={{ marginTop: "1.25rem" }}>
              Our volunteers source air-conditioning units, cover the cost,
              personally deliver them and assist with installation at seniors’
              homes — free of charge to qualifying seniors. The mission is
              direct: respond to a serious need with practical, compassionate
              action.
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <EditorialImage
            image="shadedHome"
            caption="Abstract environmental visual — approved photography can replace this when available."
          />
        </Reveal>
      </div>
    </section>
  );
}

export function WhyItMatters() {
  return (
    <section
      className="section"
      style={{
        background:
          "linear-gradient(135deg, color-mix(in srgb, var(--sand) 40%, transparent), color-mix(in srgb, var(--cool-pale) 45%, transparent))",
      }}
      aria-labelledby="why-matters"
    >
      <div className="section-narrow">
        <Reveal>
          <h2 id="why-matters" className="display display-md text-balance">
            For a senior on a fixed income, a working air conditioner can be
            essential.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="lead" style={{ marginTop: "1.25rem" }}>
            Extreme summer temperatures can be especially dangerous for older
            adults. When repair or replacement costs are out of reach, access to
            reliable cooling can make a meaningful difference.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function ValuesSection() {
  return (
    <section className="section" aria-labelledby="values-heading">
      <div className="section-narrow">
        <Reveal>
          <h2 id="values-heading" className="display display-md">
            What guides the work
          </h2>
        </Reveal>
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            margin: "3rem 0 0",
            display: "grid",
            gap: "2.5rem",
          }}
        >
          {values.map((value, i) => (
            <Reveal key={value.title} delay={i * 0.08} as="li">
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "minmax(0, 1fr)",
                  gap: "0.5rem",
                  borderTop: "1px solid var(--border-subtle)",
                  paddingTop: "1.5rem",
                }}
              >
                <p
                  className="display"
                  style={{
                    fontSize: "clamp(2rem, 5vw, 3.5rem)",
                    margin: 0,
                    color: i % 2 === 0 ? "var(--terracotta)" : "var(--relief-teal)",
                  }}
                >
                  {value.title}
                </p>
                <p style={{ margin: 0, maxWidth: "36rem", color: "var(--warm-brown)" }}>
                  {value.description}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function VolunteerStory() {
  return (
    <section
      className="section"
      style={{
        background: "var(--charcoal)",
        color: "var(--warm-cream)",
        position: "relative",
        overflow: "hidden",
      }}
      aria-labelledby="volunteer-heading"
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.35,
        }}
      >
        <HeroImage image="coolRelief" overlay="dark" />
      </div>
      <div className="section-narrow" style={{ position: "relative", zIndex: 2 }}>
        <Reveal>
          <p className="eyebrow" style={{ color: "var(--sand)" }}>
            Volunteer process
          </p>
          <h2 id="volunteer-heading" className="display display-md">
            From source to home
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="lead" style={{ color: "var(--sand)", marginTop: "1.25rem" }}>
            From sourcing a unit to placing it in the home, volunteers remain
            involved throughout the process. Every delivery is handled with care,
            respect and attention to the senior’s circumstances.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <div style={{ marginTop: "2rem" }}>
            <ButtonLink href={getAssistanceHref()} variant="cool">
              Request Assistance
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
