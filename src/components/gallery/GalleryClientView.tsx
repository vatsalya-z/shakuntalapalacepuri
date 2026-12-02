"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MIDNIGHT_BLUR_DATA_URL, SAND_BLUR_DATA_URL } from "@/lib/blur-placeholder";
import {
  ArrowUpRight,
  CalendarCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Expand,
  Grid2x2,
  LayoutGrid,
  MapPin,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  HOTEL_BRAND,
  SUITES,
  type GalleryCategory,
  type GalleryItem,
} from "@/lib/hotel-data";
import {
  GMB_CATEGORY_COUNTS,
  GMB_CATEGORY_PHOTOS,
} from "@/lib/gmb-gallery-manifest";
import { EditorialReveal } from "@/components/motion/EditorialReveal";
import { HeroParallax } from "@/components/motion/HeroParallax";
import { Reveal } from "@/components/motion/Reveal";
import { HotelCtaBanner } from "@/components/layout/HotelCtaBanner";
import { useBooking } from "@/components/booking/BookingContext";

const INITIAL_VISIBLE_COUNT = 18;
const LOAD_MORE_STEP = 24;

const EDITORS_PICK_BENTO: GalleryItem[] = [
  {
    id: "bento-sea-balcony",
    src: "/images/rooms/room-26.jpg",
    title: "Partial Sea-View Balcony Opening to Golden Beach",
    caption:
      "Actual balcony view from Shakuntala Palace overlooking Swargadwar and Puri Golden Beach.",
    alt: "Partial Sea-View Balcony Room overlooking Puri Golden Beach",
    category: "rooms",
    tag: "Editor's Pick · Sea View",
    verifiedGmb: true,
  },
  {
    id: "bento-exterior-day",
    src: "/images/gmb/shakuntala-real-2.jpg",
    title: "Daytime Facade & Curved Balconies",
    caption:
      "Verified Google Maps exterior photograph on Gopal Ballabh Road showing English & Odia signage.",
    alt: "Daytime exterior of Hotel Shakuntala Palace Puri",
    category: "exterior",
    tag: "Verified Exterior",
    verifiedGmb: true,
  },
  {
    id: "bento-palace-suite",
    src: "/images/rooms/room-15.jpg",
    title: "Grand Four-Bed Palace Family Suite",
    caption:
      "Two full double beds with sunlit sliding glass balcony for multi-generational families.",
    alt: "Four-Bed Palace Family Suite with twin double beds",
    category: "rooms",
    tag: "4-Bed Family Suite",
    verifiedGmb: true,
  },
  {
    id: "bento-cove-king",
    src: "/images/rooms/room-01.jpg",
    title: "Executive Cove-Lit King Room",
    caption:
      "Renovated contemporary wing featuring vertical padded headboard and warm perimeter cove lighting.",
    alt: "Executive Cove-Lit King Room with padded headboard",
    category: "rooms",
    tag: "Renovated Wing",
    verifiedGmb: true,
  },
  {
    id: "bento-dining",
    src: "/images/food-and-drink/food-01.jpg",
    title: "Fresh Hot Dining Service",
    caption:
      "Verified Google Maps food photograph from guest meals served hot at Shakuntala Palace.",
    alt: "Verified dining and fresh meals at Shakuntala Palace Puri",
    category: "food-and-drink",
    tag: "Food & Dining",
    verifiedGmb: true,
  },
];

