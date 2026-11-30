"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  Home,
  BedDouble,
  Images,
  ConciergeBell,
  CalendarCheck,
} from "lucide-react";
import { useBooking } from "@/components/booking/BookingContext";

type TabId = "home" | "rooms" | "gallery" | "services" | "reserve";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { openBooking, isSheetOpen } = useBooking();

  const currentTab: TabId | null = isSheetOpen
    ? "reserve"
    : pathname.startsWith("/rooms")
    ? "rooms"
    : pathname.startsWith("/gallery")
    ? "gallery"
    : pathname.startsWith("/services")
    ? "services"
    : pathname === "/"
    ? "home"
    : null;

  return (
    <nav
      aria-label="Mobile Quick Navigation"
      className="md:hidden fixed inset-x-0 bottom-0 z-50 bg-alabaster/95 backdrop-blur-lg border-t border-obsidian/10 shadow-[0_-10px_30px_-14px_rgba(27,23,20,0.18)] pb-safe"
    >
      <div className="grid grid-cols-5 items-center px-1.5 pt-1.5">
        <Link
          href="/"
          className="native-tap relative flex flex-col items-center justify-center py-1.5 text-center"
        >
          <span className="relative z-10 flex h-8 w-12 items-center justify-center rounded-full">
            {currentTab === "home" && (
              <motion.span
                layoutId="mobileNavPill"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full bg-sand"
              />
            )}
            <Home
              className={`relative z-10 h-[18px] w-[18px] ${
                currentTab === "home" ? "text-deep-sea" : "text-driftwood"
              }`}
            />
          </span>
          <span
            className={`mt-0.5 text-[10px] font-medium tracking-wide ${
              currentTab === "home" ? "text-obsidian" : "text-driftwood"
            }`}
          >
            Home
          </span>
        </Link>

        <Link
          href="/rooms"
          className="native-tap relative flex flex-col items-center justify-center py-1.5 text-center"
        >
          <span className="relative z-10 flex h-8 w-12 items-center justify-center rounded-full">
            {currentTab === "rooms" && (
              <motion.span
                layoutId="mobileNavPill"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full bg-sand"
              />
            )}
            <BedDouble
              className={`relative z-10 h-[18px] w-[18px] ${
                currentTab === "rooms" ? "text-deep-sea" : "text-driftwood"
              }`}
            />
          </span>
          <span
            className={`mt-0.5 text-[10px] font-medium tracking-wide ${
              currentTab === "rooms" ? "text-obsidian" : "text-driftwood"
            }`}
          >
            Rooms
          </span>
        </Link>

        <Link
          href="/services"
          className="native-tap relative flex flex-col items-center justify-center py-1.5 text-center"
        >
          <span className="relative z-10 flex h-8 w-12 items-center justify-center rounded-full">
            {currentTab === "services" && (
              <motion.span
                layoutId="mobileNavPill"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full bg-sand"
              />
            )}
            <ConciergeBell
              className={`relative z-10 h-[18px] w-[18px] ${
                currentTab === "services" ? "text-deep-sea" : "text-driftwood"
              }`}
            />
          </span>
          <span
            className={`mt-0.5 text-[10px] font-medium tracking-wide ${
              currentTab === "services" ? "text-obsidian" : "text-driftwood"
            }`}
          >
            Services
          </span>
        </Link>

        <Link
          href="/gallery"
          className="native-tap relative flex flex-col items-center justify-center py-1.5 text-center"
        >
          <span className="relative z-10 flex h-8 w-12 items-center justify-center rounded-full">
            {currentTab === "gallery" && (
              <motion.span
                layoutId="mobileNavPill"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full bg-sand"
              />
            )}
            <Images
              className={`relative z-10 h-[18px] w-[18px] ${
                currentTab === "gallery" ? "text-deep-sea" : "text-driftwood"
              }`}
            />
          </span>
          <span
            className={`mt-0.5 text-[10px] font-medium tracking-wide ${
              currentTab === "gallery" ? "text-obsidian" : "text-driftwood"
            }`}
          >
            Gallery
          </span>
        </Link>

        <button
          type="button"
          onClick={() => openBooking()}
          className="native-tap relative flex flex-col items-center justify-center py-1.5 text-center"
        >
          <span className="relative z-10 flex h-8 w-12 items-center justify-center rounded-full bg-deep-sea text-alabaster shadow-sm">
            <CalendarCheck className="h-[18px] w-[18px] text-brass" />
          </span>
          <span className="mt-0.5 text-[10px] font-semibold tracking-wide text-deep-sea">
            Book
          </span>
        </button>
      </div>
    </nav>
  );
}
