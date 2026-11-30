"use client";

import { useState, useRef, useEffect } from "react";
import {
  Calendar,
  ChevronDown,
  Users,
  BedDouble,
  ArrowRight,
  Minus,
  Plus,
} from "lucide-react";
import { useBooking } from "./BookingContext";

export function BookingWidget() {
  const {
    checkIn,
    checkOut,
    adults,
    childrenCount,
    roomsCount,
    nights,
    setCheckIn,
    setCheckOut,
    setAdults,
    setChildrenCount,
    setRoomsCount,
    openBooking,
  } = useBooking();

  const [guestOpen, setGuestOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(e.target as Node)
      ) {
        setGuestOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  const guestSummary = `${adults} Adult${adults > 1 ? "s" : ""}${
    childrenCount > 0 ? `, ${childrenCount} Child${childrenCount > 1 ? "ren" : ""}` : ", 0 Children"
  }`;

  return (
    <div className="w-full" ref={popoverRef}>
      {/* Desktop Horizontal Panel (lg+) */}
      <div className="hidden lg:block rounded-xl bg-alabaster/98 shadow-[0_20px_50px_-14px_rgba(16,45,47,0.22)] border border-obsidian/10 px-4 py-3">
        <div className="grid grid-cols-12 items-center gap-3">
          {/* Check-in */}
          <label className="col-span-3 flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-ivory/75 transition-colors cursor-pointer border-r border-obsidian/10">
            <Calendar className="h-4 w-4 text-brass shrink-0" />
            <div className="min-w-0 flex-1">
              <span className="block text-[11px] font-semibold text-obsidian">
                Check-in
              </span>
              <input
                type="date"
                aria-label="Check-in Date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full bg-transparent text-xs text-umber focus:outline-none cursor-pointer"
              />
            </div>
          </label>

          {/* Check-out */}
          <label className="col-span-3 flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-ivory/75 transition-colors cursor-pointer border-r border-obsidian/10">
            <Calendar className="h-4 w-4 text-brass shrink-0" />
            <div className="min-w-0 flex-1">
              <span className="block text-[11px] font-semibold text-obsidian">
                Check-out
              </span>
              <input
                type="date"
                aria-label="Check-out Date"
                value={checkOut}
                min={checkIn}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full bg-transparent text-xs text-umber focus:outline-none cursor-pointer"
              />
            </div>
          </label>

          {/* Guests Popover */}
          <div className="relative col-span-2">
            <button
              type="button"
              onClick={() => setGuestOpen((prev) => !prev)}
              className="w-full flex items-center justify-between gap-2 rounded-lg px-3 py-2 hover:bg-ivory/75 transition-colors text-left border-r border-obsidian/10"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Users className="h-4 w-4 text-brass shrink-0" />
                <div className="min-w-0">
                  <span className="block text-[11px] font-semibold text-obsidian">
                    Guests
                  </span>
                  <span className="block text-xs text-umber truncate">
                    {guestSummary}
                  </span>
                </div>
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-driftwood shrink-0" />
            </button>

            {guestOpen && (
              <div className="absolute left-0 bottom-full lg:top-full lg:bottom-auto z-50 mb-2 lg:mt-2 lg:mb-0 w-64 rounded-xl bg-alabaster p-4 shadow-xl border border-obsidian/12 space-y-3.5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-obsidian">Adults</p>
                    <p className="text-[11px] text-driftwood">Ages 13+</p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setAdults(Math.max(1, adults - 1))}
                      aria-label="Decrease adults"
                      className="h-7 w-7 rounded-md border border-obsidian/15 flex items-center justify-center text-obsidian hover:bg-ivory"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-4 text-center font-mono text-xs font-semibold">
                      {adults}
                    </span>
                    <button
                      type="button"
                      onClick={() => setAdults(Math.min(8, adults + 1))}
                      aria-label="Increase adults"
                      className="h-7 w-7 rounded-md border border-obsidian/15 flex items-center justify-center text-obsidian hover:bg-ivory"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-obsidian/10 pt-3">
                  <div>
                    <p className="text-xs font-semibold text-obsidian">Children</p>
                    <p className="text-[11px] text-driftwood">Ages 0–12</p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setChildrenCount(Math.max(0, childrenCount - 1))}
                      aria-label="Decrease children"
                      className="h-7 w-7 rounded-md border border-obsidian/15 flex items-center justify-center text-obsidian hover:bg-ivory"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-4 text-center font-mono text-xs font-semibold">
                      {childrenCount}
                    </span>
                    <button
                      type="button"
                      onClick={() => setChildrenCount(Math.min(4, childrenCount + 1))}
                      aria-label="Increase children"
                      className="h-7 w-7 rounded-md border border-obsidian/15 flex items-center justify-center text-obsidian hover:bg-ivory"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Rooms Selector */}
          <label className="col-span-2 flex items-center gap-2.5 rounded-lg px-2 py-2 hover:bg-ivory/75 transition-colors cursor-pointer">
            <BedDouble className="h-4 w-4 text-brass shrink-0" />
            <div className="min-w-0 flex-1">
              <span className="block text-[11px] font-semibold text-obsidian">
                Rooms
              </span>
              <select
                aria-label="Number of Rooms"
                value={roomsCount}
                onChange={(e) => setRoomsCount(Number(e.target.value))}
                className="w-full bg-transparent text-xs text-umber focus:outline-none cursor-pointer"
              >
                {[1, 2, 3, 4, 5].map((num) => (
                  <option key={num} value={num}>
                    {num} Room{num > 1 ? "s" : ""} · {nights}N
                  </option>
                ))}
              </select>
            </div>
          </label>

          {/* Primary CTA */}
          <div className="col-span-2 flex justify-end">
            <button
              type="button"
              onClick={() => openBooking()}
              className="native-tap w-full inline-flex items-center justify-center gap-2 rounded-lg bg-deep-sea hover:bg-midnight px-4 py-3 text-xs font-semibold tracking-wide text-alabaster transition-colors shadow-sm"
            >
              <span>Check Availability</span>
              <ArrowRight className="h-3.5 w-3.5 text-brass shrink-0" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Stacked Panel (< lg) */}
      <div className="lg:hidden rounded-xl bg-alabaster shadow-[0_14px_36px_-10px_rgba(16,45,47,0.18)] border border-obsidian/10 p-3.5 space-y-2.5">
        <div className="grid grid-cols-2 gap-2.5">
          <label className="rounded-lg bg-ivory/70 border border-obsidian/10 px-3 py-2 cursor-pointer">
            <span className="flex items-center gap-1.5 text-[11px] font-semibold text-obsidian">
              <Calendar className="h-3.5 w-3.5 text-brass shrink-0" />
              Check-in
            </span>
            <input
              type="date"
              aria-label="Check-in Date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="mt-1 w-full bg-transparent text-xs text-umber focus:outline-none"
            />
          </label>

          <label className="rounded-lg bg-ivory/70 border border-obsidian/10 px-3 py-2 cursor-pointer">
            <span className="flex items-center gap-1.5 text-[11px] font-semibold text-obsidian">
              <Calendar className="h-3.5 w-3.5 text-brass shrink-0" />
              Check-out
            </span>
            <input
              type="date"
              aria-label="Check-out Date"
              value={checkOut}
              min={checkIn}
              onChange={(e) => setCheckOut(e.target.value)}
              className="mt-1 w-full bg-transparent text-xs text-umber focus:outline-none"
            />
          </label>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => openBooking()}
            className="rounded-lg bg-ivory/70 border border-obsidian/10 px-3 py-2 text-left flex items-center justify-between gap-1.5"
          >
            <div className="min-w-0">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold text-obsidian">
                <Users className="h-3.5 w-3.5 text-brass shrink-0" />
                Guests
              </span>
              <span className="mt-0.5 block text-xs text-umber truncate">
                {guestSummary}
              </span>
            </div>
            <ChevronDown className="h-3.5 w-3.5 text-driftwood shrink-0" />
          </button>

          <label className="rounded-lg bg-ivory/70 border border-obsidian/10 px-3 py-2 cursor-pointer">
            <span className="flex items-center gap-1.5 text-[11px] font-semibold text-obsidian">
              <BedDouble className="h-3.5 w-3.5 text-brass shrink-0" />
              Rooms
            </span>
            <select
              aria-label="Number of Rooms"
              value={roomsCount}
              onChange={(e) => setRoomsCount(Number(e.target.value))}
              className="mt-0.5 w-full bg-transparent text-xs text-umber focus:outline-none"
            >
              {[1, 2, 3, 4, 5].map((num) => (
                <option key={num} value={num}>
                  {num} Room{num > 1 ? "s" : ""} · {nights}N
                </option>
              ))}
            </select>
          </label>
        </div>

        <button
          type="button"
          onClick={() => openBooking()}
          className="native-tap w-full inline-flex items-center justify-center gap-2 rounded-lg bg-deep-sea hover:bg-midnight py-3 px-4 text-xs font-semibold tracking-wide text-alabaster transition-colors"
        >
          <span>Check Availability</span>
          <ArrowRight className="h-3.5 w-3.5 text-brass" />
        </button>
      </div>
    </div>
  );
}
