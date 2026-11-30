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

const ROOM_COUNTS = [1, 2, 3, 4, 5] as const;

function formatGuestSummary(
  adults: number,
  childrenCount: number,
  compact = false
): string {
  const adultLabel = `${adults} Adult${adults > 1 ? "s" : ""}`;
  if (compact) {
    return childrenCount > 0
      ? `${adultLabel} · ${childrenCount} Ch.`
      : adultLabel;
  }
  const childLabel =
    childrenCount > 0
      ? `, ${childrenCount} Child${childrenCount > 1 ? "ren" : ""}`
      : ", 0 Children";
  return `${adultLabel}${childLabel}`;
}

interface GuestCounterRowProps {
  label: string;
  subtitle: string;
  value: number;
  min: number;
  max: number;
  onChange: (next: number) => void;
  withBorder?: boolean;
}

function GuestCounterRow({
  label,
  subtitle,
  value,
  min,
  max,
  onChange,
  withBorder = false,
}: GuestCounterRowProps) {
  return (
    <div
      className={`flex items-center justify-between ${
        withBorder ? "border-t border-obsidian/10 pt-3" : ""
      }`}
    >
      <div>
        <p className="text-xs font-semibold text-obsidian">{label}</p>
        <p className="text-[11px] text-driftwood">{subtitle}</p>
      </div>
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          aria-label={`Decrease ${label.toLowerCase()}`}
          className="h-7 w-7 rounded-md border border-obsidian/15 flex items-center justify-center text-obsidian hover:bg-ivory cursor-pointer"
        >
          <Minus className="h-3 w-3" />
        </button>
        <span className="w-4 text-center font-mono text-xs font-semibold">
          {value}
        </span>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          aria-label={`Increase ${label.toLowerCase()}`}
          className="h-7 w-7 rounded-md border border-obsidian/15 flex items-center justify-center text-obsidian hover:bg-ivory cursor-pointer"
        >
          <Plus className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}

/** Persistent desktop floating booking dock pinned cleanly above the bottom viewport edge. */
export function DesktopFloatingBookingBar() {
  const {
    checkIn,
    checkOut,
    adults,
    childrenCount,
    roomsCount,
    nights,
    isSheetOpen,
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
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setGuestOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!isSheetOpen) return;
    setGuestOpen(false);
    const activeEl = document.activeElement;
    if (
      activeEl instanceof HTMLElement &&
      popoverRef.current?.contains(activeEl)
    ) {
      activeEl.blur();
    }
  }, [isSheetOpen]);

  const guestSummary = formatGuestSummary(adults, childrenCount);

  return (
    <div
      role="region"
      aria-label="Quick stay availability search"
      inert={isSheetOpen}
      className={`hidden lg:block fixed inset-x-0 bottom-4 xl:bottom-5 z-40 px-6 lg:pr-28 xl:px-28 pointer-events-none transition-all duration-300 ${
        isSheetOpen ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
      }`}
    >
      <div
        ref={popoverRef}
        className={`mx-auto max-w-[1060px] ${
          isSheetOpen ? "pointer-events-none" : "pointer-events-auto"
        }`}
      >
        <div className="rounded-2xl bg-alabaster/95 backdrop-blur-xl shadow-[0_20px_50px_-12px_rgba(16,45,47,0.32),0_4px_16px_-4px_rgba(16,45,47,0.12)] border border-obsidian/12 ring-1 ring-alabaster/60 px-3.5 py-2.5">
          <div className="grid grid-cols-[minmax(0,0.98fr)_minmax(0,0.98fr)_minmax(0,1.22fr)_minmax(0,0.82fr)_auto] items-center gap-2">
            {/* Check-in */}
            <label
              htmlFor="desktop-check-in"
              className="flex items-center gap-2.5 rounded-xl px-2.5 xl:px-3 py-1.5 hover:bg-ivory/80 transition-colors cursor-pointer border-r border-obsidian/10"
            >
              <Calendar className="h-4 w-4 text-brass shrink-0" />
              <div className="min-w-0 flex-1">
                <span className="block text-[11px] font-semibold text-obsidian">
                  Check-in
                </span>
                <input
                  id="desktop-check-in"
                  name="checkIn"
                  type="date"
                  aria-label="Check-in Date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full bg-transparent text-xs text-umber focus:outline-none cursor-pointer"
                />
              </div>
            </label>

            {/* Check-out */}
            <label
              htmlFor="desktop-check-out"
              className="flex items-center gap-2.5 rounded-xl px-2.5 xl:px-3 py-1.5 hover:bg-ivory/80 transition-colors cursor-pointer border-r border-obsidian/10"
            >
              <Calendar className="h-4 w-4 text-brass shrink-0" />
              <div className="min-w-0 flex-1">
                <span className="block text-[11px] font-semibold text-obsidian">
                  Check-out
                </span>
                <input
                  id="desktop-check-out"
                  name="checkOut"
                  type="date"
                  aria-label="Check-out Date"
                  value={checkOut}
                  min={checkIn}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full bg-transparent text-xs text-umber focus:outline-none cursor-pointer"
                />
              </div>
            </label>

            {/* Guests Popover (Opens upward above bottom sticky bar) */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={guestOpen}
                onClick={() => setGuestOpen((prev) => !prev)}
                className="w-full flex items-center justify-between gap-2 rounded-xl px-3 py-1.5 hover:bg-ivory/80 transition-colors text-left border-r border-obsidian/10 cursor-pointer"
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
                <ChevronDown
                  className={`h-3.5 w-3.5 text-driftwood shrink-0 transition-transform duration-200 ${
                    guestOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {guestOpen && (
                <div className="absolute left-0 bottom-full z-50 mb-3 w-64 rounded-xl bg-alabaster p-4 shadow-2xl border border-obsidian/12 space-y-3.5">
                  <GuestCounterRow
                    label="Adults"
                    subtitle="Ages 13+"
                    value={adults}
                    min={1}
                    max={8}
                    onChange={setAdults}
                  />
                  <GuestCounterRow
                    label="Children"
                    subtitle="Ages 0–12"
                    value={childrenCount}
                    min={0}
                    max={4}
                    onChange={setChildrenCount}
                    withBorder
                  />
                </div>
              )}
            </div>

            {/* Rooms Selector */}
            <label
              htmlFor="desktop-rooms"
              className="flex items-center gap-2.5 rounded-xl px-2.5 py-1.5 hover:bg-ivory/80 transition-colors cursor-pointer"
            >
              <BedDouble className="h-4 w-4 text-brass shrink-0" />
              <div className="min-w-0 flex-1">
                <span className="block text-[11px] font-semibold text-obsidian">
                  Rooms
                </span>
                <select
                  id="desktop-rooms"
                  name="rooms"
                  aria-label="Number of Rooms"
                  value={roomsCount}
                  onChange={(e) => setRoomsCount(Number(e.target.value))}
                  className="w-full bg-transparent text-xs text-umber focus:outline-none cursor-pointer"
                >
                  {ROOM_COUNTS.map((num) => (
                    <option key={num} value={num}>
                      {num} Room{num > 1 ? "s" : ""} · {nights}N
                    </option>
                  ))}
                </select>
              </div>
            </label>

            {/* Primary CTA */}
            <div className="flex justify-end pl-1">
              <button
                type="button"
                onClick={() => openBooking()}
                className="native-tap whitespace-nowrap inline-flex items-center justify-center gap-2 rounded-xl bg-deep-sea hover:bg-midnight px-5 py-3 text-xs font-semibold tracking-wide text-alabaster transition-colors shadow-sm cursor-pointer"
              >
                <span>Check Availability</span>
                <ArrowRight className="h-3.5 w-3.5 text-brass shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Inline stacked booking bar for mobile and tablet viewports (< lg). */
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
    setRoomsCount,
    openBooking,
  } = useBooking();

  const guestSummary = formatGuestSummary(adults, childrenCount, true);

  return (
    <div className="w-full">
      {/* Mobile & Tablet Stacked Panel (< lg) */}
      <div className="lg:hidden rounded-xl bg-alabaster shadow-[0_14px_36px_-10px_rgba(16,45,47,0.18)] border border-obsidian/10 p-3.5 space-y-2.5">
        <div className="grid grid-cols-2 gap-2.5">
          <label
            htmlFor="mobile-check-in"
            className="rounded-lg bg-ivory/70 border border-obsidian/10 px-3 py-2 cursor-pointer"
          >
            <span className="flex items-center gap-1.5 text-[11px] font-semibold text-obsidian">
              <Calendar className="h-3.5 w-3.5 text-brass shrink-0" />
              Check-in
            </span>
            <input
              id="mobile-check-in"
              name="mobileCheckIn"
              type="date"
              aria-label="Check-in Date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="mt-1 w-full bg-transparent text-xs text-umber focus:outline-none"
            />
          </label>

          <label
            htmlFor="mobile-check-out"
            className="rounded-lg bg-ivory/70 border border-obsidian/10 px-3 py-2 cursor-pointer"
          >
            <span className="flex items-center gap-1.5 text-[11px] font-semibold text-obsidian">
              <Calendar className="h-3.5 w-3.5 text-brass shrink-0" />
              Check-out
            </span>
            <input
              id="mobile-check-out"
              name="mobileCheckOut"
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

          <label
            htmlFor="mobile-rooms"
            className="rounded-lg bg-ivory/70 border border-obsidian/10 px-3 py-2 cursor-pointer"
          >
            <span className="flex items-center gap-1.5 text-[11px] font-semibold text-obsidian">
              <BedDouble className="h-3.5 w-3.5 text-brass shrink-0" />
              Rooms
            </span>
            <select
              id="mobile-rooms"
              name="mobileRooms"
              aria-label="Number of Rooms"
              value={roomsCount}
              onChange={(e) => setRoomsCount(Number(e.target.value))}
              className="mt-0.5 w-full bg-transparent text-xs text-umber focus:outline-none"
            >
              {ROOM_COUNTS.map((num) => (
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
