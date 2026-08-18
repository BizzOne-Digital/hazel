"use client";

import { fallbackRoutes, organization, paypal } from "@/data/config";
import { AtmosphericParticles } from "@/components/effects/AtmosphericParticles";
import { EditorialImage, HeroImage } from "@/components/ui/AtmosphericImage";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { DonationTaxNotice } from "@/components/donate/DonationTaxNotice";
import { PayPalDonatePanel } from "@/components/donate/PayPalDonatePanel";
import { isPayPalConfigured } from "@/lib/paypal";

export function DonateHero() {
  return (
    <section
      className="hero-block"
      style={{
        minHeight: "72dvh",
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
          "radial-gradient(ellipse at 65% 25%, rgba(111,156,152,0.4), transparent 55%), linear-gradient(165deg, #25221f 0%, #3f342b 50%, #556966 100%)",
      }}
      aria-labelledby="donate-hero"
    >
      <HeroImage image="airflowLight" priority overlay="cool" />
      <AtmosphericParticles mode="cool" density={18} />
      <div className="section-narrow" style={{ position: "relative", zIndex: 2 }}>
        <p className="eyebrow" style={{ color: "var(--sand)" }}>
          Support the mission
        </p>
        <SplitHeading
          as="h1"
          text="Your gift becomes cool air in a senior’s home."
          className="display display-xl"
        />
        <p id="donate-hero" className="sr-only">
          Your gift becomes cool air in a senior’s home.
        </p>
        <p className="lead" style={{ color: "var(--sand)", marginTop: "1.25rem" }}>
          Donations help Operation Air Ministry source, provide, deliver and
          install air-conditioning units for qualifying seniors in{" "}
          {organization.location}. Assistance is free to the senior — gifts keep
          that work going.
        </p>
        {isPayPalConfigured() && (
          <div className="cta-row" style={{ marginTop: "1.75rem" }}>
            <a
              href={
                paypal.donateUrl ??
                "https://www.paypal.com/donate/?business=XBDKEYTSFAKEG&no_recurring=0&item_name=I+provide+air+conditioners+to+senior+citizens+who+can%E2%80%99t+afford+one+on+a+fixed+income&currency_code=USD"
              }
              className="btn btn-primary"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Donate with PayPal — opens in a new tab"
            >
              Donate
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

export function DonateGiving() {
  return (
    <section className="section" aria-labelledby="give-heading">
      <div
        className="section-narrow grid-safe grid-safe-2-lg"
        style={{ gap: "2.5rem", alignItems: "start" }}
      >
        <div>
          <Reveal>
            <h2 id="give-heading" className="display display-md">
              Give with PayPal
            </h2>
            <p className="lead" style={{ marginTop: "1rem" }}>
              Use the Donate button below to give securely through PayPal.
              Every gift goes toward getting a working unit into a senior’s home.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div style={{ marginTop: "2rem" }}>
              <PayPalDonatePanel />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <EditorialImage
            image="coolRelief"
            caption="Relief inside the home is the goal of every gift."
          />
        </Reveal>
      </div>
    </section>
  );
}

export function DonateImpact() {
  const items = [
    {
      title: "Sourcing the unit",
      description:
        "Volunteers find an air-conditioning unit suited to the senior’s home.",
    },
    {
      title: "Covering the cost",
      description:
        "Gifts pay for the unit so the senior is never asked to buy one.",
    },
    {
      title: "Delivery and installation",
      description:
        "Volunteers personally deliver and help install the unit with care.",
    },
  ];

  return (
    <section
      className="section"
      style={{ background: "var(--charcoal)", color: "var(--warm-cream)" }}
      aria-labelledby="impact-heading"
    >
      <div className="section-narrow">
        <Reveal>
          <h2 id="impact-heading" className="display display-md">
            Where your donation goes
          </h2>
          <p style={{ color: "var(--sand)", maxWidth: "38rem", marginTop: "1rem" }}>
            Support for this ministry funds the practical work of bringing
            cooling into a home.
          </p>
        </Reveal>

        <ul
          className="grid-safe grid-safe-3"
          style={{ listStyle: "none", padding: 0, margin: "2.5rem 0 0", gap: "1.5rem" }}
        >
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08} as="li">
              <p
                className="display"
                style={{
                  fontSize: "clamp(1.3rem, 2.4vw, 1.7rem)",
                  margin: "0 0 0.5rem",
                  color: i === 0 ? "var(--sand)" : "var(--cool-pale)",
                }}
              >
                {item.title}
              </p>
              <p style={{ margin: 0, color: "rgba(245,235,221,0.78)" }}>
                {item.description}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function DonateOtherWays() {
  const configured = isPayPalConfigured();

  return (
    <section className="section" aria-labelledby="other-ways">
      <div className="section-narrow">
        <Reveal>
          <h2 id="other-ways" className="display display-md">
            Other ways to help
          </h2>
        </Reveal>

        <div
          className="grid-safe grid-safe-3"
          style={{ gap: "1.5rem", marginTop: "2.5rem" }}
        >
          <Reveal>
            <div className="editorial-frame" style={{ height: "100%" }}>
              <h3 className="display" style={{ fontSize: "1.35rem", margin: "0 0 0.5rem" }}>
                Give by phone
              </h3>
              <p style={{ color: "var(--warm-brown)" }}>
                Speak with the ministry directly about making a donation.
              </p>
              <a
                href={organization.phoneUrl}
                style={{
                  display: "inline-block",
                  fontWeight: 700,
                  fontSize: "1.2rem",
                  color: "var(--terracotta)",
                  textDecoration: "underline",
                  textUnderlineOffset: 4,
                  minHeight: 48,
                }}
              >
                {organization.phone}
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="editorial-frame" style={{ height: "100%" }}>
              <h3 className="display" style={{ fontSize: "1.35rem", margin: "0 0 0.5rem" }}>
                Give by email
              </h3>
              <p style={{ color: "var(--warm-brown)" }}>
                Email the ministry to ask how you can support the next delivery.
              </p>
              <a
                href={organization.emailUrl}
                style={{
                  textDecoration: "underline",
                  textUnderlineOffset: 3,
                  display: "inline-block",
                  minHeight: 48,
                }}
              >
                {organization.email}
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="editorial-frame" style={{ height: "100%" }}>
              <h3 className="display" style={{ fontSize: "1.35rem", margin: "0 0 0.5rem" }}>
                Volunteer
              </h3>
              <p style={{ color: "var(--warm-brown)" }}>
                Help source, deliver or install units for qualifying seniors.
              </p>
              <ButtonLink href={fallbackRoutes.volunteer} variant="secondary">
                Ask About Volunteering
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <DonationTaxNotice style={{ marginTop: "2.5rem" }} />
          <p
            style={{
              marginTop: "1.25rem",
              color: "var(--warm-brown)",
              maxWidth: "44rem",
              borderLeft: "3px solid var(--sand)",
              paddingLeft: "1rem",
            }}
          >
            {configured
              ? "Donations are processed by PayPal. Operation Air Ministry does not collect or store your payment details on this website."
              : "Online giving through PayPal is being connected. Please use the phone or email options above in the meantime."}
            {" "}
            For questions about receipts or how your gift is used, please contact
            the ministry directly.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
