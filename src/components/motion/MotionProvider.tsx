"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { MotionConfig } from "framer-motion";
import { ScrollProgress } from "@/components/motion/ScrollProgress";

interface PreloaderContextValue {
  /** True once the first-visit Preloader has finished fading out (or was skipped on repeat visits) */
  isPreloaderDone: boolean;
  markPreloaderDone: () => void;
}

const PreloaderContext = createContext<PreloaderContextValue>({
  isPreloaderDone: false,
  markPreloaderDone: () => {},
});

export function usePreloader() {
  return useContext(PreloaderContext);
}

/**
 * Global Framer Motion wrapper with user reduced-motion preference,
 * top ScrollProgress indicator, and Preloader completion coordination.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  const [isPreloaderDone, setIsPreloaderDone] = useState(false);

  const markPreloaderDone = useCallback(() => {
    setIsPreloaderDone(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <PreloaderContext.Provider
        value={{ isPreloaderDone, markPreloaderDone }}
      >
        <ScrollProgress />
        {children}
      </PreloaderContext.Provider>
    </MotionConfig>
  );
}
