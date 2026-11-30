"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EXPERIENCES_AMENITIES } from "@/lib/hotel-data";
import { EditorialReveal } from "@/components/motion/EditorialReveal";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { PageEntrance } from "@/components/motion/PageEntrance";
import { useBooking } from "@/components/booking/BookingContext";

export function ExperiencesSection() {
  const { openBooking } = useBooking();

  return (
    <section
      id="experiences"
      className="relative bg-ivory coastal-grain py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Visual Storytelling */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <ParallaxImage
              src="/images/coastal-dining.png"
              alt="Hammered brass kansa dining presentation with warm coastal candlelight at Shakuntala Palace Puri"
              className="aspect-[4/3] w-full rounded-3xl shadow-[0_24px_60px_-20px_rgba(27,23,20,0.25)]"
              sizes="(max-width: 1024px) 100vw, 42vw"
              parallaxAmount={5}
            />
            <div className="mt-5 rounded-2xl bg-sand/75 p-5 hairline-border">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-terracotta">
                Sattvik &amp; Coastal Hospitality
              </p>
              <p className="mt-2 text-sm leading-relaxed text-umber">
                Begin with morning chai on your balcony, explore authentic
                temple Mahaprasad or pure-vegetarian Odia kitchens along Gopal
                Ballabh Road, and unwind on our breezy rooftop terrace after
                dusk.
              </p>
            </div>
          </div>

          {/* Right Architectural Amenities Grid */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="h-[1px] w-8 bg-brass" aria-hidden="true" />
                <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-driftwood">
                  05 / Coastal Living &amp; Amenities
                </p>
              </div>
              <h2 className="font-serif text-[clamp(2.1rem,4.2vw,3.5rem)] font-normal leading-[1.06] text-obsidian">
                <EditorialReveal>Thoughtful ease for</EditorialReveal>
                <EditorialReveal delay={0.1}>
                  pilgrims &amp; unhurried families.
                </EditorialReveal>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {EXPERIENCES_AMENITIES.map((item, idx) => (
                <PageEntrance key={item.id} delay={idx * 0.05}>
                  <div className="h-full rounded-2xl bg-alabaster p-5 hairline-border hover:border-brass/60 transition-colors">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-terracotta">
                      {item.category}
                    </span>
                    <h3 className="font-serif text-xl font-medium text-obsidian mt-1.5">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-umber font-light">
                      {item.detail}
                    </p>
                  </div>
                </PageEntrance>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => openBooking()}
                className="native-tap inline-flex items-center gap-2 rounded-full bg-deep-sea px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-alabaster hover:bg-lagoon transition-colors"
              >
                Plan Your Puri Stay
                <ArrowUpRight className="h-3.5 w-3.5 text-brass" />
              </button>
              <Link
                href="/services"
                className="native-tap inline-flex items-center gap-2 rounded-full bg-sand px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-obsidian hairline-border hover:bg-alabaster transition-colors"
              >
                View All Hotel Services
                <ArrowUpRight className="h-3.5 w-3.5 text-terracotta" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
