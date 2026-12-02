"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  MapPin,
  Navigation,
  PhoneCall,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { FAQS, GUEST_VOICES, HOTEL_BRAND } from "@/lib/hotel-data";
import { EditorialReveal } from "@/components/motion/EditorialReveal";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";

export function LocationFaqSection() {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  return (
    <section
      id="location"
      className="relative bg-ivory py-16 sm:py-20 lg:py-24 border-t border-obsidian/8 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 space-y-16">
        {/* Verified Guest Voices */}
        <div>
          <Reveal direction="right">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-terracotta mb-2">
              Guest Perspectives
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.08] text-obsidian mb-8">
              <EditorialReveal>
                Remembered for quiet mornings &amp; warm hospitality
              </EditorialReveal>
            </h2>
          </Reveal>

          <RevealGroup
            stagger={0.1}
            className="grid grid-cols-1 md:grid-cols-3 gap-5"
          >
            {GUEST_VOICES.map((voice) => (
              <RevealItem key={voice.id} direction="up" className="h-full">
                <blockquote className="h-full rounded-xl bg-alabaster p-6 border border-obsidian/10 shadow-sm flex flex-col justify-between gap-5">
                  <p className="font-serif text-lg sm:text-xl leading-relaxed text-obsidian italic">
                    &ldquo;{voice.quote}&rdquo;
                  </p>
                  <footer className="border-t border-obsidian/10 pt-3.5">
                    <p className="text-sm font-semibold text-obsidian">
                      {voice.guest}
                    </p>
                    <p className="text-xs text-driftwood mt-0.5">
                      {voice.origin} · {voice.stayNote}
                    </p>
                  </footer>
                </blockquote>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        {/* Location Map + FAQ (alternating left & right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Map & Address Card (direction: left -> right) */}
          <Reveal
            direction="left"
            className="lg:col-span-6 rounded-xl bg-alabaster p-6 sm:p-7 border border-obsidian/10 shadow-sm space-y-5"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-terracotta">
                Location &amp; Arrival
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-obsidian mt-1">
                {HOTEL_BRAND.fullName}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-umber">
                {HOTEL_BRAND.address.full}
              </p>
              <p className="mt-1 font-mono text-xs text-driftwood">
                GPS: {HOTEL_BRAND.coordinates.display}
              </p>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-obsidian/10 bg-sand">
              <iframe
                title="Shakuntala Palace Puri Location Map"
                src="https://maps.google.com/maps?q=19.7960613,85.8235287&z=16&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              {HOTEL_BRAND.distances.slice(0, 4).map((d) => (
                <div
                  key={d.label}
                  className="rounded-lg bg-ivory px-3.5 py-2.5 sm:p-3 border border-obsidian/10 flex sm:block items-center justify-between gap-3"
                >
                  <p className="text-obsidian font-medium sm:font-normal leading-snug">
                    {d.label}
                  </p>
                  <p className="font-mono text-[11px] sm:text-xs text-terracotta font-semibold shrink-0 sm:mt-0.5 sm:order-first">
                    {d.distance} · {d.time}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={HOTEL_BRAND.gmbUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="native-tap inline-flex items-center gap-2 rounded-lg bg-deep-sea hover:bg-midnight px-4 py-2.5 text-xs font-semibold text-alabaster transition-colors"
              >
                <Navigation className="h-3.5 w-3.5 text-brass" />
                Google Maps
              </a>
              <a
                href={HOTEL_BRAND.contact.primaryPhoneHref}
                className="native-tap inline-flex items-center gap-2 rounded-lg bg-sand/80 hover:bg-sand px-4 py-2.5 text-xs font-semibold text-obsidian border border-obsidian/12 transition-colors"
              >
                <PhoneCall className="h-3.5 w-3.5 text-terracotta" />
                Call Desk
              </a>
              <a
                href={HOTEL_BRAND.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="native-tap inline-flex items-center gap-2 rounded-lg bg-emerald-wa hover:bg-[#16663a] px-4 py-2.5 text-xs font-semibold text-white transition-colors"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                WhatsApp
              </a>
            </div>
          </Reveal>

          {/* Right: FAQ Accordion (direction: right -> left) */}
          <Reveal direction="right" className="lg:col-span-6 space-y-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-driftwood">
                Helpful Information
              </p>
              <h3 className="font-serif text-3xl font-medium text-obsidian mt-1">
                Frequently Asked Questions
              </h3>
            </div>

            <div className="space-y-2.5">
              {FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="rounded-xl bg-alabaster border border-obsidian/10 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                      aria-expanded={isOpen}
                      aria-controls={`home-faq-panel-${faq.id}`}
                      className="w-full flex items-center justify-between gap-4 p-4 sm:p-5 text-left"
                    >
                      <span className="font-serif text-lg sm:text-xl font-medium text-obsidian leading-snug">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-brass shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {/* Keep all FAQ answers mounted in SSR DOM for search & AI crawlers */}
                    <div
                      id={`home-faq-panel-${faq.id}`}
                      aria-hidden={!isOpen}
                      className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-4 sm:px-5 pb-4 sm:pb-5 text-xs sm:text-sm leading-relaxed text-umber border-t border-obsidian/8 pt-3">
                          {faq.answer}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="rounded-xl bg-sand/70 p-4 border border-obsidian/10 flex flex-wrap items-center justify-between gap-3 text-xs text-umber">
              <div className="flex items-start sm:items-center gap-2.5">
                <MapPin className="h-4 w-4 text-terracotta shrink-0 mt-0.5 sm:mt-0" />
                <span>
                  Group bookings or Rath Yatra dates? Call{" "}
                  <a
                    href={HOTEL_BRAND.contact.primaryPhoneHref}
                    className="font-semibold text-obsidian whitespace-nowrap hover:text-terracotta"
                  >
                    {HOTEL_BRAND.contact.primaryPhone}
                  </a>
                </span>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1 text-xs font-semibold text-deep-sea hover:text-terracotta"
              >
                <span>Contact &amp; Arrival Guide</span>
                <ArrowRight className="h-3.5 w-3.5 text-brass" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
