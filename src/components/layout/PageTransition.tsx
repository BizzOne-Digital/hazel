"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Cinematic heat → cool page wipe (~700–1000ms).
 * Reduced motion: short fade only.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const isIntro = pathname === "/";

  const [trackedPath, setTrackedPath] = useState(pathname);
  const [showWipe, setShowWipe] = useState(false);

  if (trackedPath !== pathname) {
    setTrackedPath(pathname);
    setShowWipe(pathname !== "/");
  }

  useEffect(() => {
    if (!showWipe) return;
    const t = window.setTimeout(
      () => setShowWipe(false),
      reduced ? 280 : 900
    );
    return () => window.clearTimeout(t);
  }, [showWipe, pathname, reduced]);

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={pathname}
          className="page-root"
          initial={reduced ? { opacity: 0 } : { opacity: 0.35 }}
          animate={{ opacity: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0.6 }}
          transition={{ duration: reduced ? 0.2 : 0.45, ease: [0.22, 1, 0.36, 1] }}
          style={{ width: "100%", maxWidth: "100%", minWidth: 0 }}
        >
          {children}
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {showWipe && !isIntro && (
          <motion.div
            className="page-wipe"
            initial={{ clipPath: "inset(0 100% 0 0)" }}
            animate={{
              clipPath: [
                "inset(0 100% 0 0)",
                "inset(0 0% 0 0)",
                "inset(0 0% 0 100%)",
              ],
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: reduced ? 0.25 : 0.85,
              times: [0, 0.45, 1],
              ease: [0.65, 0.05, 0.36, 1],
            }}
            aria-hidden="true"
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: reduced
                  ? "var(--warm-cream)"
                  : "linear-gradient(100deg, var(--terracotta) 0%, var(--burnt-orange) 35%, var(--relief-teal) 70%, var(--cool-pale) 100%)",
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
