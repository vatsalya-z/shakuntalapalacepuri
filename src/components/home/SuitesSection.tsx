"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BedDouble, Users } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { SUITES } from "@/lib/hotel-data";
import { useBooking } from "@/components/booking/BookingContext";
import { EditorialReveal } from "@/components/motion/EditorialReveal";

export function SuitesSection() {
  const { openBooking, buildRoomWhatsAppUrl } = useBooking();

  // Feature 3 balanced signature room categories on homepage grid (image-led)
  const featuredRooms = [SUITES[1], SUITES[0], SUITES[4]];

  return (
    <section
      id="rooms"
      className="relative bg-sand/75 py-16 sm:py-20 lg:py-24 border-b border-obsidian/8"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-terracotta mb-2">
              Curated Accommodation
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.8vw,3.1rem)] font-medium leading-[1.08] text-obsidian">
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
        </div>

        {/* Desktop 3-Column Grid + Mobile Horizontal Snap Carousel */}
        <div className="flex lg:grid lg:grid-cols-3 gap-5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar pb-2 lg:pb-0">
          {featuredRooms.map((room) => (
            <article
              key={room.id}
              className="group min-w-[82vw] sm:min-w-[340px] lg:min-w-0 snap-start rounded-xl bg-alabaster border border-obsidian/10 overflow-hidden shadow-[0_12px_32px_-16px_rgba(16,45,47,0.16)] hover:shadow-[0_18px_40px_-14px_rgba(16,45,47,0.22)] transition-shadow flex flex-col justify-between"
            >
              <div>
                {/* Clean Image Frame (No heavy overlay clutter) */}
                <Link
                  href="/rooms"
                  className="relative block aspect-[4/3] w-full overflow-hidden bg-sand"
                >
                  <Image
                    src={room.gallery[0].src}
                    alt={room.gallery[0].alt}
                    fill
                    sizes="(max-width: 1024px) 85vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </Link>

                {/* Room Details */}
                <div className="p-5 sm:p-6 space-y-2.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-terracotta font-semibold">
                    {room.tagline}
                  </p>

                  <h3 className="font-serif text-2xl font-medium text-obsidian leading-tight">
                    <Link
                      href="/rooms"
                      className="hover:text-deep-sea transition-colors"
                    >
                      {room.name}
                    </Link>
                  </h3>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-umber pt-0.5">
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-brass" />
                      {room.maxOccupancy} Guests
                    </span>
                    <span aria-hidden="true" className="text-obsidian/25">
                      |
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <BedDouble className="h-3.5 w-3.5 text-brass" />
                      {room.bedConfig}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-umber/90 font-light line-clamp-2 pt-1">
                    {room.description}
                  </p>
                </div>
              </div>

              {/* Action Row matching Image 3 */}
              <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-obsidian/8 flex items-center justify-between gap-2.5">
                <button
                  type="button"
                  onClick={() => openBooking(room.id)}
                  className="native-tap flex-1 inline-flex items-center justify-between rounded-lg bg-ivory hover:bg-sand border border-obsidian/12 px-3.5 py-2.5 text-left transition-colors"
                >
                  <div>
                    <span className="block text-[10px] font-mono uppercase tracking-[0.14em] text-driftwood">
                      Direct from
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-obsidian">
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
          ))}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-obsidian/10">
          <p className="text-xs sm:text-sm text-umber">
            Explore all 6 room categories—including Sea-View Verandahs and
            4-Bed Family Palace Suites—with unedited room photos.
          </p>
          <Link
            href="/rooms"
            className="native-tap self-start sm:self-auto inline-flex items-center gap-2 rounded-lg bg-deep-sea hover:bg-midnight px-5 py-2.5 text-xs font-semibold tracking-wide text-alabaster transition-colors shrink-0"
          >
            <span>Inspect All 6 Rooms</span>
            <ArrowRight className="h-3.5 w-3.5 text-brass" />
          </Link>
        </div>
      </div>
    </section>
  );
}
