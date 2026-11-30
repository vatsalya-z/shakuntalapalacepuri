"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GMB_CATEGORY_COUNTS } from "@/lib/gmb-gallery-manifest";
import { EditorialReveal } from "@/components/motion/EditorialReveal";

const GALLERY_STRIP = [
  {
    src: "/images/rooms/room-26.jpg",
    title: "Sea-View Balcony Verandah",
    alt: "Partial sea-view balcony opening toward Puri Golden Beach",
  },
  {
    src: "/images/rooms/room-14.jpg",
    title: "Coastal Deluxe King Suite",
    alt: "Coastal Deluxe King bedroom with tufted headboard",
  },
  {
    src: "/images/rooms/room-15.jpg",
    title: "4-Bed Family Palace Suite",
    alt: "Spacious family palace room with twin double beds",
  },
  {
    src: "/images/gmb/shakuntala-real-2.jpg",
    title: "Shakuntala Palace Exterior",
    alt: "Daytime facade of Shakuntala Palace Puri",
  },
];

const TOTAL_GMB_PHOTOS =
  GMB_CATEGORY_COUNTS.rooms +
  GMB_CATEGORY_COUNTS.exterior +
  GMB_CATEGORY_COUNTS["food-and-drink"] +
  GMB_CATEGORY_COUNTS["by-owner"] +
  GMB_CATEGORY_COUNTS["from-visitors"] +
  GMB_CATEGORY_COUNTS.general;

export function HomeGalleryPreview() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((i) => (i === null ? 0 : (i + 1) % GALLERY_STRIP.length));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((i) =>
          i === null
            ? 0
            : (i - 1 + GALLERY_STRIP.length) % GALLERY_STRIP.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIdx]);

  const activePhoto =
    lightboxIdx !== null ? GALLERY_STRIP[lightboxIdx] : null;

  return (
    <>
      <section
        id="gallery-preview"
        className="relative bg-ivory py-14 sm:py-20 border-b border-obsidian/8"
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-terracotta mb-1.5">
                {TOTAL_GMB_PHOTOS} Real Property Photos
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.08] text-obsidian">
                <EditorialReveal>Gallery</EditorialReveal>
              </h2>
            </div>

            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-deep-sea hover:text-terracotta transition-colors self-start sm:self-end"
            >
              <span>View Full Gallery</span>
              <ArrowRight className="h-4 w-4 text-brass" />
            </Link>
          </div>

          {/* Clean 4-Column Photo Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {GALLERY_STRIP.map((item, idx) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                aria-label={`Inspect ${item.title}`}
                className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-obsidian/10 bg-sand text-left shadow-sm"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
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
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Gallery preview lightbox"
            className="fixed inset-0 z-[100] bg-midnight/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl flex items-center justify-between text-alabaster mb-3"
            >
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-brass">
                {lightboxIdx + 1} / {GALLERY_STRIP.length} · {activePhoto.title}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close lightbox"
                className="native-tap h-10 w-10 rounded-full bg-alabaster/10 hover:bg-alabaster/20 flex items-center justify-center"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl aspect-[16/10] max-h-[75svh] rounded-xl overflow-hidden bg-obsidian"
            >
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="95vw"
                className="object-contain"
              />
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx(
                    (lightboxIdx - 1 + GALLERY_STRIP.length) %
                      GALLERY_STRIP.length
                  )
                }
                aria-label="Previous photo"
                className="native-tap absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-alabaster/90 text-obsidian flex items-center justify-center shadow-lg"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx + 1) % GALLERY_STRIP.length)
                }
                aria-label="Next photo"
                className="native-tap absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-alabaster/90 text-obsidian flex items-center justify-center shadow-lg"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-4 flex items-center gap-3"
            >
              <Link
                href="/gallery"
                onClick={() => setLightboxIdx(null)}
                className="native-tap inline-flex items-center gap-2 rounded-lg bg-brass hover:bg-[#a88a55] px-5 py-2.5 text-xs font-semibold text-midnight"
              >
                <span>Open Full {TOTAL_GMB_PHOTOS}-Photo Gallery</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
