"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { MapPin } from "lucide-react";
import { SAND_BLUR_DATA_URL } from "@/lib/blur-placeholder";
import { Reveal } from "@/components/motion/Reveal";

interface DestinationCard {
  id: string;
  name: string;
  distance: string;
  image: string;
  imageAlt: string;
}

const PURI_DESTINATIONS: DestinationCard[] = [
  {
    id: "shree-jagannath-temple",
    name: "Shree Jagannath Temple",
    distance: "2.0 km",
    image: "/images/destinations/jagannath-temple-puri.jpg",
    imageAlt: "Shree Jagannath Temple spire with Neelachakra and red Patitapabana flag in Puri",
  },
  {
    id: "puri-sea-beach",
    name: "Puri Sea Beach",
    distance: "100 m",
    image: "/images/puri-golden-beach.png",
    imageAlt: "Sunrise over Puri Golden Sea Beach along the Bay of Bengal",
  },
  {
    id: "swargadwar",
    name: "Swargadwar",
    distance: "250 m",
    image: "/images/general/general-15.jpg",
    imageAlt: "Swargadwar beachfront shoreline in Puri",
  },
  {
    id: "konark-sun-temple",
    name: "Konark Sun Temple",
    distance: "36 km",
    image: "/images/destinations/konark-sun-temple.jpg",
    imageAlt: "Konark Sun Temple carved Kalinga sandstone chariot wheel in Odisha",
  },
  {
    id: "chilika-lake",
    name: "Chilika Lake",
    distance: "48 km",
    image: "/images/destinations/chilika-lake.jpg",
    imageAlt: "Chilika Lake Satapada lagoon with colorful wooden boats and distant hills",
  },
  {
    id: "raghurajpur",
    name: "Raghurajpur",
    distance: "14 km",
    image: "/images/destinations/raghurajpur-crafts.jpg",
    imageAlt: "Raghurajpur Heritage Crafts Village Pattachitra murals and artisan in Odisha",
  },
];

export function ExperiencePuriSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="bg-ivory py-16 sm:py-20 overflow-x-clip">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Header Matching Reference 2-Column Split */}
        <Reveal
          direction="left"
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10"
        >
          <div className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-terracotta">
              Experience Puri
            </p>
            <h2 className="font-serif text-[clamp(1.9rem,3.8vw,3.15rem)] font-normal leading-[1.06] text-obsidian">
              Explore Puri &amp; Beyond
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-umber font-light">
            Stay with us and easily explore Puri&apos;s sacred temples, coastal
            beaches, and cultural highlights — independent public attractions
            supported by our travel desk.
          </p>
        </Reveal>

        {/* 6-Column Horizontal Row on Desktop (staggered) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {PURI_DESTINATIONS.map((dest, idx) => (
            <motion.article
              key={dest.id}
              initial={
                prefersReducedMotion
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 20, scale: 0.96 }
              }
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.5,
                delay: prefersReducedMotion ? 0 : idx * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group rounded-2xl bg-alabaster p-2.5 hairline-border hover:border-brass/70 transition-all duration-300 shadow-[0_10px_28px_-20px_rgba(16,45,47,0.22)] hover:shadow-[0_18px_38px_-18px_rgba(16,45,47,0.3)] text-center flex flex-col will-change-[transform,opacity]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-sand">
                <Image
                  src={dest.image}
                  alt={dest.imageAlt}
                  fill
                  placeholder="blur"
                  blurDataURL={SAND_BLUR_DATA_URL}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              <div className="pt-3 pb-1.5 px-1 flex-1 flex flex-col justify-between">
                <h3 className="font-serif text-base font-medium text-obsidian leading-snug">
                  {dest.name}
                </h3>
                <p className="mt-1 inline-flex items-center justify-center gap-1 font-mono text-[11px] text-terracotta">
                  <MapPin className="h-3 w-3 text-brass shrink-0" />
                  <span>{dest.distance}</span>
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
