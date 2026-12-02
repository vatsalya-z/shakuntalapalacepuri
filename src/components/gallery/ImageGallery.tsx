"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Expand } from "lucide-react";
import { SAND_BLUR_DATA_URL } from "@/lib/blur-placeholder";

export interface GalleryPhotoItem {
  src: string;
  title: string;
  alt: string;
}

interface ImageGalleryProps {
  items: GalleryPhotoItem[];
  onSelect?: (index: number) => void;
  columnsClassName?: string;
}

/**
 * Staggered Animated Image Gallery Grid
 * - Viewport me aate hi images 0.1s, 0.2s, 0.3s... stagger ke saath fade + slide + scale hoti hain
 * - Hover par halka zoom + shadow aur blur placeholder ke saath next/image load hota hai
 */
export function ImageGallery({
  items,
  onSelect,
  columnsClassName = "grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4",
}: ImageGalleryProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className={`grid ${columnsClassName}`}>
      {/* Yahan apna content daalo: Gallery Items */}
      {items.map((item, idx) => (
        <motion.button
          key={item.src}
          type="button"
          onClick={() => onSelect?.(idx)}
          aria-label={`Inspect ${item.title}`}
          initial={
            prefersReducedMotion
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 22, scale: 0.96 }
          }
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.55,
            delay: prefersReducedMotion ? 0 : Math.min(idx * 0.1, 0.4),
            ease: [0.22, 1, 0.36, 1],
          }}
          className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-obsidian/10 bg-sand text-left shadow-sm hover:shadow-[0_20px_44px_-16px_rgba(16,45,47,0.3)] transition-shadow duration-500 will-change-[transform,opacity] cursor-pointer"
        >
          <Image
            src={item.src}
            alt={item.alt}
            fill
            placeholder="blur"
            blurDataURL={SAND_BLUR_DATA_URL}
            sizes="(max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-midnight/15 to-transparent opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300"
          />
          <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-3 sm:left-3 sm:right-3 flex items-center justify-between gap-1.5 text-alabaster opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300">
            <span className="text-[11px] sm:text-xs font-medium truncate">
              {item.title}
            </span>
            <Expand className="h-3.5 w-3.5 text-brass shrink-0" />
          </div>
        </motion.button>
      ))}
    </div>
  );
}
