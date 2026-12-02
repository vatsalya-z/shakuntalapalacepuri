"use client";

import Link from "next/link";
import { ArrowRight, MapPin, ShieldCheck } from "lucide-react";
import { EditorialReveal } from "@/components/motion/EditorialReveal";
import { Reveal } from "@/components/motion/Reveal";
import { RevealImage } from "@/components/motion/RevealImage";

export function PhilosophySection() {
  return (
    <section
      id="about"
      className="relative bg-ivory py-14 sm:py-20 lg:py-24 border-b border-obsidian/8 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Editorial Column (direction: left -> right) */}
          <Reveal direction="left" className="lg:col-span-6 space-y-5">
            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-terracotta">
                Welcome to
              </p>
              <h2 className="font-serif text-[clamp(2.1rem,4vw,3.35rem)] font-medium leading-[1.06] text-obsidian">
                <EditorialReveal>Shakuntala Palace</EditorialReveal>
              </h2>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-umber font-light max-w-xl">
              A refined boutique hotel in Puri, Odisha, offering a comfortable
              and peaceful stay for families, pilgrims, and coastal travellers.
              Enjoy well-appointed air-conditioned rooms, elevator convenience,
              and effortless access to Golden Beach and the sacred Shree
              Jagannath Temple.
            </p>

            {/* Key Factual Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="flex items-start gap-2.5 rounded-lg bg-alabaster/80 p-3.5 border border-obsidian/10">
                <MapPin className="h-4 w-4 text-brass shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-obsidian">
                    Swargadwar Coastal Quarter
                  </p>
                  <p className="text-xs text-driftwood mt-0.5">
                    100 m from Golden Beach · 2.0 km to Temple
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-lg bg-alabaster/80 p-3.5 border border-obsidian/10">
                <ShieldCheck className="h-4 w-4 text-deep-sea shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-obsidian">
                    Verified Boutique Hospitality
                  </p>
                  <p className="text-xs text-driftwood mt-0.5">
                    Elevator access, CCTV, Wi-Fi &amp; direct tariffs
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className="native-tap inline-flex items-center gap-2 rounded-full border border-obsidian/25 bg-alabaster hover:bg-sand/70 px-6 py-3 text-xs font-semibold tracking-wide text-obsidian transition-colors"
              >
                <span>Know More About Us</span>
                <ArrowRight className="h-3.5 w-3.5 text-brass" />
              </Link>
            </div>
          </Reveal>

          {/* Right Architectural Property Photography (direction: right -> left + blur + hover zoom) */}
          <div className="lg:col-span-6 space-y-3">
            <RevealImage
              src="/images/gmb/shakuntala-real-2.jpg"
              alt="Daytime exterior facade of Shakuntala Palace on Gopal Ballabh Road, Puri"
              fill
              direction="right"
              sizes="(max-width: 1024px) 100vw, 50vw"
              wrapperClassName="aspect-[16/10] w-full rounded-xl border border-obsidian/12 shadow-[0_20px_48px_-20px_rgba(16,45,47,0.22)] bg-sand"
              className="object-cover"
            />

            {/* Clean Supporting Property Thumbnails (staggered) */}
            <div className="grid grid-cols-2 gap-3">
              <RevealImage
                src="/images/rooms/room-26.jpg"
                alt="Sea-view verandah balcony room at Shakuntala Palace Puri"
                fill
                direction="up"
                delay={0.1}
                sizes="(max-width: 1024px) 50vw, 25vw"
                wrapperClassName="aspect-[16/10] rounded-lg border border-obsidian/10 bg-sand"
                className="object-cover"
              />
              <RevealImage
                src="/images/rooms/room-14.jpg"
                alt="Coastal Deluxe King room interior at Shakuntala Palace Puri"
                fill
                direction="up"
                delay={0.2}
                sizes="(max-width: 1024px) 50vw, 25vw"
                wrapperClassName="aspect-[16/10] rounded-lg border border-obsidian/10 bg-sand"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
