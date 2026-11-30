"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { HOTEL_BRAND } from "@/lib/hotel-data";

gsap.registerPlugin(ScrollTrigger);

export function ServicesHero() {
  const heroRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !heroRef.current || !bgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgRef.current,
        { opacity: 0.45, scale: 1.06 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.4,
          ease: "power2.out",
        }
      );

      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.children,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.1,
            ease: "power3.out",
            delay: 0.12,
          }
        );
      }

      gsap.to(bgRef.current, {
        yPercent: 10,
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

  const conciergeWaUrl = `${HOTEL_BRAND.contact.whatsappUrl}?text=${encodeURIComponent(
    "Namaste Shakuntala Palace Puri! I would like to enquire about your guest services, temple guidance, and transfers."
  )}`;

  const handleScrollToServices = () => {
    const section = document.getElementById("services-collection");
    section?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-[68svh] sm:min-h-[74svh] md:min-h-[80svh] lg:min-h-[82svh] w-full overflow-hidden flex items-center bg-midnight text-alabaster"
    >
      {/* Background Reception Image with Slow Cinematic Zoom & Scroll Parallax */}
      <div ref={bgRef} className="absolute inset-0 will-change-transform">
        {/* Mobile ambient background fill so 16:9 object-contain has zero harsh bars */}
        <div className="absolute inset-0 md:hidden overflow-hidden pointer-events-none">
          <Image
            src="/images/services/hero-reception-hd.jpg"
            alt=""
            fill
            quality={80}
            sizes="100vw"
            className="object-cover object-center blur-2xl scale-125 opacity-45 brightness-75"
            priority
          />
        </div>

        <div className="relative w-full h-full animate-cinematic-zoom">
          <Image
            src="/images/services/hero-reception-hd.jpg"
            alt="Warm teak reception desk and welcoming lobby at Hotel Shakuntala Palace, Puri"
            fill
            priority
            quality={98}
            sizes="100vw"
            className="object-contain md:object-cover object-center md:object-[55%_center]"
          />
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-10 pt-28 pb-16 sm:pt-36 sm:pb-22">
        <div ref={contentRef} className="max-w-xl space-y-5">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-alabaster drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]"
          >
            <Link href="/" className="hover:text-brass transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-brass font-semibold">Services</span>
          </nav>

          {/* Editorial Serif Headline */}
          <h1 className="font-serif text-[clamp(2.35rem,5vw,4.2rem)] font-medium leading-[1.04] tracking-[-0.015em] text-alabaster drop-shadow-[0_3px_14px_rgba(0,0,0,0.9)]">
            Thoughtful Services,
            <br />
            <span className="italic font-light text-sand">Seamless Stays</span>
          </h1>

          {/* Supporting Text */}
          <p className="max-w-lg text-sm sm:text-base leading-relaxed text-ivory/90 font-light drop-shadow-[0_1px_6px_rgba(0,0,0,0.8)]">
            From warm welcomes and temple guidance to convenient travel
            assistance, experience thoughtful hospitality throughout your stay in
            Puri.
          </p>

          {/* Primary Pill CTAs Matching Reference */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2">
            <a
              href={conciergeWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="native-tap w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-emerald-wa hover:bg-[#16663a] px-6 py-3.5 text-xs sm:text-sm font-semibold tracking-wide text-white transition-colors shadow-lg"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Ask Concierge on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleScrollToServices}
              className="native-tap w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-alabaster hover:bg-sand px-6 py-3.5 text-xs sm:text-sm font-semibold tracking-wide text-midnight transition-colors shadow-md cursor-pointer"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="h-4 w-4 text-terracotta" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
