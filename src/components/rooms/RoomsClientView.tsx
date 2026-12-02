"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BedDouble,
  CalendarCheck,
  Car,
  ChevronLeft,
  ChevronRight,
  Droplets,
  HeartHandshake,
  PhoneCall,
  Sparkles,
  Sun,
  Tv,
  Wind,
  X,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import {
  HOTEL_BRAND,
  ROOM_POLICIES,
  ROOMS_FAQS,
  SUITES,
  type RoomFilterTag,
} from "@/lib/hotel-data";
import { GMB_CATEGORY_COUNTS } from "@/lib/gmb-gallery-manifest";
import { MIDNIGHT_BLUR_DATA_URL, SAND_BLUR_DATA_URL } from "@/lib/blur-placeholder";
import { EditorialReveal } from "@/components/motion/EditorialReveal";
import { HeroParallax } from "@/components/motion/HeroParallax";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { BookingWidget } from "@/components/booking/BookingWidget";
import { useBooking } from "@/components/booking/BookingContext";
import { HotelCtaBanner } from "@/components/layout/HotelCtaBanner";
import { AnswerFirstFaq } from "@/components/seo/AnswerFirstFaq";
import {
  RoomShowcaseCard,
  type RoomLightboxPhoto,
} from "@/components/rooms/RoomShowcaseCard";

type RoomFilterId = "all" | RoomFilterTag;

const ROOM_FILTERS: Array<{ id: RoomFilterId; label: string }> = [
  { id: "all", label: "All Rooms" },
  { id: "couples", label: "Deluxe & Couples" },
  { id: "sea-balcony", label: "Sea-View & Balcony" },
  { id: "family", label: "Family & Multi-Bed" },
];

const INCLUDED_IN_EVERY_ROOM = [
  {
    icon: Wind,
    title: "AC & Ceiling Fan",
    detail: "Whisper-quiet air conditioning paired with ceiling fan breeze.",
  },
  {
    icon: Sun,
    title: "Balcony or Natural Light",
    detail: "Sit-out verandahs or wide windows welcoming coastal daylight.",
  },
  {
    icon: Tv,
    title: "LED TV & Free Wi-Fi",
    detail: "Wall-mounted flat-screen TV and complimentary hotel Wi-Fi.",
  },
  {
    icon: HeartHandshake,
    title: "Lift Access to All Floors",
    detail: "Step-free elevator access ideal for elders and heavy luggage.",
  },
  {
    icon: Droplets,
    title: "24×7 Hot & Cold Water",
    detail: "Private attached bathroom with geyser supply for dawn darshan.",
  },
  {
    icon: PhoneCall,
    title: "Intercom & Room Service",
    detail: "Direct reception desk intercom and warm hot-meal delivery.",
  },
  {
    icon: Sparkles,
    title: "Fresh Linens & Towels",
    detail: "Daily housekeeping with crisp cotton sheets and bath towels.",
  },
  {
    icon: Car,
    title: "On-Site Car Parking",
    detail: "Secure courtyard parking and full generator backup.",
  },
];

