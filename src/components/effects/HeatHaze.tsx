"use client";

import { useId } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Props = {
  className?: string;
  intensity?: number;
};

/** CSS/SVG heat haze fallback — no WebGL required */
export function HeatHaze({ className, intensity = 1 }: Props) {
  const reduced = useReducedMotion();
  const rawId = useId();
  const filterId = `heat-turbulence-${rawId.replace(/:/g, "")}`;

  if (reduced) return null;

  return (
    <div
      className={className}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
        maxWidth: "100%",
      }}
    >
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
        <defs>
          <filter id={filterId}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012"
              numOctaves="2"
              seed="2"
            >
              <animate
                attributeName="baseFrequency"
                values="0.01;0.018;0.01"
                dur="10s"
                repeatCount="indefinite"
              />
            </feTurbulence>
            <feDisplacementMap in="SourceGraphic" scale={12 * intensity} />
          </filter>
        </defs>
      </svg>
      <div
        style={{
          position: "absolute",
          inset: "-5%",
          opacity: 0.35 * intensity,
          mixBlendMode: "soft-light",
          background:
            "radial-gradient(ellipse at 60% 30%, rgba(217,120,61,0.55), transparent 55%)",
          filter: `url(#${filterId})`,
          animation: "heatPulse 8s ease-in-out infinite alternate",
        }}
      />
      <style>{`
        @keyframes heatPulse {
          from { transform: scale(1) translateY(0); }
          to { transform: scale(1.04) translateY(-1%); }
        }
      `}</style>
    </div>
  );
}
