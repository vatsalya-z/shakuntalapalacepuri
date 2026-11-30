"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
  revealMask?: boolean;
  parallaxAmount?: number;
}

export function ParallaxImage({
  src,
  alt,
  className = "",
  imageClassName = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  revealMask = true,
  parallaxAmount = 6,
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const media = mediaRef.current;
    if (!container || !media) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (revealMask) {
          gsap.fromTo(
            container,
            { clipPath: "inset(8% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.05,
              ease: "power3.out",
              scrollTrigger: {
                trigger: container,
                start: "top 88%",
                once: true,
              },
            }
          );

          gsap.fromTo(
            media,
            { scale: 1.09 },
            {
              scale: 1.03,
              duration: 1.15,
              ease: "power3.out",
              scrollTrigger: {
                trigger: container,
                start: "top 88%",
                once: true,
              },
            }
          );
        }

        if (parallaxAmount > 0) {
          mm.add("(min-width: 768px)", () => {
            gsap.fromTo(
              media,
              { yPercent: -parallaxAmount },
              {
                yPercent: parallaxAmount,
                ease: "none",
                scrollTrigger: {
                  trigger: container,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.6,
                },
              }
            );
          });

          mm.add("(max-width: 767px)", () => {
            gsap.fromTo(
              media,
              { yPercent: -Math.min(3, parallaxAmount * 0.5) },
              {
                yPercent: Math.min(3, parallaxAmount * 0.5),
                ease: "none",
                scrollTrigger: {
                  trigger: container,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.5,
                },
              }
            );
          });
        }
      });
    }, containerRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, [revealMask, parallaxAmount]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        ref={mediaRef}
        className="relative h-[112%] w-full -top-[6%] will-change-transform"
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={`object-cover ${imageClassName}`}
        />
      </div>
    </div>
  );
}
