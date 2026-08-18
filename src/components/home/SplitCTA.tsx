"use client";

import { useState } from "react";
import { getAssistanceHref } from "@/lib/utils";
import { organization } from "@/data/config";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function SplitCTA() {
  const [side, setSide] = useState<"left" | "right" | null>(null);
  const reduced = useReducedMotion();

  const coolProgress =
    reduced ? 0.5 : side === "right" ? 1 : side === "left" ? 0 : 0.45;

  return (
    <section
      aria-label="Choose how to take action"
      className="split-cta"
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        minHeight: "min(70vh, 520px)",
        position: "relative",
        overflow: "hidden",
        width: "100%",
        maxWidth: "100%",
      }}
      onMouseLeave={() => setSide(null)}
    >
      {/* Atmospheric blend layer */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(90deg,
            var(--terracotta) 0%,
            var(--burnt-orange) ${40 - coolProgress * 15}%,
            var(--relief-teal) ${55 + coolProgress * 20}%,
            var(--cool-pale) 100%)`,
          opacity: 0.9,
          transition: reduced ? undefined : "background 0.6s ease",
          zIndex: 0,
        }}
      />

      <div
        onMouseEnter={() => setSide("left")}
        onFocus={() => setSide("left")}
        style={{
          position: "relative",
          zIndex: 1,
          padding: "clamp(2rem, 6vw, 4rem) clamp(1rem, 4vw, 3rem)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          color: "#fff8f0",
          minWidth: 0,
          background:
            side === "left"
              ? "rgba(77,57,46,0.25)"
              : "rgba(37,34,31,0.15)",
          transition: "background 0.4s ease",
        }}
      >
        <h2 className="display display-md" style={{ marginTop: 0 }}>
          Need a working air conditioner?
        </h2>
        <p style={{ maxWidth: "28rem", marginBottom: "1.5rem" }}>
          Contact the ministry to ask about assistance for a qualifying senior
          household.
        </p>
        <div className="cta-row">
          <ButtonLink href={getAssistanceHref()} variant="on-dark">
            Request Assistance
          </ButtonLink>
        </div>
      </div>

      <div
        onMouseEnter={() => setSide("right")}
        onFocus={() => setSide("right")}
        style={{
          position: "relative",
          zIndex: 1,
          padding: "clamp(2rem, 6vw, 4rem) clamp(1rem, 4vw, 3rem)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          color: "var(--charcoal)",
          minWidth: 0,
          background:
            side === "right"
              ? "rgba(199,222,223,0.45)"
              : "rgba(245,235,221,0.2)",
          transition: "background 0.4s ease",
        }}
      >
        <h2 className="display display-md" style={{ marginTop: 0 }}>
          Want to help protect a senior?
        </h2>
        <p style={{ maxWidth: "28rem", marginBottom: "1.5rem" }}>
          Support the mission so volunteers can continue bringing cool air and
          safer homes to {organization.location}.
        </p>
        <div className="cta-row">
          <ButtonLink href="/donate" variant="cool">
            Donate
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
