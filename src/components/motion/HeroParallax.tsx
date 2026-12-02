"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

interface HeroParallaxProps {
  children: ReactNode;
  className?: string;
  /** Vertical parallax travel at end of hero scroll (e.g. "12%") */
  travelY?: string;
}

/**
 * Reusable Framer Motion Hero Parallax Wrapper
 * Server aur Client dono pages ke hero backdrops me smooth `useScroll` + `useTransform`
 * parallax add karta hai, aur `prefers-reduced-motion` ko respect karta hai.
 */
export function HeroParallax({
  children,
  className = "",
  travelY = "12%",
}: HeroParallaxProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", travelY]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  return (
    <div ref={containerRef} className={className}>
      <motion.div
        style={prefersReducedMotion ? undefined : { y, scale }}
        className="relative h-full w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
