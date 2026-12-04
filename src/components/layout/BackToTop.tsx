"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";

/**
 * Floating "Back to Top" Button
 * - 380px scroll ke baad smoothly appear hota hai
 * - Bottom-left par position hai taaki right floating Call/WhatsApp aur
 *   center desktop booking bar se overlap na ho
 */
export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 380);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
          initial={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 0, y: 16, scale: 0.9 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 12, scale: 0.9 }
          }
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="native-tap fixed bottom-[calc(env(safe-area-inset-bottom)+5.75rem)] left-3.5 md:bottom-6 md:left-6 z-[55] h-10 w-10 md:h-11 md:w-11 rounded-full bg-midnight/90 hover:bg-midnight text-brass border border-brass/35 backdrop-blur-md shadow-[0_10px_24px_-6px_rgba(16,45,47,0.45)] flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass cursor-pointer"
        >
          <ArrowUp className="h-4 w-4 md:h-[18px] md:w-[18px]" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
