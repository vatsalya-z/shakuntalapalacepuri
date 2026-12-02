"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { SAND_BLUR_DATA_URL } from "@/lib/blur-placeholder";
import { Reveal } from "@/components/motion/Reveal";
import {
  Bell,
  Sparkles,
  Car,
  Compass,
  ArrowUpDown,
  Wifi,
  Coffee,
  Users,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { HOTEL_BRAND, HOTEL_SERVICES } from "@/lib/hotel-data";

const SERVICE_ICONS: Record<string, LucideIcon> = {
  "front-desk": Bell,
  "darshan-concierge": Sparkles,
  transfers: Car,
  excursions: Compass,
  "elevator-elders": ArrowUpDown,
  "parking-wifi": Wifi,
  "housekeeping-dining": Coffee,
  "group-rath-yatra": Users,
};

const SERVICE_IMAGES: Record<string, { src: string; alt: string }> = {
  "front-desk": {
    src: "/images/services/hero-reception-hd.jpg",
    alt: "24/7 Front Desk & Reception at Shakuntala Palace Puri",
  },
  "darshan-concierge": {
    src: "/images/destinations/jagannath-temple-puri.jpg",
    alt: "Shree Jagannath Temple spire in Puri for darshan guidance",
  },
  transfers: {
    src: "/images/services/airport-transfer.jpg",
    alt: "Chauffeur-driven car pickup and airport/station transfer at Shakuntala Palace Puri",
  },
  excursions: {
    src: "/images/destinations/konark-sun-temple.jpg",
    alt: "Konark Sun Temple stone chariot for Odisha heritage day tours",
  },
  "elevator-elders": {
    src: "/images/services/hotel-elevator.jpg",
    alt: "Modern boutique hotel elevator lobby for senior-citizen accessibility",
  },
  "parking-wifi": {
    src: "/images/services/onsite-parking.jpg",
    alt: "Dedicated shaded on-site guest parking courtyard at Shakuntala Palace Puri",
  },
  "housekeeping-dining": {
    src: "/images/suite-verandah.png",
    alt: "Clean sunlit coastal room with housekeeping service",
  },
  "group-rath-yatra": {
    src: "/images/services/family-reunion.jpg",
    alt: "Multi-generational Indian family enjoying group stay and tea at Shakuntala Palace",
  },
};

export function ServiceCollection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="services-collection"
      className="relative bg-deep-sea text-alabaster py-16 sm:py-22 overflow-hidden"
    >
      {/* Subtle Atmospheric Radial Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-lagoon/35 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <Reveal
          direction="right"
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12"
        >
          <div className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-brass">
              Our Services
            </p>
            <h2 className="font-serif text-[clamp(1.9rem,3.8vw,3.15rem)] font-normal leading-[1.08] text-alabaster">
              Comfort, Care &amp; Convenience at Shakuntala Palace
            </h2>
          </div>

          <div
            aria-hidden="true"
            className="hidden lg:flex items-center gap-2 shrink-0"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-alabaster/25 text-alabaster/70">
              <ArrowLeft className="h-4 w-4" />
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-alabaster/25 text-alabaster">
              <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </Reveal>

        {/* 4-Column Photo-Card Grid on Desktop, 2-Col Tablet, 1-Col Mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HOTEL_SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.id] ?? Bell;
            const photo = SERVICE_IMAGES[service.id] ?? {
              src: "/images/services/hero-reception-hd.jpg",
              alt: service.title,
            };
            const serviceWa = `${HOTEL_BRAND.contact.whatsappUrl}?text=${encodeURIComponent(
              service.whatsappPrefill
            )}`;

            return (
              <motion.article
                key={service.id}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 24, scale: 0.97 }
                }
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.5,
                  delay: prefersReducedMotion ? 0 : (index % 4) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="group rounded-2xl bg-alabaster text-obsidian overflow-hidden shadow-[0_18px_40px_-20px_rgba(16,45,47,0.55)] hover:shadow-[0_24px_48px_-18px_rgba(16,45,47,0.7)] flex flex-col border border-alabaster/20 hover:border-brass/80 transition-all duration-300 will-change-[transform,opacity]"
              >
                {/* Top Photo */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    placeholder="blur"
                    blurDataURL={SAND_BLUR_DATA_URL}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Card Body with Overlapping Gold Icon Badge */}
                <div className="relative px-5 pb-5 pt-2 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Overlapping Brass Badge */}
                    <div className="-mt-7 mb-3 relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#9E7E47] text-white shadow-md border border-alabaster/40">
                      <Icon className="h-[18px] w-[18px] stroke-[1.7]" />
                    </div>

                    {/* Category Label */}
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-terracotta font-medium">
                      {service.number} · {service.category}
                    </p>

                    {/* Title */}
                    <h3 className="mt-1.5 font-serif text-[1.32rem] font-medium leading-snug text-obsidian">
                      {service.title}
                    </h3>

                    {/* Concise Description */}
                    <p className="mt-2 text-xs leading-relaxed text-umber font-light line-clamp-3">
                      {service.summary}
                    </p>
                  </div>

                  {/* Bottom Circular Arrow Link to WhatsApp */}
                  <div className="mt-4 pt-3 border-t border-obsidian/8 flex items-center justify-between gap-2">
                    <a
                      href={serviceWa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-mono uppercase tracking-[0.14em] text-deep-sea hover:text-terracotta transition-colors font-medium"
                    >
                      Enquire on WhatsApp
                    </a>
                    <a
                      href={serviceWa}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Enquire about ${service.title} on WhatsApp`}
                      className="native-tap flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#9E7E47] hover:bg-deep-sea text-white transition-colors shadow-sm"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
