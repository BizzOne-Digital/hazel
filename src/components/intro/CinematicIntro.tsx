"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { organization } from "@/data/config";
import { getAssistanceHref } from "@/lib/utils";
import { useIntroSession } from "@/hooks/useIntroSession";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { AtmosphericParticles } from "@/components/effects/AtmosphericParticles";
import { HeatHaze } from "@/components/effects/HeatHaze";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { HeroImage } from "@/components/ui/AtmosphericImage";
import { Logo } from "@/components/ui/Logo";

type Scene = 1 | 2 | 3 | 4;

const SCENE_DURATIONS = [1800, 2200, 1800, 0];
const SCENE_WORDS = ["FOR SOME,", "COOL AIR", "IS NOT A LUXURY."] as const;

function SceneTwoWords({ reduced }: { reduced: boolean }) {
  const [wordIndex, setWordIndex] = useState(reduced ? SCENE_WORDS.length : 0);

  useEffect(() => {
    if (reduced) return;
    const timers = SCENE_WORDS.map((_, i) =>
      window.setTimeout(() => setWordIndex(i + 1), 450 + i * 550)
    );
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [reduced]);

  return (
    <div style={{ position: "relative", zIndex: 2 }}>
      {SCENE_WORDS.map((word, i) => (
        <p
          key={word}
          className="display"
          style={{
            fontSize: "clamp(2rem, 7vw, 5rem)",
            margin: "0.15em 0",
            opacity: wordIndex > i ? 1 : 0.15,
            filter: wordIndex > i ? "blur(0px)" : "blur(6px)",
            transform:
              wordIndex > i
                ? "translateZ(0) scale(1)"
                : "translateZ(-40px) scale(0.98)",
            transition: "opacity 0.6s, filter 0.6s, transform 0.6s",
          }}
        >
          {word}
        </p>
      ))}
    </div>
  );
}

export function CinematicIntro() {
  const router = useRouter();
  const reduced = useReducedMotion();
  const { hasSeenIntro, markIntroSeen } = useIntroSession();
  const [playScene, setPlayScene] = useState<Scene>(1);

  const forceEnd = reduced || hasSeenIntro;
  const scene: Scene = forceEnd ? 4 : playScene;

  const finish = useCallback(() => {
    markIntroSeen();
    router.push("/home");
  }, [markIntroSeen, router]);

  const skip = useCallback(() => {
    markIntroSeen();
    setPlayScene(4);
  }, [markIntroSeen]);

  useEffect(() => {
    if (forceEnd || scene === 4) {
      markIntroSeen();
    }
  }, [forceEnd, scene, markIntroSeen]);

  useEffect(() => {
    if (forceEnd || playScene === 4) return;
    const duration = SCENE_DURATIONS[playScene - 1];
    if (!duration) return;
    const t = window.setTimeout(() => {
      setPlayScene((s) => Math.min(4, (s + 1) as Scene) as Scene);
    }, duration);
    return () => window.clearTimeout(t);
  }, [playScene, forceEnd]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") skip();
      if (e.key === "Enter" && scene === 4) finish();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [skip, finish, scene]);

  return (
    <main
      id="main-content"
      className="hero-block"
      style={{
        position: "relative",
        minHeight: "100dvh",
        width: "100%",
        maxWidth: "100%",
        background: "#0a0908",
        color: "var(--warm-cream)",
        overflow: "hidden",
      }}
      aria-label="Cinematic introduction"
    >
      <div
        style={{
          position: "absolute",
          top: "max(1rem, env(safe-area-inset-top))",
          right: "max(0.75rem, env(safe-area-inset-right))",
          left: "auto",
          zIndex: 20,
          display: "flex",
          gap: "0.75rem",
          maxWidth: "calc(100% - 1.5rem)",
        }}
      >
        {scene < 4 && (
          <button
            type="button"
            onClick={skip}
            className="btn btn-ghost-light"
            style={{ minHeight: 48, fontSize: "0.95rem" }}
          >
            Skip Intro
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {scene === 1 && (
          <motion.section
            key="scene1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            style={{
              position: "absolute",
              inset: 0,
              display: "grid",
              placeItems: "center",
              padding: "1.5rem",
            }}
            aria-live="polite"
          >
            <HeroImage image="heatAtmosphere" priority overlay="heat" />
            <HeatHaze intensity={1.1} />
            <AtmosphericParticles mode="heat" density={32} />
            <motion.div
              aria-hidden="true"
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: "absolute",
                width: "min(50vw, 280px)",
                height: "min(50vw, 280px)",
                borderRadius: "50%",
                zIndex: 2,
                background:
                  "radial-gradient(circle, #f0a05a 0%, var(--burnt-orange) 35%, var(--terracotta) 60%, transparent 72%)",
                filter: "blur(2px)",
                boxShadow: "0 0 80px rgba(217,120,61,0.45)",
              }}
            />
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "8%",
                top: "20%",
                display: "flex",
                flexDirection: "column",
                gap: "1.25rem",
                opacity: 0.35,
                fontFamily: "var(--font-display)",
                fontSize: "0.85rem",
                letterSpacing: "0.15em",
              }}
            >
              {["104°", "98°", "92°"].map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <motion.p
              className="display display-md text-balance"
              style={{
                position: "relative",
                zIndex: 2,
                textAlign: "center",
                maxWidth: "18ch",
                margin: 0,
                textShadow: "0 2px 24px rgba(0,0,0,0.45)",
              }}
              initial={{ opacity: 0, filter: "blur(8px)", y: 16 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              transition={{ delay: 0.5, duration: 1.1 }}
            >
              SUMMER HEAT CAN BECOME A CRISIS.
            </motion.p>
          </motion.section>
        )}

        {scene === 2 && (
          <motion.section
            key="scene2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "clamp(1.5rem, 6vw, 4rem)",
              background:
                "radial-gradient(ellipse at 70% 40%, rgba(217,120,61,0.35), transparent 55%), #120e0b",
            }}
            aria-live="polite"
          >
            <HeatHaze intensity={1.3} />
            <AtmosphericParticles mode="heat" density={24} />
            <SceneTwoWords reduced={reduced} />
          </motion.section>
        )}

        {scene === 3 && (
          <motion.section
            key="scene3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            style={{
              position: "absolute",
              inset: 0,
              display: "grid",
              placeItems: "center",
              padding: "1.5rem",
              overflow: "hidden",
            }}
            aria-live="polite"
          >
            <motion.div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "radial-gradient(ellipse at 60% 40%, rgba(217,120,61,0.5), #1a1210)",
              }}
              animate={{ opacity: [1, 0.3] }}
              transition={{ duration: 1.6 }}
            />
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                overflow: "hidden",
              }}
            >
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(100deg, transparent 0%, rgba(199,222,223,0.55) 40%, rgba(111,156,152,0.75) 70%, #1a2a2a 100%)",
                  clipPath: "ellipse(80% 120% at 0% 50%)",
                }}
              />
            </div>
            <AtmosphericParticles mode="cool" density={36} />
            <motion.p
              className="display display-lg text-balance"
              style={{
                position: "relative",
                zIndex: 2,
                textAlign: "center",
                margin: 0,
              }}
              initial={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ delay: 0.55, duration: 0.9 }}
            >
              IT IS A LIFELINE.
            </motion.p>
          </motion.section>
        )}

        {scene === 4 && (
          <motion.section
            key="scene4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
              padding: "clamp(1.5rem, 5vw, 3rem)",
              background:
                "radial-gradient(ellipse at 50% 30%, rgba(111,156,152,0.25), transparent 50%), linear-gradient(180deg, #1a2222 0%, #25221f 60%, #1a1816 100%)",
            }}
            aria-live="polite"
          >
            <HeroImage image="coolRelief" priority overlay="dark" />
            <AtmosphericParticles mode="cool" density={20} />
            <motion.div
              style={{ position: "relative", zIndex: 2, marginBottom: "1.25rem" }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Logo markOnly />
            </motion.div>
            <motion.h1
              className="display"
              style={{
                fontSize: "clamp(2rem, 6vw, 4.25rem)",
                margin: "0 0 1rem",
                letterSpacing: "0.06em",
                position: "relative",
                zIndex: 2,
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
            >
              {organization.name.toUpperCase()}
            </motion.h1>
            <motion.p
              style={{
                maxWidth: "36rem",
                margin: "0 0 2rem",
                color: "var(--sand)",
                fontSize: "clamp(1.05rem, 2vw, 1.2rem)",
                position: "relative",
                zIndex: 2,
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.8 }}
            >
              {organization.tagline}
            </motion.p>
            <motion.div
              className="cta-row"
              style={{
                justifyContent: "center",
                position: "relative",
                zIndex: 2,
                width: "100%",
                maxWidth: "28rem",
              }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
            >
              <ButtonLink href="/home" variant="on-dark">
                Enter the Site
              </ButtonLink>
              <ButtonLink href={getAssistanceHref()} variant="primary">
                Request Assistance
              </ButtonLink>
            </motion.div>
            <p style={{ marginTop: "2rem", position: "relative", zIndex: 2 }}>
              <Link
                href="/home"
                style={{ color: "var(--cool-pale)", fontSize: "0.95rem" }}
              >
                Continue to Home
              </Link>
            </p>
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
}
