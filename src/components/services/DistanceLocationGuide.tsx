"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Waves,
  Umbrella,
  Landmark,
  TrainFront,
  Palette,
  Sun,
  Ship,
  Plane,
  ArrowRight,
  MapPin,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { HOTEL_BRAND } from "@/lib/hotel-data";

const DISTANCE_ICONS: LucideIcon[] = [
  Waves,
  Umbrella,
  Landmark,
  TrainFront,
  Palette,
  Sun,
  Ship,
  Plane,
];

export function DistanceLocationGuide() {
  return (
    <section className="bg-sand/65 py-14 sm:py-20 border-t border-obsidian/10">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* 3-Column Editorial Row Matching Reference Mockup */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Title + Maps CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 space-y-4"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-terracotta">
              Distance &amp; Location Guide
            </p>
            <h2 className="font-serif text-[clamp(1.85rem,3vw,2.65rem)] font-normal leading-[1.08] text-obsidian">
              Key Destinations &amp; Travel Time
            </h2>
            <p className="text-xs sm:text-sm leading-relaxed text-umber font-light">
              Plan your visits with ease. Here are the major attractions and
              their verified distance from Shakuntala Palace.
            </p>
            <div className="pt-1">
              <a
                href={HOTEL_BRAND.gmbUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="native-tap w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-brass hover:bg-[#a88a55] px-5 py-3 text-xs font-semibold tracking-wide text-midnight transition-colors shadow-sm"
              >
                <span>Get Directions on Maps</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Center Column: Clean 8-Row Editorial Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 rounded-2xl bg-alabaster/95 hairline-border divide-y divide-obsidian/10 shadow-[0_14px_34px_-22px_rgba(16,45,47,0.18)] overflow-hidden"
          >
            {HOTEL_BRAND.distances.map((item, idx) => {
              const Icon = DISTANCE_ICONS[idx] ?? MapPin;
              const directionsHref = `https://www.google.com/maps/dir/?api=1&origin=${HOTEL_BRAND.coordinates.lat},${HOTEL_BRAND.coordinates.lng}&destination=${encodeURIComponent(
                `${item.label}, Puri, Odisha`
              )}`;

              return (
                <a
                  key={item.label}
                  href={directionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-3 flex items-center justify-between gap-3 hover:bg-ivory/80 transition-colors group"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Icon className="h-4 w-4 text-terracotta shrink-0 stroke-[1.7]" />
                    <span className="text-xs sm:text-[13px] font-medium text-obsidian truncate group-hover:text-deep-sea">
                      {item.label}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 font-mono text-[11px]">
                    <span className="text-terracotta font-medium">
                      {item.distance}
                    </span>
                    <span className="text-driftwood hidden sm:inline">
                      ≈ {item.time}
                    </span>
                  </div>
                </a>
              );
            })}
          </motion.div>

          {/* Right Column: Shakuntala Palace Front Building Photo */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-obsidian/12 shadow-[0_20px_48px_-20px_rgba(16,45,47,0.28)]">
              <Image
                src="/images/hotel-facade-front-hd.jpg"
                alt="Hotel Shakuntala Palace front symmetrical facade on Gopal Ballabh Road, Puri"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover object-[48.5%_center]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