export function GalleryClientView() {
  const { openBooking } = useBooking();
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("all");
  const [gridDensity, setGridDensity] = useState<"editorial" | "compact">(
    "editorial"
  );
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_VISIBLE_COUNT);
  const [lightboxPool, setLightboxPool] = useState<GalleryItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const allGalleryItems: GalleryItem[] = useMemo(() => {
    const gmbRooms: GalleryItem[] = GMB_CATEGORY_PHOTOS.rooms.map((p, i) => ({
      id: p.id,
      src: p.src,
      title: `Hotel Room View ${String(i + 1).padStart(2, "0")}`,
      caption:
        "Verified Google Maps photograph of guest room interiors, beds, air conditioning, and attached balcony spaces at Shakuntala Palace Puri.",
      alt: `Shakuntala Palace Puri guest room photograph ${i + 1}`,
      category: "rooms",
      tag: "Rooms · Verified GMB",
      verifiedGmb: true,
    }));

    const gmbExterior: GalleryItem[] = GMB_CATEGORY_PHOTOS.exterior.map(
      (p, i) => ({
        id: p.id,
        src: p.src,
        title: `Property & Exterior ${String(i + 1).padStart(2, "0")}`,
        caption:
          "Verified Google Maps exterior photograph of Shakuntala Palace on Gopal Ballabh Road, Swargadwar, showing balconies, facade, and surroundings.",
        alt: `Shakuntala Palace Puri hotel exterior photograph ${i + 1}`,
        category: "exterior",
        tag: "Exterior · Verified GMB",
        verifiedGmb: true,
      })
    );

    const gmbOwner: GalleryItem[] = GMB_CATEGORY_PHOTOS["by-owner"].map(
      (p, i) => ({
        id: p.id,
        src: p.src,
        title: `Owner Cover View ${String(i + 1).padStart(2, "0")}`,
        caption:
          "Official property cover photograph uploaded by Shakuntala Palace management on Google Maps.",
        alt: `Shakuntala Palace Puri owner uploaded exterior photo ${i + 1}`,
        category: "exterior",
        tag: "By Owner · GMB",
        verifiedGmb: true,
      })
    );

    const gmbFood: GalleryItem[] = GMB_CATEGORY_PHOTOS["food-and-drink"].map(
      (p, i) => ({
        id: p.id,
        src: p.src,
        title: `Dining & Meal Service ${String(i + 1).padStart(2, "0")}`,
        caption:
          "Verified Google Maps food & dining photograph from guest meals at Shakuntala Palace, Puri.",
        alt: `Shakuntala Palace Puri dining and food photograph ${i + 1}`,
        category: "food-and-drink",
        tag: "Food & Drink · GMB",
        verifiedGmb: true,
      })
    );

    const gmbVisitors: GalleryItem[] = [
      ...GMB_CATEGORY_PHOTOS["from-visitors"].map((p, i) => ({
        id: p.id,
        src: p.src,
        title: `Guest Stay Moment ${String(i + 1).padStart(2, "0")}`,
        caption:
          "Verified traveler & family photograph shared on Google Maps by visitors staying at Shakuntala Palace Puri.",
        alt: `Shakuntala Palace Puri visitor stay photo ${i + 1}`,
        category: "visitors" as const,
        tag: "Visitor Photo · GMB",
        verifiedGmb: true,
      })),
      ...GMB_CATEGORY_PHOTOS.general.map((p, i) => ({
        id: p.id,
        src: p.src,
        title: `Property Highlight ${String(i + 1).padStart(2, "0")}`,
        caption:
          "Verified Google Maps gallery photograph showcasing hotel property, surroundings, and coastal location in Puri.",
        alt: `Shakuntala Palace Puri general property photo ${i + 1}`,
        category: "visitors" as const,
        tag: "Property Highlight",
        verifiedGmb: true,
      })),
    ];

    return [
      ...gmbRooms.slice(0, 4),
      ...GALLERY_ITEMS.filter((i) => i.category === "exterior"),
      ...gmbExterior.slice(0, 3),
      ...gmbFood,
      ...GALLERY_ITEMS.filter((i) => i.category === "suites-puri"),
      ...gmbRooms.slice(4),
      ...gmbExterior.slice(3),
      ...gmbOwner,
      ...gmbVisitors,
    ];
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<GalleryCategory, number> = {
      all: allGalleryItems.length,
      rooms: 0,
      exterior: 0,
      "food-and-drink": 0,
      visitors: 0,
      "suites-puri": 0,
    };
    for (const item of allGalleryItems) {
      counts[item.category]++;
    }
    return counts;
  }, [allGalleryItems]);

  const filteredItems = useMemo(() => {
    if (activeCategory === "all") return allGalleryItems;
    return allGalleryItems.filter((item) => item.category === activeCategory);
  }, [activeCategory, allGalleryItems]);

  const visibleItems = filteredItems.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredItems.length - visibleItems.length);

  const activePhoto =
    lightboxIndex !== null ? lightboxPool[lightboxIndex] ?? null : null;

  const openLightboxWithPool = (pool: GalleryItem[], index: number) => {
    setLightboxPool(pool);
    setLightboxIndex(index);
  };

  useEffect(() => {
    if (lightboxIndex === null || lightboxPool.length === 0) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % lightboxPool.length
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + lightboxPool.length) % lightboxPool.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, lightboxPool.length]);

  const handleCategoryChange = (category: GalleryCategory) => {
    setActiveCategory(category);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
    setLightboxIndex(null);
  };

  const totalDownloadedGmb =
    GMB_CATEGORY_COUNTS.rooms +
    GMB_CATEGORY_COUNTS.exterior +
    GMB_CATEGORY_COUNTS["food-and-drink"] +
    GMB_CATEGORY_COUNTS["by-owner"] +
    GMB_CATEGORY_COUNTS["from-visitors"] +
    GMB_CATEGORY_COUNTS.general;

  return (
    <>
      {/* 1. Cinematic Luxury Hero */}
      <section className="relative w-full flex flex-col md:flex-row md:items-end md:min-h-[72svh] lg:min-h-[76svh] bg-midnight text-alabaster md:pt-36 md:pb-16 lg:pb-20 overflow-hidden">
        <HeroParallax className="relative mt-16 aspect-[16/10] w-full shrink-0 md:mt-0 md:aspect-auto md:absolute md:inset-0 pointer-events-none overflow-hidden">
          <div className="relative w-full h-full animate-cinematic-zoom">
            <Image
              src="/images/gallery/hero-gallery-archive.jpg"
              alt="Curated coastal photography exhibition hallway inside Shakuntala Palace Puri featuring framed Golden Beach, temple, and balcony scenes"
              fill
              priority
              placeholder="blur"
              blurDataURL={MIDNIGHT_BLUR_DATA_URL}
              unoptimized
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        </HeroParallax>

        <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-10 pt-4 pb-10 sm:pt-5 sm:pb-12 md:py-0">
          <div className="flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-[0.16em] text-ivory/85 mb-2.5 sm:mb-3">
            <Link href="/" className="hover:text-brass transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-brass">Photo Gallery</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6">
            <div className="max-w-lg">
              <h1 className="font-serif text-[clamp(1.95rem,3.5vw,3.15rem)] font-medium leading-[1.08] text-alabaster drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
                <EditorialReveal immediate>The Visual Archive ·</EditorialReveal>
                <EditorialReveal immediate delay={0.1}>
                  <span className="italic font-normal text-sand">
                    Shakuntala Palace
                  </span>
                </EditorialReveal>
              </h1>
              <p className="mt-2.5 sm:mt-3 text-sm sm:text-[15px] leading-relaxed text-ivory/92 font-normal max-w-md drop-shadow-[0_1px_6px_rgba(0,0,0,0.8)]">
                {totalDownloadedGmb} verified Google Business photographs across
                rooms, sea-view balconies, exteriors, and Puri coastal scenes.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 shrink-0">
              <a
                href={HOTEL_BRAND.gmbUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="native-tap inline-flex items-center justify-center gap-2 rounded-full bg-alabaster/12 hover:bg-alabaster/20 backdrop-blur-md border border-alabaster/25 px-5 py-3 text-xs font-mono uppercase tracking-[0.16em] text-alabaster transition-colors"
              >
                <MapPin className="h-3.5 w-3.5 text-brass" />
                <span>Google Maps Photos</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={`${HOTEL_BRAND.contact.whatsappUrl}?text=${encodeURIComponent(
                  "Namaste Shakuntala Palace Puri! I am browsing your Visual Archive and would like a live WhatsApp room video tour."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="native-tap inline-flex items-center justify-center gap-2 rounded-full bg-emerald-wa hover:bg-[#16663a] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors shadow-lg"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Live Room Video</span>
              </a>
            </div>
          </div>

          {/* Metrics Row */}
          <div className="mt-8 sm:mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl border-t border-alabaster/15 pt-5 sm:pt-6">
            <div>
              <p className="font-serif text-2xl sm:text-3xl text-sand">
                {totalDownloadedGmb}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ivory/65 mt-0.5">
                Verified Photos
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl sm:text-3xl text-brass">
                {GMB_CATEGORY_COUNTS.rooms}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ivory/65 mt-0.5">
                Real Rooms
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl sm:text-3xl text-alabaster">
                {GMB_CATEGORY_COUNTS.exterior + GMB_CATEGORY_COUNTS["by-owner"]}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ivory/65 mt-0.5">
                Exterior &amp; Owner
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl sm:text-3xl text-sand">
                {SUITES.length} Types
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ivory/65 mt-0.5">
                Room Categories
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Editor's Pick Asymmetric 5-Photo Spotlight Bento */}
      <section className="bg-sand py-14 sm:py-18 border-b border-obsidian/10 overflow-x-clip">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <Reveal
            direction="left"
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8"
          >
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="h-[1px] w-8 bg-brass" aria-hidden="true" />
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-terracotta">
                  Curator&apos;s Highlights
                </p>
              </div>
              <h2 className="font-serif text-[clamp(1.85rem,3.4vw,2.8rem)] font-normal leading-[1.08] text-obsidian">
                Signature Views of Shakuntala Palace
              </h2>
            </div>

            <Link
              href="/rooms"
              className="native-tap self-start sm:self-end inline-flex items-center gap-2 rounded-full bg-alabaster px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-obsidian hairline-border hover:bg-ivory transition-colors"
            >
              Inspect 6 Room Categories
              <ArrowUpRight className="h-3.5 w-3.5 text-terracotta" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-5">
            {EDITORS_PICK_BENTO.map((tile, idx) => {
              const isHeroTile = idx === 0;
              return (
                <motion.button
                  key={tile.id}
                  type="button"
                  onClick={() => openLightboxWithPool(EDITORS_PICK_BENTO, idx)}
                  aria-label={`View ${tile.title} in full screen`}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1, y: 0, scale: 1 }
                      : { opacity: 0, y: 20, scale: 0.97 }
                  }
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.55,
                    delay: prefersReducedMotion ? 0 : idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`group relative overflow-hidden rounded-2xl sm:rounded-3xl bg-obsidian text-left hairline-border shadow-md hover:shadow-[0_24px_48px_-16px_rgba(16,45,47,0.34)] transition-shadow duration-500 will-change-[transform,opacity] ${
                    isHeroTile
                      ? "col-span-2 lg:col-span-6 lg:row-span-2 aspect-[16/10] lg:aspect-auto min-h-[220px] sm:min-h-[280px] lg:min-h-[440px]"
                      : "col-span-1 lg:col-span-3 aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={tile.src}
                    alt={tile.alt}
                    fill
                    placeholder="blur"
                    blurDataURL={SAND_BLUR_DATA_URL}
                    sizes={
                      isHeroTile
                        ? "(max-width: 1024px) 100vw, 50vw"
                        : "(max-width: 1024px) 50vw, 25vw"
                    }
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/15 to-obsidian/20 opacity-90 group-hover:opacity-75 transition-opacity"
                  />
                  <span className="absolute top-2.5 left-2.5 sm:top-3.5 sm:left-3.5 inline-flex items-center gap-1 rounded-full bg-midnight/85 backdrop-blur-sm border border-brass/35 px-2.5 py-1 text-[9px] sm:text-[10px] font-mono font-medium uppercase tracking-[0.14em] text-brass max-w-[calc(100%-3.5rem)] truncate">
                    <Sparkles className="h-2.5 w-2.5 shrink-0" />
                    <span className="truncate">{tile.tag}</span>
                  </span>
                  <span className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 h-7 w-7 sm:h-8 sm:w-8 rounded-full bg-alabaster/90 text-obsidian flex items-center justify-center opacity-90 group-hover:opacity-100 transition-opacity">
                    <Expand className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  </span>
                  <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4">
                    <h3
                      className={`font-serif font-normal text-alabaster leading-snug ${
                        isHeroTile ? "text-xl sm:text-3xl" : "text-sm sm:text-lg"
                      }`}
                    >
                      {tile.title}
                    </h3>
                    {isHeroTile && (
                      <p className="mt-1.5 text-xs sm:text-sm text-ivory/80 font-light line-clamp-2 max-w-md">
                        {tile.caption}
                      </p>
                    )}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Sticky Filter + Layout Switcher Bar */}
      <div className="sticky top-16 md:top-[72px] z-30 bg-ivory/95 backdrop-blur-md border-b border-obsidian/10">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
          <div
            role="tablist"
            aria-label="Filter gallery photographs by category"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 lg:mx-0 lg:px-0 lg:pb-0 lg:flex-wrap"
          >
            {GALLERY_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              const count = categoryCounts[cat.id];

              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`native-tap relative shrink-0 rounded-full px-4 py-2 text-xs font-medium tracking-[0.12em] uppercase transition-colors ${
                    isActive
                      ? "text-alabaster"
                      : "bg-sand/80 text-umber hover:text-obsidian hairline-border"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="galleryCategoryPill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-deep-sea"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-2">
                    <span>{cat.label}</span>
                    <span
                      className={`font-mono text-[10px] ${
                        isActive ? "text-brass" : "text-driftwood"
                      }`}
                    >
                      {count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between lg:justify-end gap-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-driftwood">
              {visibleItems.length} of {filteredItems.length}
            </span>

            {/* Grid View Switcher (Mobile 1x/2x + Desktop 3x/4x) */}
            <div
              role="group"
              aria-label="Gallery grid density"
              className="inline-flex items-center rounded-full bg-sand p-1 hairline-border"
            >
              <button
                type="button"
                onClick={() => setGridDensity("editorial")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-mono uppercase tracking-[0.14em] transition-colors ${
                  gridDensity === "editorial"
                    ? "bg-deep-sea text-alabaster shadow-sm"
                    : "text-umber hover:text-obsidian"
                }`}
              >
                <LayoutGrid className="h-3 w-3" />
                <span>Editorial</span>
              </button>
              <button
                type="button"
                onClick={() => setGridDensity("compact")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-mono uppercase tracking-[0.14em] transition-colors ${
                  gridDensity === "compact"
                    ? "bg-deep-sea text-alabaster shadow-sm"
                    : "text-umber hover:text-obsidian"
                }`}
              >
                <Grid2x2 className="h-3 w-3" />
                <span className="sm:hidden">2× Grid</span>
                <span className="hidden sm:inline">Wall 4×</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Full-Bleed Museum Photography Wall */}
      <section className="bg-ivory coastal-grain py-10 sm:py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div
            className={`grid gap-3 sm:gap-5 ${
              gridDensity === "compact"
                ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"
                : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            {visibleItems.map((item, idx) => {
              const isWide =
                gridDensity === "editorial" &&
                activeCategory === "all" &&
                idx === 0;

              return (
                <motion.div
                  key={item.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1, y: 0, scale: 1 }
                      : { opacity: 0, y: 20, scale: 0.97 }
                  }
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.5,
                    delay: prefersReducedMotion ? 0 : (idx % 6) * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={() => openLightboxWithPool(filteredItems, idx)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openLightboxWithPool(filteredItems, idx);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspect ${item.title} in full screen`}
                  className={`group relative overflow-hidden rounded-2xl sm:rounded-3xl bg-obsidian cursor-pointer hairline-border shadow-[0_14px_38px_-16px_rgba(27,23,20,0.22)] hover:shadow-[0_24px_48px_-16px_rgba(16,45,47,0.34)] transition-shadow duration-500 will-change-[transform,opacity] focus:outline-none focus-visible:ring-2 focus-visible:ring-brass ${
                    isWide
                      ? "sm:col-span-2 aspect-[16/10] sm:aspect-[16/9]"
                      : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    placeholder="blur"
                    blurDataURL={SAND_BLUR_DATA_URL}
                    sizes={
                      isWide
                        ? "(max-width: 1024px) 100vw, 66vw"
                        : gridDensity === "compact"
                        ? "(max-width: 768px) 50vw, 25vw"
                        : "(max-width: 768px) 100vw, 33vw"
                    }
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/15 to-obsidian/25 opacity-80 sm:opacity-65 sm:group-hover:opacity-90 transition-opacity duration-300"
                  />

                  {/* Top Row Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-obsidian/75 backdrop-blur-md px-2.5 py-1 text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.14em] text-alabaster max-w-[calc(100%-2.75rem)] truncate">
                      {item.verifiedGmb && (
                        <ShieldCheck className="h-3 w-3 text-brass shrink-0" />
                      )}
                      <span className="truncate">{item.tag}</span>
                    </span>

                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-alabaster/90 text-obsidian shadow-sm opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                      <Expand className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  {/* Bottom Hover / Mobile Scrim */}
                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] tracking-[0.18em] text-brass/95">
                        {String(idx + 1).padStart(2, "0")} /{" "}
                        {String(filteredItems.length).padStart(2, "0")}
                      </p>
                      <h3 className="font-serif text-base sm:text-lg font-normal text-alabaster truncate">
                        {item.title}
                      </h3>
                    </div>

                    <a
                      href={`${HOTEL_BRAND.contact.whatsappUrl}?text=${encodeURIComponent(
                        `Namaste Shakuntala Palace Puri! I saw "${item.title}" in your Gallery. Please share room availability and direct rates.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Inquire on WhatsApp about ${item.title}`}
                      className="native-tap shrink-0 inline-flex items-center gap-1 rounded-full bg-[#1E7E4C] hover:bg-[#17683E] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white shadow transition-colors"
                    >
                      <WhatsAppIcon className="h-3 w-3" />
                      <span className="hidden sm:inline">Ask</span>
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Load More Pagination */}
          {remainingCount > 0 && (
            <div className="mt-12 flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setVisibleCount((prev) => prev + LOAD_MORE_STEP)
                }
                className="native-tap inline-flex items-center gap-2.5 rounded-full bg-deep-sea hover:bg-lagoon px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-alabaster shadow-lg transition-colors"
              >
                <span>Load More Photos ({remainingCount} remaining)</span>
                <ChevronDown className="h-4 w-4 text-brass" />
              </button>
              <p className="font-mono text-[11px] text-driftwood">
                Showing {visibleItems.length} of {filteredItems.length} verified
                photographs
              </p>
            </div>
          )}

          {/* Direct Room Explorer Strip */}
          <div className="mt-14 rounded-3xl bg-sand p-7 sm:p-9 hairline-border flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-terracotta">
                Compare 6 Room Categories
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-obsidian mt-1.5">
                Explore Room Sizes, Balcony Views &amp; Direct Tariffs
              </h3>
              <p className="text-sm text-umber font-light mt-2">
                Inspect Partial Sea-View Balcony Rooms, Teak Triple Family Rooms,
                and our 4-Bed Palace Suite with multi-angle room photos.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/rooms"
                className="native-tap inline-flex items-center gap-2 rounded-full bg-deep-sea px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-alabaster hover:bg-lagoon transition-colors"
              >
                Explore All {SUITES.length} Rooms
                <ArrowUpRight className="h-4 w-4 text-brass" />
              </Link>
              <button
                type="button"
                onClick={() => openBooking()}
                className="native-tap inline-flex items-center gap-2 rounded-full bg-alabaster px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-obsidian hairline-border hover:bg-ivory transition-colors"
              >
                Book Direct Now
              </button>
            </div>
          </div>
        </div>
      </section>

      <HotelCtaBanner
        eyebrow="See It Live Before You Book"
        title="Ask our front desk for a live WhatsApp room video tour."
        whatsappText="Namaste Shakuntala Palace Puri! I am viewing your Visual Archive Gallery and would like a live WhatsApp room tour and direct tariff."
      />

      {/* Fullscreen Keyboard-Enabled Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[100] bg-obsidian/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`Viewing ${activePhoto.title}`}
          >
            {/* Top Bar */}
            <div className="w-full max-w-5xl flex items-center justify-between py-3 text-alabaster">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-brass">
                  Photo {lightboxIndex + 1} of {lightboxPool.length}
                </span>
                <span className="hidden sm:inline-block text-xs text-ivory/65">
                  · {activePhoto.tag}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo viewer"
                className="native-tap h-10 w-10 rounded-full bg-alabaster/10 hover:bg-alabaster/20 text-alabaster flex items-center justify-center transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Image Stage */}
            <div className="relative w-full max-w-5xl aspect-[16/10] sm:aspect-[16/9] max-h-[72vh] flex items-center justify-center">
              <div
                onClick={(e) => e.stopPropagation()}
                className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl bg-obsidian"
              >
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  placeholder="blur"
                  blurDataURL={SAND_BLUR_DATA_URL}
                  sizes="95vw"
                  className="object-contain"
                  priority
                />
              </div>

              {lightboxPool.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxIndex(
                        (lightboxIndex - 1 + lightboxPool.length) %
                          lightboxPool.length
                      );
                    }}
                    aria-label="Previous photo"
                    className="native-tap absolute left-2 sm:-left-6 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-alabaster text-obsidian shadow-2xl flex items-center justify-center hover:bg-sand transition-colors z-10"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxIndex(
                        (lightboxIndex + 1) % lightboxPool.length
                      );
                    }}
                    aria-label="Next photo"
                    className="native-tap absolute right-2 sm:-right-6 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-alabaster text-obsidian shadow-2xl flex items-center justify-center hover:bg-sand transition-colors z-10"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}
            </div>

            {/* Bottom Caption & Actions */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-alabaster"
            >
              <div>
                <h3 className="font-serif text-lg font-normal text-alabaster">
                  {activePhoto.title}
                </h3>
                <p className="text-xs text-ivory/72 max-w-xl">
                  {activePhoto.caption}
                </p>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setLightboxIndex(null);
                    openBooking();
                  }}
                  className="native-tap inline-flex items-center gap-1.5 rounded-full bg-alabaster text-obsidian hover:bg-sand px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                >
                  <CalendarCheck className="h-3.5 w-3.5 text-terracotta" />
                  Reserve Stay
                </button>
                <a
                  href={`${HOTEL_BRAND.contact.whatsappUrl}?text=${encodeURIComponent(
                    `Namaste Shakuntala Palace Puri! I am viewing "${activePhoto.title}" in your Photo Gallery. Please share direct tariff & availability.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="native-tap inline-flex items-center gap-1.5 rounded-full bg-[#1E7E4C] hover:bg-[#17683E] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors"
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
