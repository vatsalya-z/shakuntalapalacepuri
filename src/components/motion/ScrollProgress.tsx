"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

/**
 * Top Scroll Progress Bar
 * Framer Motion `useScroll` + `useSpring` se GPU-composited `scaleX` animate karta hai.
 */
export function ScrollProgress() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[75] h-[2.5px] origin-left bg-gradient-to-r from-brass via-[#d9ba82] to-brass will-change-transform"
      style={{
        scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress,
      }}
    />
  );
}
