"use client";

import { ArrowRight, PhoneCall } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { HOTEL_BRAND } from "@/lib/hotel-data";
import { useBooking } from "@/components/booking/BookingContext";
import { Reveal } from "@/components/motion/Reveal";

interface HotelCtaBannerProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  whatsappText?: string;
}

export function HotelCtaBanner({
  eyebrow = "Direct Palace Reservations",
  title = "Book direct for priority balcony rooms & transparent tariffs.",
  subtitle = "Zero OTA middlemen fees. Instant WhatsApp confirmation, flexible early-train assistance, and curated Shree Jagannath darshan support.",
  whatsappText = "Namaste Shakuntala Palace Puri! I would like to reserve a room directly and check today's best tariff.",
}: HotelCtaBannerProps) {
  const { openBooking } = useBooking();
  const whatsappUrl = `${HOTEL_BRAND.contact.whatsappUrl}?text=${encodeURIComponent(
    whatsappText
  )}`;

  return (
    <section className="relative bg-sand/70 py-14 sm:py-16 border-t border-obsidian/10">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <Reveal direction="zoom">
          <div className="rounded-xl bg-midnight text-alabaster p-5 sm:p-10 lg:p-12 shadow-[0_24px_56px_-22px_rgba(16,45,47,0.45)] border border-alabaster/10 flex flex-col lg:flex-row lg:items-center justify-between gap-7 sm:gap-8">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-brass">
              {eyebrow}
            </p>
            <h2 className="font-serif text-[clamp(1.75rem,3.4vw,2.75rem)] font-medium leading-[1.1] text-alabaster">
              {title}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-ivory/80 font-light">
              {subtitle}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => openBooking()}
              className="native-tap inline-flex items-center justify-center gap-2 rounded-lg bg-brass hover:bg-[#a88a55] px-6 py-3.5 text-xs font-semibold tracking-wide text-midnight transition-colors"
            >
              <span>Book Your Stay</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="native-tap inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-wa hover:bg-[#16663a] px-6 py-3.5 text-xs font-semibold tracking-wide text-white transition-colors"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp Enquiry</span>
            </a>

            <a
              href={HOTEL_BRAND.contact.primaryPhoneHref}
              className="native-tap inline-flex items-center justify-center gap-2 rounded-lg border border-alabaster/25 px-5 py-3.5 text-xs font-medium tracking-wide text-alabaster hover:bg-alabaster/10 transition-colors"
            >
              <PhoneCall className="h-3.5 w-3.5 text-brass" />
              <span>{HOTEL_BRAND.contact.primaryPhone}</span>
            </a>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
