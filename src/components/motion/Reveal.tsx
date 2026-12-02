"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

export type RevealDirection = "left" | "right" | "up" | "down" | "zoom";

interface RevealProps {
  children: ReactNode;
  direction?: RevealDirection;
  delay?: number;
  duration?: number;
  once?: boolean;
  distance?: number;
  amount?: number;
  className?: string;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

function getOffset(direction: RevealDirection, distance: number) {
  switch (direction) {
    case "left":
      // Left se right aaye
      return { x: -distance, y: 0, scale: 1 };
    case "right":
      // Right se left aaye
      return { x: distance, y: 0, scale: 1 };
    case "up":
      return { x: 0, y: distance, scale: 1 };
    case "down":
      return { x: 0, y: -distance, scale: 1 };
    case "zoom":
      return { x: 0, y: 0, scale: 0.92 };
  }
}

/**
 * Reusable Scroll Reveal Component
 * Sirf GPU-composited `transform` aur `opacity` animate karta hai
 * aur `prefers-reduced-motion` ko automatically respect karta hai.
 */
export function Reveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.6,
  once = true,
  distance = 30,
  amount = 0.15,
  className = "",
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const offset = getOffset(direction, distance);

  return (
    <motion.div
      initial={
        prefersReducedMotion
          ? { opacity: 1, x: 0, y: 0, scale: 1 }
          : { opacity: 0, ...offset }
      }
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once, amount }}
      transition={{
        duration: prefersReducedMotion ? 0 : duration,
        delay: prefersReducedMotion ? 0 : delay,
        ease: EASE_OUT_EXPO,
      }}
      className={`will-change-[transform,opacity] ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface RevealGroupProps {
  children: ReactNode;
  stagger?: number;
  delayChildren?: number;
  once?: boolean;
  amount?: number;
  className?: string;
}

/**
 * Stagger Parent Container
 * Children <RevealItem /> components ko 0.1s, 0.2s, 0.3s... delay ke saath animate karta hai.
 */
export function RevealGroup({
  children,
  stagger = 0.1,
  delayChildren = 0.05,
  once = true,
  amount = 0.12,
  className = "",
}: RevealGroupProps) {
  const prefersReducedMotion = useReducedMotion();

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : stagger,
        delayChildren: prefersReducedMotion ? 0 : delayChildren,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial={prefersReducedMotion ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once, amount }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface RevealItemProps {
  children: ReactNode;
  direction?: RevealDirection;
  duration?: number;
  distance?: number;
  className?: string;
}

/**
 * Stagger Child Item (use inside <RevealGroup />)
 */
export function RevealItem({
  children,
  direction = "up",
  duration = 0.55,
  distance = 24,
  className = "",
}: RevealItemProps) {
  const prefersReducedMotion = useReducedMotion();
  const offset = getOffset(direction, distance);

  const itemVariants: Variants = {
    hidden: prefersReducedMotion
      ? { opacity: 1, x: 0, y: 0, scale: 1 }
      : { opacity: 0, ...offset },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: {
        duration: prefersReducedMotion ? 0 : duration,
        ease: EASE_OUT_EXPO,
      },
    },
  };

  return (
    <motion.div
      variants={itemVariants}
      className={`will-change-[transform,opacity] ${className}`}
    >
      {children}
    </motion.div>
  );
}
