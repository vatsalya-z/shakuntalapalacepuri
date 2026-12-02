"use client";

import Image, { type ImageProps } from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { SAND_BLUR_DATA_URL } from "@/lib/blur-placeholder";

interface RevealImageProps extends Omit<ImageProps, "placeholder"> {
  /** Wrapper container classes (aspect ratio, rounded, border, shadow, etc.) */
  wrapperClassName?: string;
  /** Scroll reveal direction */
  direction?: "up" | "left" | "right" | "zoom";
  /** Stagger or custom delay in seconds */
  delay?: number;
  /** Animate only once when entering viewport */
  once?: boolean;
  /** Enable hover subtle zoom + shadow elevation */
  hoverZoom?: boolean;
  /** Optional custom blur placeholder data URL */
  blurDataURL?: string;
  /** Skip scroll opacity/slide reveal (useful for above-the-fold priority LCP images) */
  immediate?: boolean;
}

/**
 * Animated Next.js Image Wrapper
 * - Scroll par fade + slide + scale transition (sirf transform & opacity)
 * - Hover par halka zoom + soft shadow
 * - Built-in `placeholder="blur"` support
 */
export function RevealImage({
  wrapperClassName = "",
  className = "",
  direction = "up",
  delay = 0,
  once = true,
  hoverZoom = true,
  blurDataURL = SAND_BLUR_DATA_URL,
  immediate = false,
  alt,
  ...imageProps
}: RevealImageProps) {
  const prefersReducedMotion = useReducedMotion();

  const initialOffset =
    direction === "left"
      ? { x: -24, y: 0, scale: 0.97 }
      : direction === "right"
      ? { x: 24, y: 0, scale: 0.97 }
      : direction === "zoom"
      ? { x: 0, y: 0, scale: 0.93 }
      : { x: 0, y: 20, scale: 0.97 };

  const shouldAnimate = !immediate && !prefersReducedMotion;

  return (
    <motion.div
      initial={
        shouldAnimate
          ? { opacity: 0, ...initialOffset }
          : { opacity: 1, x: 0, y: 0, scale: 1 }
      }
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once, amount: 0.15 }}
      transition={{
        duration: shouldAnimate ? 0.65 : 0,
        delay: shouldAnimate ? delay : 0,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`group relative overflow-hidden will-change-[transform,opacity] ${
        hoverZoom
          ? "transition-shadow duration-500 hover:shadow-[0_20px_44px_-16px_rgba(16,45,47,0.28)]"
          : ""
      } ${wrapperClassName}`}
    >
      <Image
        alt={alt}
        placeholder="blur"
        blurDataURL={blurDataURL}
        className={`${
          hoverZoom
            ? "transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            : ""
        } ${className}`}
        {...imageProps}
      />
    </motion.div>
  );
}
