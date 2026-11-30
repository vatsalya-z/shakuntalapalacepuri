"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface EditorialRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function EditorialReveal({
  children,
  className = "",
  delay = 0,
  immediate = false,
}: EditorialRevealProps) {
  // Never emit opacity: 0 in SSR HTML so text is immediately crawlable and LCP-ready
  if (immediate) {
    return (
      <span className={`block overflow-hidden ${className}`}>
        <motion.span
          className="block"
          initial={false}
          animate={{ y: "0%", opacity: 1 }}
          transition={{
            duration: 0.55,
            delay,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {children}
        </motion.span>
      </span>
    );
  }

  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={false}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 0.6,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}
