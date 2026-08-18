"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { missionActions } from "@/data/steps";
import { Reveal } from "@/components/ui/Reveal";
import { EditorialImage } from "@/components/ui/AtmosphericImage";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function MissionStatement() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const reduced = useReducedMotion();

  return (
    <section className="section" aria-labelledby="mission-heading">
      <div className="section-narrow">
        <div
          className="grid-safe grid-safe-2-lg"
          style={{
            gap: "2rem",
            alignItems: "center",
            marginBottom: "2rem",
          }}
        >
          <div>
            <Reveal>
              <h2 id="mission-heading" className="display display-md text-balance">
                A simple act of relief can protect a life.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="lead" style={{ marginTop: "1.25rem" }}>
                Operation Air Ministry sources, provides, delivers and installs
                air-conditioning units for qualifying seniors who have no working
                cooling system at home — free of charge to those who qualify.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.12}>
            <EditorialImage image="coolRelief" />
          </Reveal>
        </div>

        <div
          ref={ref}
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.75rem 1.5rem",
            marginTop: "1rem",
            alignItems: "center",
          }}
          aria-label="How volunteers help: source, provide, deliver, install"
        >
          {missionActions.map((action, i) => (
            <div key={action} style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
              <motion.span
                className="display"
                style={{
                  fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
                  color: i % 2 === 0 ? "var(--terracotta)" : "var(--relief-teal)",
                  fontWeight: 500,
                }}
                initial={reduced ? false : { opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : undefined}
                transition={{ delay: i * 0.18, duration: 0.6 }}
              >
                {action}
              </motion.span>
              {i < missionActions.length - 1 && (
                <span
                  aria-hidden
                  style={{
                    width: "clamp(1.5rem, 4vw, 3rem)",
                    height: 2,
                    background:
                      "linear-gradient(90deg, var(--burnt-orange), var(--relief-teal))",
                    opacity: 0.5,
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
