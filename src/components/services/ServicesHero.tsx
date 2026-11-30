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
        { scale: 1.04 },
        {
          scale: 1,
          duration: 1.3,
          ease: "power2.out",
        }
      );

      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.children,
          { y: 12 },
          {
            y: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: "power3.out",
          }
        );
      }

      if (window.innerWidth >= 768) {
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
      }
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
      className="relative w-full overflow-hidden flex flex-col md:flex-row md:items-center md:min-h-[80svh] lg:min-h-[82svh] bg-midnight text-alabaster"
    >
      {/* Background Reception Image: Clean 16:10 Mobile Reception Showcase (< md), Full Bleed Desktop Backdrop (md+) */}
      <div
        ref={bgRef}
        className="relative mt-16 aspect-[16/10] w-full shrink-0 md:mt-0 md:aspect-auto md:absolute md:inset-0 will-change-transform overflow-hidden"
      >
        <div className="relative w-full h-full animate-cinematic-zoom">
          <Image
            src="/images/services/hero-reception-hd.jpg"
            alt="Warm teak reception desk and welcoming lobby at Hotel Shakuntala Palace, Puri"
            fill
            priority
            quality={98}
            sizes="100vw"
            className="object-cover object-center md:object-[55%_center]"
          />
        </div>

        {/* Mobile bottom lip blend smoothly anchoring image to midnight editorial stage */}
        <div
          aria-hidden="true"
          className="md:hidden absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-midnight via-midnight/45 to-transparent pointer-events-none z-[1]"
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-10 pt-3 pb-12 sm:pt-4 sm:pb-16 md:pt-32 md:pb-20">
        <div ref={contentRef} className="max-w-lg space-y-3 sm:space-y-4">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-alabaster drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]"
          >
            <Link href="/" className="hover:text-brass transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-brass">Services</span>
          </nav>

          {/* Editorial Serif Headline */}
          <h1 className="font-serif text-[clamp(1.95rem,3.5vw,3.15rem)] font-medium leading-[1.08] tracking-[-0.015em] text-alabaster drop-shadow-[0_3px_14px_rgba(0,0,0,0.9)]">
            Thoughtful Services,
            <br />
            <span className="italic font-normal text-sand">Seamless Stays</span>
          </h1>

          {/* Supporting Text */}
          <p className="max-w-md text-sm sm:text-[15px] leading-relaxed text-ivory/95 font-normal drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]">
            24/7 front desk support, Shree Jagannath darshan guidance, and
            convenient station or airport transfers.
          </p>

          {/* Primary Pill CTAs Matching Reference */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1 sm:pt-2">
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
