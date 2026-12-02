"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { HOTEL_BRAND, PURI_CHAPTERS } from "@/lib/hotel-data";
import { SAND_BLUR_DATA_URL } from "@/lib/blur-placeholder";
import { EditorialReveal } from "@/components/motion/EditorialReveal";
import { Reveal } from "@/components/motion/Reveal";

export function PuriStorySection() {
  const [activeChapter, setActiveChapter] = useState(0);
  const chapter = PURI_CHAPTERS[activeChapter];

  return (
    <section
      id="puri"
      className="relative bg-sand/55 py-16 sm:py-20 lg:py-24 border-b border-obsidian/8 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Asymmetric Showcase matching Image 3 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Interactive Chapter Photography (direction: left -> right) */}
          <Reveal direction="left" className="lg:col-span-6 space-y-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={chapter.id}
                initial={{ opacity: 0.4, scale: 1.01 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="group relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-obsidian/12 shadow-[0_20px_48px_-20px_rgba(16,45,47,0.22)] hover:shadow-[0_24px_56px_-18px_rgba(16,45,47,0.3)] transition-shadow duration-500"
              >
                <Image
                  src={chapter.image}
                  alt={chapter.imageAlt}
                  fill
                  placeholder="blur"
                  blurDataURL={SAND_BLUR_DATA_URL}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-midnight/75 via-transparent to-transparent"
                />
                <div className="absolute bottom-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-ivory">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-midnight/85 px-3 py-1.5 border border-alabaster/15">
                    <MapPin className="h-3.5 w-3.5 text-brass" />
                    {chapter.distance}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-midnight/85 px-3 py-1.5 border border-alabaster/15">
                    <Clock className="h-3.5 w-3.5 text-brass" />
                    {chapter.travelTime}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Compact Chapter Selector Pills */}
            <div className="flex flex-wrap gap-2">
              {PURI_CHAPTERS.map((item, idx) => {
                const active = idx === activeChapter;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveChapter(idx)}
                    className={`native-tap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "bg-deep-sea text-alabaster"
                        : "bg-alabaster text-umber border border-obsidian/12 hover:bg-sand"
                    }`}
                  >
                    {item.title}
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Right: Landmarks & Editorial Context (direction: right -> left) */}
          <Reveal direction="right" className="lg:col-span-6 space-y-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-terracotta mb-2">
                {chapter.subtitle}
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.08] text-obsidian">
                <EditorialReveal>
                  Stay Close to Puri&apos;s Iconic Attractions
                </EditorialReveal>
              </h2>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-umber font-light">
              {chapter.narrative}
            </p>

            {/* Verified Landmark Distances List */}
            <div className="space-y-2.5 pt-1">
              {HOTEL_BRAND.distances.slice(0, 4).map((d) => (
                <div
                  key={d.label}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 rounded-lg bg-alabaster px-4 py-2.5 border border-obsidian/10 text-xs sm:text-sm"
                >
                  <span className="inline-flex items-center gap-2 font-medium text-obsidian">
                    <MapPin className="h-3.5 w-3.5 text-brass shrink-0" />
                    {d.label}
                  </span>
                  <span className="font-mono text-xs text-deep-sea font-semibold sm:shrink-0 pl-5 sm:pl-0">
                    {d.distance} · {d.time}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/blog"
                className="native-tap inline-flex items-center gap-2 rounded-lg bg-terracotta hover:bg-[#8c5f30] px-5 py-3 text-xs font-semibold tracking-wide text-alabaster transition-colors"
              >
                <span>Explore Puri Guide</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>

              <Link
                href="/contact"
                className="native-tap inline-flex items-center gap-2 rounded-lg border border-obsidian/20 bg-alabaster hover:bg-sand px-5 py-3 text-xs font-semibold tracking-wide text-obsidian transition-colors"
              >
                <span>Directions &amp; Pickup</span>
                <ArrowRight className="h-3.5 w-3.5 text-brass" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
