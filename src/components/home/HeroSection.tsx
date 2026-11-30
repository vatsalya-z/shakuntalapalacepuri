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
import { useBooking } from "@/components/booking/BookingContext";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const { openBooking } = useBooking();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !heroRef.current || !bgRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Subtle GSAP scale reveal without hiding LCP opacity
      gsap.fromTo(
        bgRef.current,
        { scale: 1.04 },
        {
          scale: 1,
          duration: 1.4,
          ease: "power2.out",
        }
      );

      // 2. Micro-motion entrance preserving immediate LCP visibility (opacity: 1)
      if (headlineRef.current) {
        gsap.fromTo(
          headlineRef.current.children,
          { y: 12 },
          {
            y: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: "power3.out",
          }
        );
      }

      // 3. Parallax scrub on vertical scroll (desktop overlay backdrop only)
      if (window.innerWidth >= 768) {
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
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const heroWhatsappUrl = `${HOTEL_BRAND.contact.whatsappUrl}?text=${encodeURIComponent(
    "Namaste Shakuntala Palace Puri! I would like to enquire about room availability and direct tariffs."
  )}`;

  const handleScrollToBooking = () => {
    const dock = document.getElementById("booking-dock");
    if (dock && window.innerWidth < 1024) {
      dock.scrollIntoView({ behavior: "smooth" });
      return;
    }
    openBooking();
  };

  return (
    <section ref={heroRef} className="relative bg-ivory">
      {/* Full-width Cinematic Hero Canvas: Clean 16:10 Mobile Facade + Midnight Editorial Stage (< md), Full Bleed Symmetrical Backdrop (md+) */}
      <div className="relative w-full overflow-hidden flex flex-col md:flex-row md:items-end md:min-h-[72svh] lg:min-h-[76svh] md:pt-36 md:pb-16 lg:pb-20 bg-midnight">
        <div
          ref={bgRef}
          className="relative mt-16 aspect-[16/10] w-full shrink-0 md:mt-0 md:aspect-auto md:absolute md:inset-0 will-change-transform overflow-hidden"
        >
          {/* Continuous Slow Zoom showcasing the clean centered front facade */}
          <div className="relative w-full h-full animate-cinematic-zoom">
            <Image
              src="/images/hotel-facade-front-hd.jpg"
              alt="Hotel Shakuntala Palace Puri - Symmetrical Hotel Facade on Gopal Ballabh Road"
              fill
              priority
              quality={98}
              sizes="100vw"
              className="object-cover object-[48.5%_center] brightness-[0.99]"
            />
          </div>

          {/* Mobile subtle bottom edge blend seamlessly transitioning photo into midnight text stage */}
          <div
            aria-hidden="true"
            className="md:hidden absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-midnight via-midnight/50 to-transparent pointer-events-none z-[1]"
          />
        </div>

        {/* Desktop Dark Left Scrim & Bottom Vignette (md+) */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-0 bg-gradient-to-r from-midnight/80 via-midnight/40 via-45% to-transparent pointer-events-none z-[1]"
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-0 bg-gradient-to-t from-midnight/70 via-midnight/20 via-22% to-transparent pointer-events-none z-[1]"
        />

        {/* Hero Typography & Primary Booking CTAs */}
        <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-10 pt-3 pb-16 sm:pt-4 sm:pb-20 md:py-0">
          <div ref={headlineRef} className="max-w-2xl space-y-3 sm:space-y-4">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-brass drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
              Gopal Ballabh Road · Swargadwar · Puri
            </p>

            <h1 className="font-serif text-[clamp(2rem,3.8vw,3.35rem)] font-medium leading-[1.08] tracking-[-0.015em] text-alabaster drop-shadow-[0_3px_12px_rgba(0,0,0,0.95)]">
              A Welcoming Stay
              <br />
              in the Heart of Puri
            </h1>

            <p className="max-w-md text-sm sm:text-[15px] leading-relaxed text-ivory/95 font-normal drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
              Calm coastal rooms steps from Golden Beach and Shree Jagannath
              Temple.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 pt-1 sm:pt-2 max-w-[660px]">
              <button
                type="button"
                onClick={handleScrollToBooking}
                className="native-tap w-full whitespace-nowrap inline-flex items-center justify-center gap-2 rounded-lg border border-transparent bg-brass hover:bg-[#a88a55] px-3.5 py-3 text-xs sm:text-[13px] font-semibold tracking-wide text-midnight transition-colors shadow-lg cursor-pointer"
              >
                <span>Book Your Stay</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>

              <Link
                href="/rooms"
                className="native-tap w-full whitespace-nowrap inline-flex items-center justify-center gap-2 rounded-lg border border-alabaster/30 bg-alabaster/15 hover:bg-alabaster/25 backdrop-blur-sm px-3.5 py-3 text-xs sm:text-[13px] font-semibold tracking-wide text-alabaster transition-colors shadow-md"
              >
                <span>Explore Rooms</span>
              </Link>

              <a
                href={heroWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="native-tap w-full whitespace-nowrap inline-flex items-center justify-center gap-2 rounded-lg border border-transparent bg-emerald-wa hover:bg-[#16663a] px-3.5 py-3 text-xs sm:text-[13px] font-semibold tracking-wide text-white transition-colors shadow-md"
                aria-label="Chat on WhatsApp"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>WhatsApp Direct Enquiry</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Anchored Booking Widget (Mobile & Tablet inline dock; desktop uses fixed bottom bar) */}
      <div
        id="booking-dock"
        className="lg:hidden relative z-20 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 -mt-10 md:-mt-10 pb-6"
      >
        <BookingWidget />
      </div>
    </section>
  );
}
