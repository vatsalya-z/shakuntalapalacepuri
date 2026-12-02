"use client";

import { ArrowRight, PhoneCall } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { HOTEL_BRAND } from "@/lib/hotel-data";
import { useBooking } from "@/components/booking/BookingContext";
import { Reveal } from "@/components/motion/Reveal";

export function ServicesConciergeCta() {
  const { openBooking } = useBooking();
  const whatsappUrl = `${HOTEL_BRAND.contact.whatsappUrl}?text=${encodeURIComponent(
    "Namaste Shakuntala Palace Puri! I would like help planning my stay, transfers, and temple visits."
  )}`;

  return (
    <section className="bg-sand/65 pb-12 sm:pb-16">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <Reveal direction="zoom">
          <div className="rounded-2xl bg-midnight text-alabaster px-6 sm:px-10 py-7 sm:py-8 shadow-[0_20px_48px_-22px_rgba(16,45,47,0.5)] border border-alabaster/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <h2 className="font-serif text-[clamp(1.65rem,2.8vw,2.35rem)] font-medium leading-[1.12] text-alabaster shrink-0">
            Let Us Make Your Puri Stay Effortless.
          </h2>

          <p className="text-xs sm:text-sm leading-relaxed text-ivory/80 font-light max-w-md">
            From arrival assistance to temple visits and local travel planning,
            our team is here to help.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => openBooking()}
              className="native-tap inline-flex items-center justify-center gap-2 rounded-lg bg-brass hover:bg-[#a88a55] px-5 py-3 text-xs font-semibold tracking-wide text-midnight transition-colors cursor-pointer"
            >
              <span>Book Your Stay</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="native-tap inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-wa hover:bg-[#16663a] px-5 py-3 text-xs font-semibold tracking-wide text-white transition-colors"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp Enquiry</span>
            </a>

            <a
              href={HOTEL_BRAND.contact.primaryPhoneHref}
              className="native-tap inline-flex items-center justify-center gap-2 rounded-lg border border-alabaster/25 px-4 py-3 text-xs font-medium tracking-wide text-alabaster hover:bg-alabaster/10 transition-colors"
            >
              <PhoneCall className="h-3.5 w-3.5 text-brass" />
              <span>Call Hotel</span>
            </a>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
