"use client";

import Link from "next/link";
import {
  Wifi,
  Wind,
  Sun,
  Utensils,
  Car,
  ArrowUpDown,
  ArrowRight,
} from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";

const FACILITIES = [
  { icon: Wifi, label: "Free Wi-Fi" },
  { icon: Wind, label: "Air Conditioning" },
  { icon: Sun, label: "Balcony Views" },
  { icon: Utensils, label: "Room Service" },
  { icon: Car, label: "Car Parking" },
  { icon: ArrowUpDown, label: "Lift Access" },
];

export function HomeFacilitiesBand() {
  return (
    <section
      id="facilities"
      className="relative bg-deep-sea text-alabaster py-12 sm:py-16 border-b border-alabaster/10 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Copy (alternate direction: left -> right) */}
          <Reveal direction="left" className="lg:col-span-4 space-y-2.5">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brass">
              Essential Comforts
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-alabaster leading-tight">
              Hotel Facilities
            </h2>
            <p className="text-xs sm:text-sm text-ivory/78 font-light leading-relaxed max-w-sm">
              Thoughtful amenities curated for a relaxed coastal and family
              darshan stay in Puri.
            </p>
            <div className="pt-1">
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brass hover:text-sand transition-colors"
              >
                <span>View All Services &amp; Concierge</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>

          {/* Right 6 Facility Boxes (staggered 0.08s) */}
          <RevealGroup
            stagger={0.08}
            className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3"
          >
            {FACILITIES.map((item) => {
              const Icon = item.icon;
              return (
                <RevealItem key={item.label} direction="up" className="h-full">
                  <div className="h-full rounded-xl border border-alabaster/15 bg-midnight/60 p-4 flex flex-col items-center justify-center text-center gap-2.5 hover:border-brass/50 transition-colors">
                    <Icon className="h-5 w-5 text-brass" />
                    <span className="text-xs font-medium text-ivory/90 leading-snug">
                      {item.label}
                    </span>
                  </div>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
