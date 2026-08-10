"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Props = {
  active?: boolean;
  className?: string;
};

/** Soft cool-air wave sweeping across a section — clipped so it never widens the page */
export function CoolAirWave({ active = true, className }: Props) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <div
        className={className}
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg, transparent 20%, rgba(199,222,223,0.35) 50%, rgba(111,156,152,0.2) 100%)",
          }}
        />
      </div>
    );
  }

  return (
    <div
      className={className}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(100deg, transparent 0%, rgba(199,222,223,0.45) 45%, rgba(111,156,152,0.35) 70%, transparent 100%)",
          mixBlendMode: "soft-light",
          willChange: "transform",
        }}
        initial={{ x: "-60%", opacity: 0 }}
        animate={
          active
            ? { x: ["-60%", "40%"], opacity: [0, 0.85, 0.4] }
            : { x: "-60%", opacity: 0 }
        }
        transition={{
          duration: 4.5,
          ease: [0.22, 1, 0.36, 1],
          repeat: Infinity,
          repeatDelay: 2,
        }}
      />
    </div>
  );
}