export function RoomsClientView() {
  const { openBooking } = useBooking();
  const [activeFilter, setActiveFilter] = useState<RoomFilterId>("all");
  const [lightboxPhotos, setLightboxPhotos] = useState<RoomLightboxPhoto[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleSuites = useMemo(() => {
    if (activeFilter === "all") return SUITES;
    return SUITES.filter((s) => s.filterTags.includes(activeFilter));
  }, [activeFilter]);

  const handleOpenLightbox = (
    photos: RoomLightboxPhoto[],
    startIndex: number
  ) => {
    setLightboxPhotos(photos);
    setLightboxIndex(startIndex);
  };

  useEffect(() => {
    if (lightboxIndex === null || lightboxPhotos.length === 0) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((i) =>
          i === null ? 0 : (i + 1) % lightboxPhotos.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((i) =>
          i === null
            ? 0
            : (i - 1 + lightboxPhotos.length) % lightboxPhotos.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, lightboxPhotos.length]);

  const activeLightboxPhoto =
    lightboxIndex !== null && lightboxPhotos[lightboxIndex]
      ? lightboxPhotos[lightboxIndex]
      : null;

  return (
    <>
      {/* 1. Compact Midnight Teal Hero: Clean 16:10 Mobile Room Showcase (< md), Full Bleed Desktop Backdrop (md+) */}
      <section className="relative bg-ivory">
        <div className="relative bg-midnight text-alabaster flex flex-col md:flex-row md:items-end md:min-h-[72svh] lg:min-h-[76svh] md:pt-36 md:pb-16 lg:pb-20 overflow-hidden">
          <HeroParallax
            className="relative mt-16 aspect-[16/10] w-full shrink-0 md:mt-0 md:aspect-auto md:absolute md:inset-0 pointer-events-none overflow-hidden"
          >
            <Image
              src="/images/rooms/hero-rooms-luxury.jpg"
              alt="Coastal Deluxe Suite with espresso tufted headboard and sea-view balcony at Shakuntala Palace Puri"
              fill
              priority
              placeholder="blur"
              blurDataURL={MIDNIGHT_BLUR_DATA_URL}
              quality={95}
              sizes="100vw"
              className="object-cover object-center"
            />
            {/* Mobile bottom lip blend smoothly anchoring image to midnight editorial stage */}
            <div
              aria-hidden="true"
              className="md:hidden absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-midnight via-midnight/45 to-transparent pointer-events-none z-[1]"
            />
          </HeroParallax>

          {/* Targeted Desktop Left Scrim & Bottom Vignette: keeps headline legible while right suite & balcony stay bright and crisp */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute inset-0 bg-gradient-to-r from-midnight/85 via-midnight/45 via-42% to-transparent pointer-events-none z-[1]"
          />
          <div
            aria-hidden="true"
            className="hidden md:block absolute inset-0 bg-gradient-to-t from-midnight/50 via-transparent to-midnight/25 pointer-events-none z-[1]"
          />

          <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-10 pt-3 pb-16 sm:pt-4 sm:pb-20 md:py-0">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-[0.16em] text-ivory/85 mb-2.5 sm:mb-3"
            >
              <Link href="/" className="hover:text-brass transition-colors">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-brass">Rooms</span>
            </nav>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6">
              <div className="max-w-lg">
                <h1 className="font-serif text-[clamp(1.95rem,3.5vw,3.15rem)] font-medium leading-[1.08] text-alabaster drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]">
                  <EditorialReveal immediate>
                    Rooms &amp; Suites
                  </EditorialReveal>
                </h1>
                <p className="mt-2 sm:mt-2.5 text-sm sm:text-[15px] leading-relaxed text-ivory/90 font-normal max-w-md drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)]">
                  {SUITES.length} curated coastal room categories near Golden
                  Beach and Shree Jagannath Temple.
                </p>
              </div>

              <a
                href="#compare-rooms"
                className="native-tap w-full sm:w-auto self-start lg:self-end inline-flex items-center justify-center gap-2 rounded-lg bg-midnight/65 backdrop-blur-md hover:bg-midnight/85 border border-alabaster/30 px-4 py-3 sm:py-2.5 text-xs font-medium text-alabaster transition-colors shrink-0 shadow-md"
              >
                <BedDouble className="h-4 w-4 text-brass" />
                <span>Compare All {SUITES.length} Rooms</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* 2. Anchored Stacked Booking Bar (Mobile & Tablet; desktop uses fixed bottom bar) */}
        <div className="lg:hidden relative z-20 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 -mt-10 pb-4">
          <BookingWidget />
        </div>
      </section>

      {/* 3. Category Filter Strip matching Image 3 */}
      <div className="sticky top-16 md:top-[72px] z-30 bg-ivory/95 backdrop-blur-md border-b border-obsidian/10">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Filter rooms by category"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0"
          >
            {ROOM_FILTERS.map((filter) => {
              const active = filter.id === activeFilter;
              const count =
                filter.id === "all"
                  ? SUITES.length
                  : SUITES.filter((s) =>
                      s.filterTags.includes(filter.id as RoomFilterTag)
                    ).length;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`native-tap shrink-0 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    active
                      ? "bg-brass text-midnight shadow-sm"
                      : "bg-alabaster text-obsidian border border-obsidian/12 hover:bg-sand"
                  }`}
                >
                  <span>{filter.label}</span>
                  <span
                    className={`font-mono text-[10px] ${
                      active ? "text-midnight" : "text-umber"
                    }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="text-xs font-mono text-driftwood shrink-0">
            Showing {visibleSuites.length} of {SUITES.length} rooms ·{" "}
            {GMB_CATEGORY_COUNTS.rooms} real photos
          </div>
        </div>
      </div>

      {/* 4. Image-Led Horizontal Room Showcase Cards (alternating left/right) */}
      <section className="bg-ivory py-12 sm:py-16 overflow-x-clip">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 space-y-6">
          <h2 className="sr-only">Available Room Categories</h2>
          {visibleSuites.map((suite, idx) => (
            <Reveal
              key={suite.id}
              direction={idx % 2 === 0 ? "left" : "right"}
              distance={24}
            >
              <RoomShowcaseCard
                suite={suite}
                reversed={idx % 2 === 1}
                onOpenLightbox={handleOpenLightbox}
                onReserve={openBooking}
              />
            </Reveal>
          ))}
        </div>
      </section>

      {/* 5. Deep Ocean In-Room Facilities Band */}
      <section className="bg-deep-sea text-alabaster py-14 sm:py-16 border-y border-alabaster/10 overflow-x-clip">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 space-y-8">
          <Reveal direction="left" className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brass">
                Included Across All Categories
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-alabaster mt-1">
                Every Room Comfort &amp; Facility
              </h2>
            </div>

            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-brass hover:text-sand transition-colors"
            >
              <span>Explore All Services</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>

          <RevealGroup
            stagger={0.07}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5"
          >
            {INCLUDED_IN_EVERY_ROOM.map((item) => {
              const Icon = item.icon;
              return (
                <RevealItem key={item.title} direction="up" className="h-full">
                  <div className="h-full rounded-xl border border-alabaster/12 bg-midnight/60 p-4 flex items-start gap-3">
                    <Icon className="h-5 w-5 text-brass shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-alabaster">
                        {item.title}
                      </p>
                      <p className="text-xs text-ivory/72 mt-1 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </section>

      {/* 6. Comparison Ledger & Verified Stay Policies */}
      <section
        id="compare-rooms"
        className="bg-sand/65 py-14 sm:py-20 border-b border-obsidian/8 overflow-x-clip"
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 space-y-10">
          <Reveal direction="right" className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-terracotta mb-1.5">
                Quick Comparison
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-obsidian">
                Tariffs, Bedding &amp; Stay Policies
              </h2>
            </div>
            <p className="text-xs font-mono text-umber uppercase tracking-[0.12em]">
              Zero OTA commissions on direct booking
            </p>
          </Reveal>

          {/* Mobile Stacked Comparison Cards (< md): Every spec & tariff visible without horizontal cutoff */}
          <div className="md:hidden space-y-3.5">
            {SUITES.map((s) => (
              <div
                key={s.id}
                className="rounded-xl bg-alabaster border border-obsidian/10 p-4 shadow-sm space-y-3"
              >
                <div className="flex items-start justify-between gap-3 border-b border-obsidian/8 pb-3">
                  <div className="min-w-0">
                    <span className="inline-block font-mono text-[10px] uppercase tracking-[0.14em] text-terracotta font-semibold">
                      {s.badge}
                    </span>
                    <a
                      href={`#${s.id}`}
                      className="block font-serif text-xl font-medium text-obsidian leading-snug mt-0.5 hover:text-deep-sea"
                    >
                      {s.name}
                    </a>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-driftwood">
                      Direct From
                    </span>
                    <span className="font-mono text-base font-semibold text-deep-sea">
                      ₹{s.directRateFrom.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-lg bg-ivory/75 px-3 py-2 border border-obsidian/8">
                    <span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-driftwood">
                      Area
                    </span>
                    <span className="font-mono font-medium text-obsidian mt-0.5 block">
                      {s.sizeSqFt} sq.ft
                    </span>
                  </div>
                  <div className="rounded-lg bg-ivory/75 px-3 py-2 border border-obsidian/8">
                    <span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-driftwood">
                      Capacity
                    </span>
                    <span className="font-mono font-medium text-obsidian mt-0.5 block">
                      Max {s.maxOccupancy} Guests
                    </span>
                  </div>
                  <div className="col-span-2 rounded-lg bg-ivory/75 px-3 py-2 border border-obsidian/8">
                    <span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-driftwood">
                      Bedding Setup
                    </span>
                    <span className="font-medium text-umber mt-0.5 block">
                      {s.bedConfig}
                    </span>
                  </div>
                  <div className="col-span-2 rounded-lg bg-ivory/75 px-3 py-2 border border-obsidian/8">
                    <span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-driftwood">
                      Balcony / View
                    </span>
                    <span className="font-medium text-umber mt-0.5 block">
                      {s.balconyNote}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => openBooking(s.id)}
                  className="native-tap w-full inline-flex items-center justify-center gap-2 rounded-lg bg-deep-sea hover:bg-midnight px-4 py-2.5 text-xs font-semibold text-alabaster transition-colors"
                >
                  <span>Book {s.name}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-brass shrink-0" />
                </button>
              </div>
            ))}
          </div>

          {/* Desktop & Tablet Comparison Table (md+) */}
          <div className="hidden md:block overflow-x-auto rounded-xl bg-alabaster border border-obsidian/10 shadow-sm">
            <table className="w-full min-w-[740px] text-left text-sm">
              <thead className="border-b border-obsidian/10 bg-ivory font-mono text-[11px] uppercase tracking-[0.16em] text-driftwood">
                <tr>
                  <th className="p-4">Room Category</th>
                  <th className="p-4">Area</th>
                  <th className="p-4">Bedding Setup</th>
                  <th className="p-4">Balcony / View</th>
                  <th className="p-4">Capacity</th>
                  <th className="p-4">Direct From</th>
                  <th className="p-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-obsidian/8">
                {SUITES.map((s) => (
                  <tr
                    key={s.id}
                    className="hover:bg-ivory/65 transition-colors"
                  >
                    <td className="p-4">
                      <a
                        href={`#${s.id}`}
                        className="font-serif text-lg text-obsidian font-medium hover:text-deep-sea transition-colors block"
                      >
                        {s.name}
                      </a>
                      <span className="inline-block mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-terracotta">
                        {s.badge}
                      </span>
                    </td>
                    <td className="p-4 font-mono text-xs text-obsidian">
                      {s.sizeSqFt} sq.ft
                    </td>
                    <td className="p-4 text-xs sm:text-sm text-umber">
                      {s.bedConfig}
                    </td>
                    <td className="p-4 text-xs sm:text-sm text-umber">
                      {s.balconyNote}
                    </td>
                    <td className="p-4 font-mono text-xs text-obsidian">
                      Max {s.maxOccupancy}
                    </td>
                    <td className="p-4 font-mono font-semibold text-deep-sea">
                      ₹{s.directRateFrom.toLocaleString("en-IN")}
                    </td>
                    <td className="p-4 text-right">
                      <button
                        type="button"
                        onClick={() => openBooking(s.id)}
                        className="native-tap inline-flex items-center gap-1.5 rounded-lg bg-deep-sea hover:bg-midnight px-3.5 py-2 text-xs font-semibold text-alabaster transition-colors"
                      >
                        <span>Book</span>
                        <ArrowRight className="h-3.5 w-3.5 text-brass" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div
            id="policies"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5"
          >
            {ROOM_POLICIES.map((pol) => (
              <div
                key={pol.label}
                className="rounded-xl bg-alabaster p-4 border border-obsidian/10"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-terracotta">
                  {pol.label}
                </p>
                <p className="mt-1.5 text-xs sm:text-sm font-medium text-obsidian leading-snug">
                  {pol.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AnswerFirstFaq
        eyebrow="Room & Tariff Questions"
        title="Frequently Asked Questions About Our Rooms"
        subtitle="Clear answers on sea-view balconies, triple & four-bed family rooms, elevator access, and included in-room amenities."
        faqs={ROOMS_FAQS}
        background="sand"
        relatedHref="/services"
        relatedLabel="Explore Concierge & Transfers"
      />

      <HotelCtaBanner
        eyebrow="Custom Family Arrangements?"
        title="Ask for adjacent balcony rooms or group tariffs in Puri."
        whatsappText="Namaste Shakuntala Palace Puri! I am looking at your 6 Room Categories and would like to reserve rooms for my upcoming Puri trip."
      />

      {/* 7. Room-Aware Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxPhoto && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[100] bg-midnight/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`Enlarged photograph of ${activeLightboxPhoto.title}`}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl flex items-center justify-between text-alabaster mb-3"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-brass">
                  {activeLightboxPhoto.sourceLabel}
                </p>
                <p className="text-xs text-ivory/80">
                  {lightboxIndex + 1} / {lightboxPhotos.length}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="native-tap h-10 w-10 rounded-full bg-alabaster/10 hover:bg-alabaster/20 flex items-center justify-center"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl aspect-[16/10] max-h-[70svh] rounded-xl overflow-hidden bg-obsidian"
            >
              <Image
                src={activeLightboxPhoto.src}
                alt={activeLightboxPhoto.alt}
                fill
                placeholder="blur"
                blurDataURL={SAND_BLUR_DATA_URL}
                sizes="95vw"
                className="object-contain"
              />

              {lightboxPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + lightboxPhotos.length) %
                          lightboxPhotos.length
                      )
                    }
                    aria-label="Previous photograph"
                    className="native-tap absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-alabaster/90 text-obsidian shadow-lg flex items-center justify-center"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex + 1) % lightboxPhotos.length
                      )
                    }
                    aria-label="Next photograph"
                    className="native-tap absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-alabaster/90 text-obsidian shadow-lg flex items-center justify-center"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-alabaster"
            >
              <div>
                <h3 className="font-serif text-lg font-medium text-alabaster">
                  {activeLightboxPhoto.title}
                </h3>
                <p className="text-xs text-ivory/75 max-w-xl">
                  {activeLightboxPhoto.caption}
                </p>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    const sid = activeLightboxPhoto.suiteId;
                    setLightboxIndex(null);
                    openBooking(sid);
                  }}
                  className="native-tap inline-flex items-center gap-1.5 rounded-lg bg-brass hover:bg-[#a88a55] text-midnight px-4 py-2 text-xs font-semibold transition-colors"
                >
                  <CalendarCheck className="h-3.5 w-3.5" />
                  Reserve Room
                </button>
                <a
                  href={`${HOTEL_BRAND.contact.whatsappUrl}?text=${encodeURIComponent(
                    `Namaste Shakuntala Palace Puri! I am viewing "${activeLightboxPhoto.title}" (${activeLightboxPhoto.caption}). Please share tariff & availability.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="native-tap inline-flex items-center gap-1.5 rounded-lg bg-emerald-wa hover:bg-[#16663a] px-4 py-2 text-xs font-semibold text-white transition-colors"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
