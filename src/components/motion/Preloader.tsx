"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePreloader } from "@/components/motion/MotionProvider";

const SESSION_STORAGE_KEY = "sp_preloader_seen";
const MAX_WAIT_MS = 2400;

/**
 * First-Visit Full-Screen Preloader
 * - Sirf first visit par chalta hai (sessionStorage use karke)
 * - Saari images + fonts load hone par 0-100% progress dikhakar smooth fade-out hota hai
 * - Fade-out ke baad hero animation trigger karta hai (PreloaderContext ke through)
 * - SSR aur client initial render match karta hai taaki hydration error na aaye
 */
export function Preloader() {
  const prefersReducedMotion = useReducedMotion();
  const { markPreloaderDone } = usePreloader();
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const completedRef = useRef(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SESSION_STORAGE_KEY) === "1";
    } catch {
      seen = false;
    }

    // Repeat visit in the same session: skip preloader immediately
    if (seen) {
      setIsVisible(false);
      markPreloaderDone();
      return;
    }

    let rafId = 0;
    let fadeTimer: ReturnType<typeof setTimeout> | null = null;
    let maxTimer: ReturnType<typeof setTimeout> | null = null;
    let assetsReady = false;
    let displayed = 0;
    let target = 25;

    const finishPreloader = () => {
      if (completedRef.current) return;
      completedRef.current = true;
      try {
        sessionStorage.setItem(SESSION_STORAGE_KEY, "1");
        document.documentElement.dataset.preloaded = "1";
      } catch {
        // Ignore storage errors in restricted browsing modes
      }
      setProgress(100);
      fadeTimer = setTimeout(
        () => {
          setIsVisible(false);
          markPreloaderDone();
        },
        prefersReducedMotion ? 50 : 220
      );
    };

    // Track all <img> elements currently in DOM + document.fonts
    const images = Array.from(document.images);
    const totalImages = images.length;
    let loadedImages = 0;

    const updateAssetTarget = () => {
      if (totalImages === 0) {
        target = Math.max(target, 85);
        return;
      }
      const ratio = loadedImages / totalImages;
      target = Math.max(target, Math.round(25 + ratio * 65));
    };

    const markImageDone = () => {
      loadedImages += 1;
      updateAssetTarget();
      if (loadedImages >= totalImages) {
        assetsReady = true;
        target = 100;
      }
    };

    const cleanupListeners: Array<() => void> = [];

    if (totalImages === 0) {
      assetsReady = true;
      target = 100;
    } else {
      images.forEach((img) => {
        if (img.complete) {
          loadedImages += 1;
        } else {
          const onDone = () => markImageDone();
          img.addEventListener("load", onDone, { once: true });
          img.addEventListener("error", onDone, { once: true });
          cleanupListeners.push(() => {
            img.removeEventListener("load", onDone);
            img.removeEventListener("error", onDone);
          });
        }
      });
      updateAssetTarget();
      if (loadedImages >= totalImages) {
        assetsReady = true;
        target = 100;
      }
    }

    // Also wait for web fonts if supported
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (assetsReady) target = 100;
      });
    }

    // Safety ceiling so slow networks never stall the visitor
    maxTimer = setTimeout(() => {
      assetsReady = true;
      target = 100;
    }, MAX_WAIT_MS);

    const tick = () => {
      if (prefersReducedMotion) {
        if (assetsReady) {
          finishPreloader();
          return;
        }
      }

      const step = assetsReady ? Math.max(3.5, (100 - displayed) * 0.22) : (target - displayed) * 0.1;
      displayed = Math.min(100, displayed + Math.max(0.6, step));
      const rounded = Math.round(displayed);
      setProgress(rounded);

      if (rounded >= 100 && assetsReady) {
        finishPreloader();
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (fadeTimer) clearTimeout(fadeTimer);
      if (maxTimer) clearTimeout(maxTimer);
      cleanupListeners.forEach((fn) => fn());
    };
  }, [markPreloaderDone, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          id="sp-preloader"
          role="status"
          aria-live="polite"
          aria-label="Loading Shakuntala Palace Puri"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: prefersReducedMotion ? 0.15 : 0.55,
              ease: [0.22, 1, 0.36, 1],
            },
          }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-midnight px-6 text-alabaster select-none"
        >
          {/* Yahan apna content daalo: Brand Logo / Emblem */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center"
          >
            {/* Architectural Palace Arch Mark */}
            <svg
              viewBox="0 0 64 64"
              fill="none"
              aria-hidden="true"
              className="h-16 w-16 mb-5"
            >
              <rect
                x="6"
                y="6"
                width="52"
                height="52"
                rx="10"
                stroke="#B99A65"
                strokeWidth="1.25"
                strokeOpacity="0.55"
              />
              <path
                d="M18 46V29C18 20.7157 24.268 14 32 14C39.732 14 46 20.7157 46 29V46"
                stroke="#B99A65"
                strokeWidth="2"
              />
              <path
                d="M24 46V31C24 25.4772 27.5817 21 32 21C36.4183 21 40 25.4772 40 31V46"
                stroke="#F7F3EC"
                strokeWidth="1.5"
                strokeOpacity="0.85"
              />
              <circle cx="32" cy="31" r="2.2" fill="#B99A65" />
              <path d="M14 46H50" stroke="#B99A65" strokeWidth="1.5" />
            </svg>

            <p className="font-serif text-2xl sm:text-3xl font-medium tracking-[0.08em] uppercase text-alabaster">
              Shakuntala Palace
            </p>
            <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.3em] text-brass">
              Swargadwar · Puri, Odisha
            </p>
          </motion.div>

          {/* 0 - 100% Progress Bar */}
          <div className="mt-8 w-full max-w-[260px] space-y-2.5">
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-alabaster/15">
              <motion.div
                className="h-full w-full origin-left bg-gradient-to-r from-brass via-[#e2c792] to-brass will-change-transform"
                style={{ scaleX: progress / 100 }}
              />
            </div>

            <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.2em] text-ivory/75">
              <span>WELCOME</span>
              <span className="tabular-nums text-brass font-semibold">
                {progress}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
