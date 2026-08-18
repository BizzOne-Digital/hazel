"use client";

import { testimonials, testimonialsEmptyState } from "@/data/testimonials";
import { AtmosphericParticles } from "@/components/effects/AtmosphericParticles";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { HeroImage } from "@/components/ui/AtmosphericImage";

export function TestimonialsHero() {
  return (
    <section
      className="hero-block"
      style={{
        minHeight: "75dvh",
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
          "radial-gradient(ellipse at 30% 20%, rgba(217,120,61,0.35), transparent 50%), linear-gradient(165deg, #25221f, #3a2f28 50%, #4a5e5c)",
      }}
      aria-labelledby="stories-hero"
    >
      <HeroImage image="airflowLight" priority overlay="dark" />
      <AtmosphericParticles mode="cool" density={18} />
      <div className="section-narrow" style={{ position: "relative", zIndex: 2 }}>
        <p className="eyebrow" style={{ color: "var(--sand)" }}>
          Stories of relief
        </p>
        <SplitHeading
          as="h1"
          text="Stories of Relief"
          className="display display-xl"
        />
        <p id="stories-hero" className="sr-only">
          Stories of Relief
        </p>
        <p className="lead" style={{ color: "var(--sand)", marginTop: "1.25rem" }}>
          The most meaningful part of the mission is the comfort, dignity and
          peace of mind restored inside each home.
        </p>
      </div>
    </section>
  );
}

export function TestimonialsList() {
  if (testimonials.length === 0) {
    return (
      <section className="section" aria-labelledby="empty-stories">
        <div className="section-narrow" style={{ textAlign: "center" }}>
          <Reveal>
            <div
              className="editorial-frame"
              style={{
                maxWidth: "40rem",
                margin: "0 auto",
                padding: "clamp(2rem, 5vw, 3rem)",
              }}
            >
              <h2 id="empty-stories" className="display display-md text-balance">
                {testimonialsEmptyState.heading}
              </h2>
              <p className="lead" style={{ margin: "1.25rem auto 2rem" }}>
                {testimonialsEmptyState.supporting}
              </p>
              <ButtonLink href={testimonialsEmptyState.ctaHref} variant="primary">
                {testimonialsEmptyState.ctaLabel}
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    );
  }

  return (
    <section className="section" aria-labelledby="stories-list">
      <div className="section-narrow">
        <h2 id="stories-list" className="sr-only">
          Community testimonials
        </h2>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "2rem" }}>
          {testimonials
            .filter((t) => t.permissionConfirmed)
            .map((t) => (
              <li key={t.id} className="editorial-frame">
                <blockquote style={{ margin: 0 }}>
                  <p className="display" style={{ fontSize: "1.5rem", margin: "0 0 1rem" }}>
                    “{t.quote}”
                  </p>
                  <footer style={{ color: "var(--warm-brown)", fontWeight: 600 }}>
                    — {t.attribution}
                    {t.role ? `, ${t.role}` : ""}
                  </footer>
                </blockquote>
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}

/** Abstract visual sequence — not a real recipient story */
export function AbstractReliefSequence() {
  const beats = [
    {
      label: "Heat",
      image: "heatAtmosphere" as const,
      note: "Summer heat",
    },
    {
      label: "Home",
      image: "shadedHome" as const,
      note: "A place of shelter",
    },
    {
      label: "Airflow",
      image: "airflowLight" as const,
      note: "Cooling air",
    },
    {
      label: "Relief",
      image: "coolRelief" as const,
      note: "Safer comfort",
    },
  ];

  return (
    <section
      className="section"
      style={{ background: "var(--charcoal)", color: "var(--warm-cream)" }}
      aria-labelledby="abstract-story"
    >
      <div className="section-narrow">
        <Reveal>
          <h2 id="abstract-story" className="display display-md">
            Every act of support has a story.
          </h2>
          <p style={{ color: "var(--sand)", maxWidth: "36rem", marginTop: "1rem" }}>
            An abstract look at the journey from summer heat to cooler air —
            representing the mission, not a specific household.
          </p>
        </Reveal>

        <div
          className="grid-safe grid-safe-2"
          style={{
            gap: "1rem",
            marginTop: "2.5rem",
          }}
          role="list"
        >
          {beats.map((beat, i) => (
            <Reveal key={beat.label} delay={i * 0.1}>
              <div role="listitem">
                <div
                  style={{
                    position: "relative",
                    aspectRatio: "1",
                    borderRadius: "40% 60% 55% 45% / 45% 40% 60% 55%",
                    overflow: "hidden",
                    border: "1px solid rgba(245,235,221,0.2)",
                  }}
                >
                  <HeroImage
                    image={beat.image}
                    overlay="dark"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      display: "grid",
                      placeItems: "center",
                      zIndex: 2,
                      background: "rgba(37,34,31,0.25)",
                    }}
                  >
                    <span className="display" style={{ fontSize: "1.35rem" }}>
                      {beat.label}
                    </span>
                  </div>
                </div>
                <p
                  style={{
                    margin: "0.75rem 0 0",
                    color: "var(--sand)",
                    fontSize: "0.95rem",
                    textAlign: "center",
                  }}
                >
                  {beat.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
