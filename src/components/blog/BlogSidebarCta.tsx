"use client";

import { ArrowUpRight, CalendarCheck } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { HOTEL_BRAND } from "@/lib/hotel-data";
import { useBooking } from "@/components/booking/BookingContext";

interface BlogSidebarCtaProps {
  articleTitle: string;
  relatedRoomId: string;
  variant?: "sidebar" | "inline";
}

export function BlogSidebarCta({
  articleTitle,
  relatedRoomId,
  variant = "sidebar",
}: BlogSidebarCtaProps) {
  const { openBooking } = useBooking();

  const whatsappHref = `${HOTEL_BRAND.contact.whatsappUrl}?text=${encodeURIComponent(
    `Namaste Shakuntala Palace Puri! I just read "${articleTitle}" on your blog and would like direct room rates and availability.`
  )}`;

  if (variant === "inline") {
    return (
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => openBooking(relatedRoomId)}
          className="native-tap inline-flex items-center gap-2 rounded-full bg-deep-sea hover:bg-lagoon px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-alabaster transition-colors"
        >
          <CalendarCheck className="h-4 w-4 text-brass" />
          Check Room Availability
          <ArrowUpRight className="h-4 w-4 text-brass" />
        </button>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="native-tap inline-flex items-center gap-2 rounded-full bg-[#1E7E4C] hover:bg-[#17683E] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Ask Concierge on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={() => openBooking(relatedRoomId)}
        className="native-tap w-full inline-flex items-center justify-center gap-2 rounded-full bg-brass hover:bg-brass/90 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-obsidian transition-colors"
      >
        <CalendarCheck className="h-4 w-4" />
        Reserve Room Directly
      </button>
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="native-tap w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1E7E4C] hover:bg-[#17683E] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors"
      >
        <WhatsAppIcon className="h-4 w-4" />
        WhatsApp Concierge
      </a>
    </div>
  );
}
