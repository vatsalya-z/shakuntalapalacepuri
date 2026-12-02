"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Route Page Transition Wrapper
 * Next.js App Router me `template.tsx` har route change par remount hota hai,
 * isliye har page navigation par smooth fade + subtle lift transition milta hai.
 */
export default function Template({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={
        prefersReducedMotion
          ? { opacity: 1 }
          : { opacity: 0, y: 10 }
      }
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.42,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="will-change-[opacity,transform]"
    >
      {children}
    </motion.div>
  );
}
