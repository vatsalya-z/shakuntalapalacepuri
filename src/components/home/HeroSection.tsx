"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { HOTEL_BRAND } from "@/lib/hotel-data";
import { BookingWidget } from "@/components/booking/BookingWidget";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !heroRef.current || !bgRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Subtle GSAP image reveal on mount
      gsap.fromTo(
        bgRef.current,
        { opacity: 0.35, scale: 1.07 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.6,
          ease: "power2.out",
        }
      );

      // 2. Headline and CTA stagger reveal
      if (headlineRef.current) {
        gsap.fromTo(
          headlineRef.current.children,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",
            delay: 0.15,
          }
        );
      }

      // 3. Parallax scrub on vertical scroll
      gsap.to(bgRef.current, {
        yPercent: 12,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const heroWhatsappUrl = `${HOTEL_BRAND.contact.whatsappUrl}?text=${encodeURIComponent(
    "Namaste Shakuntala Palace Puri! I would like to enquire about room availability and direct tariffs."
  )}`;

  const handleScrollToBooking = () => {
    const dock = document.getElementById("booking-dock");
    dock?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section ref={heroRef} className="relative bg-ivory">
      {/* Full-width Cinematic Hero Canvas (Centered Straight Front Facade) */}
      <div className="relative min-h-[68svh] sm:min-h-[76svh] md:min-h-[88svh] lg:min-h-[92svh] xl:min-h-[94svh] w-full overflow-hidden flex items-center bg-midnight">
        <div
          ref={bgRef}
          className="absolute inset-0 will-change-transform"
        >
          {/* Mobile ambient background fill to eliminate letterboxing while keeping atmosphere rich */}
          <div className="absolute inset-0 md:hidden overflow-hidden pointer-events-none">
            <Image
              src="/images/hotel-facade-front-hd.jpg"
              alt=""
              fill
              className="object-cover object-[48.5%_center] blur-2xl scale-125 opacity-35 brightness-60"
              priority
            />
          </div>

          {/* Continuous Slow Zoom: object-contain on mobile (preserves symmetrical facade, balconies, blue glass panels and signage without clipping), object-cover on desktop */}
          <div className="relative w-full h-full animate-cinematic-zoom">
            <Image
              src="/images/hotel-facade-front-hd.jpg"
              alt="Hotel Shakuntala Palace Puri - Symmetrical Hotel Facade on Gopal Ballabh Road"
              fill
              priority
              quality={98}
              sizes="100vw"
              className="object-contain md:object-cover object-center md:object-[48.5%_center] brightness-[0.99]"
            />
          </div>
        </div>

        {/* Subtle Dark Gradient Overlay: Preserves facade, balconies, blue glass panels and signage while ensuring headline readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-midnight/80 via-midnight/40 via-35% md:via-45% to-transparent pointer-events-none z-[1]"
        />

        {/* Subtle bottom vignette to smoothly anchor to booking widget */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-midnight/70 via-midnight/20 via-22% to-transparent pointer-events-none z-[1]"
        />

        {/* Hero Typography & Primary Booking CTAs */}
        <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-10 pt-24 pb-20 sm:pt-28 sm:pb-24 md:pt-36 md:pb-28">
          <div ref={headlineRef} className="max-w-xl md:max-w-2xl space-y-4 sm:space-y-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-brass drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
              Gopal Ballabh Road · Swargadwar · Puri
            </p>

            <h1 className="font-serif text-[clamp(2.1rem,5vw,4.4rem)] font-medium leading-[1.06] tracking-[-0.015em] text-alabaster drop-shadow-[0_3px_12px_rgba(0,0,0,0.95)]">
              A Welcoming Stay
              <br />
              in the Heart of Puri
            </h1>

            <p className="max-w-xl text-sm sm:text-base md:text-[17px] leading-relaxed text-ivory/95 font-light drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
              Comfortable rooms, warm hospitality and easy access to Puri Sea
              Beach and Shree Jagannath Temple.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleScrollToBooking}
                className="native-tap inline-flex items-center justify-center gap-2 rounded-lg bg-brass hover:bg-[#a88a55] px-5 sm:px-6 py-3 sm:py-3.5 text-xs sm:text-sm font-semibold tracking-wide text-midnight transition-colors shadow-lg cursor-pointer"
              >
                <span>Book Your Stay</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <Link
                href="/rooms"
                className="native-tap inline-flex items-center justify-center gap-2 rounded-lg bg-alabaster/15 hover:bg-alabaster/25 backdrop-blur-sm border border-alabaster/30 px-5 sm:px-6 py-3 sm:py-3.5 text-xs sm:text-sm font-semibold tracking-wide text-alabaster transition-colors shadow-md"
              >
                <span>Explore Rooms</span>
              </Link>

              <a
                href={heroWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="native-tap inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-wa hover:bg-[#16663a] px-4 sm:px-5 py-3 sm:py-3.5 text-xs sm:text-sm font-semibold tracking-wide text-white transition-colors shadow-md"
                aria-label="Chat on WhatsApp"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span className="inline">WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Anchored Booking Widget */}
      <div
        id="booking-dock"
        className="relative z-20 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 -mt-12 md:-mt-10 pb-6"
      >
        <BookingWidget />
      </div>
    </section>
  );
}
