"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BedDouble, ChevronLeft, ChevronRight, Users } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { SUITES } from "@/lib/hotel-data";
import { useBooking } from "@/components/booking/BookingContext";
import { EditorialReveal } from "@/components/motion/EditorialReveal";
import { Reveal } from "@/components/motion/Reveal";
import { SAND_BLUR_DATA_URL } from "@/lib/blur-placeholder";

const AUTO_SLIDE_MS = 3500;

const CURATED_CARD_IMAGES: Record<string, { src: string; alt: string }> = {
  "coastal-deluxe-king": {
    src: "/images/curated/coastal-deluxe-king.jpg",
    alt: "Coastal Deluxe King Room with espresso tufted headboard, recessed ceiling spotlights, speckled granite floor, loveseat, vanity mirror, and sliding balcony doors",
  },
  "coastal-verandah": {
    src: "/images/curated/partial-sea-view-balcony.jpg",
    alt: "Partial Sea-View Balcony Room with stepped woodwork headboard, cool marble floor, loveseat corner, and open balcony overlooking Puri Golden Beach and Bay of Bengal",
  },
  "teak-triple-family": {
    src: "/images/curated/teak-ceiling-triple-family.jpg",
    alt: "Teak Ceiling Triple Family Room with one full King bed, one separate single bed, sculpted teak cove-lit ceiling, and sunlit coastal window",
  },
};

