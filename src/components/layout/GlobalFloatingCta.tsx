"use client";

import { usePathname } from "next/navigation";
import { PhoneCall } from "lucide-react";
import { HOTEL_BRAND } from "@/lib/hotel-data";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

export function GlobalFloatingCta() {
  const pathname = usePathname();

  const contextMessage = (() => {
    if (pathname.startsWith("/rooms")) {
      return "Namaste Shakuntala Palace Puri! I am viewing your Rooms & Suites page and would like direct room rates and availability.";
    }
    if (pathname.startsWith("/gallery")) {
      return "Namaste Shakuntala Palace Puri! I am viewing your Photo Gallery and would like live room availability and direct rates.";
    }
    if (pathname.startsWith("/services")) {
      return "Namaste Shakuntala Palace Puri! I am viewing your Hotel Services page and need assistance with stay / transfers / darshan.";
    }
    if (pathname.startsWith("/blog")) {
      return "Namaste Shakuntala Palace Puri! I am reading your Puri Travel Journal and would like help planning my stay and direct rates.";
    }
    if (pathname.startsWith("/about")) {
      return "Namaste Shakuntala Palace Puri! I read your About page and would like help selecting a room for my upcoming Puri stay.";
    }
    if (pathname.startsWith("/contact")) {
      return "Namaste Shakuntala Palace Puri! I would like directions, direct tariffs, and booking assistance.";
    }
    return "Namaste Shakuntala Palace Puri! I am on shakuntalapalacepuri.co.in and would like to check room availability and direct rates.";
  })();

  const whatsappHref = `${HOTEL_BRAND.contact.whatsappUrl}?text=${encodeURIComponent(
    contextMessage
  )}`;

  return (
    <>
      {/* Desktop Circular Floating Action Buttons (Icon Only, No Text) */}
      <div
        aria-label="Contact actions"
        className="hidden md:flex fixed bottom-6 right-6 z-[60] flex-col items-center gap-3"
      >
        {/* Call Icon Button */}
        <a
          href={HOTEL_BRAND.contact.primaryPhoneHref}
          aria-label={`Call ${HOTEL_BRAND.contact.primaryPhone}`}
          title={`Call ${HOTEL_BRAND.contact.primaryPhone}`}
          className="native-tap h-12 w-12 rounded-full bg-alabaster/95 backdrop-blur-md text-[#7c5124] shadow-[0_8px_20px_-4px_rgba(27,23,20,0.18)] border border-obsidian/12 flex items-center justify-center hover:scale-110 hover:bg-sand transition-all"
        >
          <PhoneCall className="h-5 w-5" />
        </a>

        {/* WhatsApp Icon Button */}
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="WhatsApp"
          className="native-tap relative h-14 w-14 rounded-full bg-[#1E7E4C] hover:bg-[#17683E] text-white shadow-[0_12px_28px_-4px_rgba(30,126,76,0.6)] flex items-center justify-center hover:scale-110 transition-all"
        >
          <WhatsAppIcon className="h-7 w-7" />
        </a>
      </div>

      {/* Mobile Circular Floating Action Buttons (Compact Icon Only, Positioned cleanly above Bottom Nav) */}
      <div
        aria-label="Mobile contact actions"
        className="md:hidden fixed bottom-[calc(env(safe-area-inset-bottom)+5.75rem)] right-3.5 z-[55] flex flex-col items-center gap-2.5"
      >
        <a
          href={HOTEL_BRAND.contact.primaryPhoneHref}
          aria-label={`Call ${HOTEL_BRAND.contact.primaryPhone}`}
          title={`Call ${HOTEL_BRAND.contact.primaryPhone}`}
          className="native-tap h-10 w-10 rounded-full bg-alabaster/95 backdrop-blur-md text-[#7c5124] shadow-md border border-obsidian/12 flex items-center justify-center active:scale-95 transition-transform"
        >
          <PhoneCall className="h-4 w-4" />
        </a>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="WhatsApp"
          className="native-tap relative h-11 w-11 rounded-full bg-[#1E7E4C] text-white shadow-[0_8px_20px_-4px_rgba(30,126,76,0.55)] flex items-center justify-center active:scale-95 transition-transform"
        >
          <WhatsAppIcon className="h-5.5 w-5.5" />
        </a>
      </div>
    </>
  );
}
