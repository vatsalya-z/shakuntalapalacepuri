"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BedDouble,
  Droplets,
  Expand,
  Maximize2,
  Sun,
  Tv,
  Users,
  Wifi,
  Wind,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { type SuiteCategory } from "@/lib/hotel-data";
import { SAND_BLUR_DATA_URL } from "@/lib/blur-placeholder";
import { useBooking } from "@/components/booking/BookingContext";

export interface RoomLightboxPhoto {
  src: string;
  alt: string;
  caption: string;
  title: string;
  suiteId: string;
  sourceLabel: string;
}

interface RoomShowcaseCardProps {
  suite: SuiteCategory;
  reversed?: boolean;
  onOpenLightbox: (photos: RoomLightboxPhoto[], startIndex: number) => void;
  onReserve: (suiteId: string) => void;
}

export function RoomShowcaseCard({
  suite,
  reversed = false,
  onOpenLightbox,
  onReserve,
}: RoomShowcaseCardProps) {
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const { buildRoomWhatsAppUrl } = useBooking();

  const photos = suite.gallery;
  const activePhoto = photos[activeImgIdx] ?? photos[0];

  const lightboxPayload: RoomLightboxPhoto[] = photos.map((p) => ({
    src: p.src,
    alt: p.alt,
    caption: p.caption,
    title: suite.name,
    suiteId: suite.id,
    sourceLabel: `Room ${suite.number} · ${suite.badge}`,
  }));

  const suiteWhatsapp = buildRoomWhatsAppUrl(suite.name);

  return (
    <article
      id={suite.id}
      className="rounded-xl bg-alabaster overflow-hidden border border-obsidian/10 shadow-[0_14px_38px_-18px_rgba(16,45,47,0.16)] grid grid-cols-1 lg:grid-cols-12 items-stretch"
    >
      {/* Left: Clean Image Stage + 4-Thumb Angle Selector */}
      <div
        className={`lg:col-span-5 p-3 sm:p-4 bg-ivory/60 flex flex-col gap-2.5 ${
          reversed ? "lg:order-2" : ""
        }`}
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-sand group">
          <button
            type="button"
            onClick={() => onOpenLightbox(lightboxPayload, activeImgIdx)}
            aria-label={`Enlarge ${suite.name} photo ${activeImgIdx + 1}`}
            className="relative block h-full w-full text-left"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activePhoto.src}
                initial={{ opacity: 0.4, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-full w-full"
              >
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  placeholder="blur"
                  blurDataURL={SAND_BLUR_DATA_URL}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </motion.div>
            </AnimatePresence>

            <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md bg-midnight/85 backdrop-blur-sm px-2.5 py-1 text-[10px] font-mono text-alabaster shadow">
              <Expand className="h-3 w-3 text-brass" />
              {activeImgIdx + 1}/{photos.length}
            </span>
          </button>
        </div>

        {/* Angle Thumbnails */}
        <div
          role="group"
          aria-label={`Photo angles of ${suite.name}`}
          className="grid grid-cols-4 gap-2"
        >
          {photos.map((photo, idx) => {
            const isSelected = idx === activeImgIdx;
            return (
              <button
                key={photo.src}
                type="button"
                onClick={() => setActiveImgIdx(idx)}
                aria-label={`Angle ${idx + 1}: ${photo.caption}`}
                aria-pressed={isSelected}
                className={`native-tap relative aspect-[4/3] overflow-hidden rounded-md transition-all ${
                  isSelected
                    ? "ring-2 ring-brass ring-offset-1 ring-offset-alabaster"
                    : "opacity-75 hover:opacity-100 border border-obsidian/10"
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  placeholder="blur"
                  blurDataURL={SAND_BLUR_DATA_URL}
                  sizes="(max-width: 1024px) 22vw, 10vw"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Architectural Specification & CTAs */}
      <div
        className={`lg:col-span-7 p-5 sm:p-7 flex flex-col justify-between gap-5 ${
          reversed ? "lg:order-1" : ""
        }`}
      >
        <div className="space-y-3.5">
          {/* Category Label & Title */}
          <div className="space-y-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-terracotta font-semibold">
              {suite.badge} · {suite.idealFor}
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-medium text-obsidian leading-tight">
              {suite.name}
            </h3>
          </div>

          {/* Concise Inline Metadata Row matching Image 3 */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-umber">
            <span className="inline-flex items-center gap-1.5 font-medium text-obsidian">
              <Users className="h-3.5 w-3.5 text-brass shrink-0" />
              Up to {suite.maxOccupancy} Guests
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-obsidian">
              <BedDouble className="h-3.5 w-3.5 text-brass shrink-0" />
              {suite.bedConfig}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Maximize2 className="h-3.5 w-3.5 text-brass shrink-0" />
              {suite.sizeSqFt} sq.ft
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sun className="h-3.5 w-3.5 text-brass shrink-0" />
              {suite.balconyNote}
            </span>
          </div>

          <p className="text-xs sm:text-sm leading-relaxed text-umber font-light">
            {suite.description}
          </p>

          {/* Compact In-Room Amenities Strip matching Image 3 */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-xs text-obsidian/90">
            <span className="inline-flex items-center gap-1.5">
              <Wind className="h-3.5 w-3.5 text-deep-sea" />
              AC &amp; Fan
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Wifi className="h-3.5 w-3.5 text-deep-sea" />
              Free Wi-Fi
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Tv className="h-3.5 w-3.5 text-deep-sea" />
              LED TV
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Droplets className="h-3.5 w-3.5 text-deep-sea" />
              Hot Water
            </span>
          </div>
        </div>

        {/* Bottom Price + Dual Action Bar matching Image 3 */}
        <div className="pt-4 border-t border-obsidian/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="rounded-lg bg-ivory border border-obsidian/12 px-3.5 py-2 shrink-0">
            <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-driftwood">
              Direct Tariff From
            </span>
            <div className="flex items-baseline gap-1">
              <span className="font-serif text-2xl font-semibold text-deep-sea leading-none">
                ₹{suite.directRateFrom.toLocaleString("en-IN")}
              </span>
              <span className="text-xs text-driftwood">/ night</span>
            </div>
          </div>

          <div className="flex flex-col xs:flex-row sm:flex-row items-stretch sm:items-center gap-2.5 flex-1 sm:flex-initial justify-end">
            <button
              type="button"
              onClick={() => onReserve(suite.id)}
              className="native-tap inline-flex items-center justify-center gap-2 rounded-lg bg-deep-sea hover:bg-midnight px-5 py-3 text-xs font-semibold tracking-wide text-alabaster transition-colors shadow-sm"
            >
              <span>Book This Room</span>
              <ArrowRight className="h-3.5 w-3.5 text-brass" />
            </button>

            <a
              href={suiteWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="native-tap inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-wa hover:bg-[#16663a] px-4 py-3 text-xs font-semibold tracking-wide text-white transition-colors shadow-sm"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
              <span>Enquire on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