export function SuitesSection() {
  const { openBooking, buildRoomWhatsAppUrl } = useBooking();

  // Feature 3 balanced signature room categories on homepage grid (image-led)
  const featuredRooms = [SUITES[1], SUITES[0], SUITES[4]];

  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const pauseTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const scrollToCard = useCallback((index: number) => {
    const track = scrollTrackRef.current;
    if (!track) return;
    const card = track.children[index] as HTMLElement | undefined;
    const firstCard = track.children[0] as HTMLElement | undefined;
    if (!card || !firstCard) return;
    track.scrollTo({
      left: card.offsetLeft - firstCard.offsetLeft,
      behavior: "smooth",
    });
    setActiveSlide(index);
  }, []);

  const pauseTemporarily = useCallback((resumeAfterMs = 4500) => {
    setIsPaused(true);
    if (pauseTimeoutRef.current) clearTimeout(pauseTimeoutRef.current);
    pauseTimeoutRef.current = setTimeout(() => {
      setIsPaused(false);
    }, resumeAfterMs);
  }, []);

  // Auto-advance cards smoothly left-to-right on mobile/tablet viewports (< lg)
  useEffect(() => {
    if (isPaused) return;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const timer = window.setInterval(() => {
      if (window.innerWidth >= 1024) return;
      setActiveSlide((prev) => {
        const next = (prev + 1) % featuredRooms.length;
        const track = scrollTrackRef.current;
        const card = track?.children[next] as HTMLElement | undefined;
        const firstCard = track?.children[0] as HTMLElement | undefined;
        if (track && card && firstCard) {
          track.scrollTo({
            left: card.offsetLeft - firstCard.offsetLeft,
            behavior: "smooth",
          });
        }
        return next;
      });
    }, AUTO_SLIDE_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, featuredRooms.length]);

  useEffect(() => {
    return () => {
      if (pauseTimeoutRef.current) clearTimeout(pauseTimeoutRef.current);
    };
  }, []);

  const handleTrackScroll = () => {
    const track = scrollTrackRef.current;
    const firstCard = track?.children[0] as HTMLElement | undefined;
    if (!track || !firstCard || window.innerWidth >= 1024) return;
    const scrollLeft = track.scrollLeft;
    let closestIdx = 0;
    let minDistance = Number.POSITIVE_INFINITY;
    Array.from(track.children).forEach((child, idx) => {
      const el = child as HTMLElement;
      const dist = Math.abs(el.offsetLeft - firstCard.offsetLeft - scrollLeft);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = idx;
      }
    });
    setActiveSlide(closestIdx);
  };

  return (
    <section
      id="rooms"
      className="relative bg-sand/75 py-14 sm:py-20 lg:py-24 border-b border-obsidian/8 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Header Row (alternate direction: right -> left) */}
        <Reveal
          direction="right"
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-7 sm:mb-10"
        >
          <div>
            <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-terracotta mb-1.5 sm:mb-2">
              Curated Accommodation
            </p>
            <h2 className="font-serif text-[clamp(1.95rem,3.8vw,3.1rem)] font-medium leading-[1.08] text-obsidian">
              <EditorialReveal>Our Rooms &amp; Suites</EditorialReveal>
            </h2>
          </div>

          <Link
            href="/rooms"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-deep-sea hover:text-terracotta transition-colors self-start sm:self-end"
          >
            <span>View All Rooms</span>
            <ArrowRight className="h-4 w-4 text-brass" />
          </Link>
        </Reveal>

        {/* Desktop 3-Column Grid + Mobile Auto-Advancing Left-to-Right Horizontal Carousel */}
        <div
          ref={scrollTrackRef}
          onScroll={handleTrackScroll}
          onTouchStart={() => pauseTemporarily(6000)}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="flex lg:grid lg:grid-cols-3 gap-4 sm:gap-5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar pb-2 lg:pb-0"
        >
          {featuredRooms.map((room, idx) => {
            const cardImage = CURATED_CARD_IMAGES[room.id] ?? room.gallery[0];
            return (
            <Reveal
              key={room.id}
              direction="up"
              delay={idx * 0.1}
              className="w-[86vw] max-w-[360px] lg:w-auto lg:max-w-none shrink-0 snap-start flex"
            >
            <article
              className="group w-full rounded-xl bg-alabaster border border-obsidian/10 overflow-hidden shadow-[0_12px_32px_-16px_rgba(16,45,47,0.16)] hover:shadow-[0_20px_44px_-14px_rgba(16,45,47,0.26)] transition-shadow duration-500 flex flex-col justify-between"
            >
              <div>
                {/* Clean Image Frame (Blur placeholder + hover zoom) */}
                <Link
                  href="/rooms"
                  className="relative block aspect-[4/3] w-full overflow-hidden bg-sand"
                >
                  <Image
                    src={cardImage.src}
                    alt={cardImage.alt}
                    fill
                    placeholder="blur"
                    blurDataURL={SAND_BLUR_DATA_URL}
                    sizes="(max-width: 1024px) 86vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                </Link>

                {/* Room Details */}
                <div className="p-4 sm:p-6 space-y-2">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-terracotta font-semibold line-clamp-2">
                    {room.tagline}
                  </p>

                  <h3 className="font-serif text-[1.45rem] sm:text-2xl font-medium text-obsidian leading-tight">
                    <Link
                      href="/rooms"
                      className="hover:text-deep-sea transition-colors"
                    >
                      {room.name}
                    </Link>
                  </h3>

                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-umber pt-0.5">
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-brass shrink-0" />
                      {room.maxOccupancy} Guests
                    </span>
                    <span aria-hidden="true" className="text-obsidian/25">
                      |
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <BedDouble className="h-3.5 w-3.5 text-brass shrink-0" />
                      {room.bedConfig}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-umber/90 font-light line-clamp-2 pt-0.5 leading-relaxed">
                    {room.description}
                  </p>
                </div>
              </div>

              {/* Action Row matching Image 3 */}
              <div className="px-4 sm:px-6 pb-4 sm:pb-5 pt-3 border-t border-obsidian/8 flex items-center justify-between gap-2.5">
                <button
                  type="button"
                  onClick={() => openBooking(room.id)}
                  className="native-tap flex-1 inline-flex items-center justify-between rounded-lg bg-ivory hover:bg-sand border border-obsidian/12 px-3 sm:px-3.5 py-2.5 text-left transition-colors"
                >
                  <div>
                    <span className="block text-[10px] font-mono uppercase tracking-[0.14em] text-driftwood">
                      Direct from
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-obsidian whitespace-nowrap">
                      ₹{room.directRateFrom.toLocaleString("en-IN")} / night
                    </span>
                  </div>
                  <span className="h-7 w-7 rounded-full bg-brass flex items-center justify-center text-midnight shrink-0">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </button>

                <a
                  href={buildRoomWhatsAppUrl(room.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Enquire on WhatsApp for ${room.name}`}
                  className="native-tap h-11 w-11 rounded-lg bg-emerald-wa hover:bg-[#16663a] flex items-center justify-center text-white transition-colors shrink-0"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                </a>
              </div>
            </article>
            </Reveal>
            );
          })}
        </div>

        {/* Mobile Carousel Indicators & Manual Prev/Next Controls (< lg) */}
        <div className="mt-4 flex lg:hidden items-center justify-between gap-4 pr-14 sm:pr-0">
          <div className="flex items-center gap-2" role="tablist" aria-label="Featured rooms carousel">
            {featuredRooms.map((room, idx) => {
              const active = idx === activeSlide;
              return (
                <button
                  key={room.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Show ${room.name}`}
                  onClick={() => {
                    pauseTemporarily();
                    scrollToCard(idx);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    active ? "w-7 bg-deep-sea" : "w-2 bg-obsidian/20 hover:bg-obsidian/40"
                  }`}
                />
              );
            })}
            <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.16em] text-driftwood">
              0{activeSlide + 1} / 0{featuredRooms.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous featured room"
              onClick={() => {
                pauseTemporarily();
                scrollToCard(
                  (activeSlide - 1 + featuredRooms.length) % featuredRooms.length
                );
              }}
              className="native-tap h-8 w-8 rounded-full border border-obsidian/15 bg-alabaster flex items-center justify-center text-obsidian"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next featured room"
              onClick={() => {
                pauseTemporarily();
                scrollToCard((activeSlide + 1) % featuredRooms.length);
              }}
              className="native-tap h-8 w-8 rounded-full border border-obsidian/15 bg-alabaster flex items-center justify-center text-obsidian"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-obsidian/10">
          <p className="text-xs sm:text-sm text-umber leading-relaxed">
            Explore all 8 room categories—including Sea-View Verandahs and
            4-Bed Family Palace Suites—with unedited room photos.
          </p>
          <Link
            href="/rooms"
            className="native-tap self-start sm:self-auto inline-flex items-center gap-2 rounded-lg bg-deep-sea hover:bg-midnight px-5 py-2.5 text-xs font-semibold tracking-wide text-alabaster transition-colors shrink-0"
          >
            <span>Inspect All 8 Rooms</span>
            <ArrowRight className="h-3.5 w-3.5 text-brass" />
          </Link>
        </div>
      </div>
    </section>
  );
}
