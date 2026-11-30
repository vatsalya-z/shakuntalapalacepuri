"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import {
  X,
  Check,
  Calendar,
  Users,
  PhoneCall,
  Copy,
  Sparkles,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { HOTEL_BRAND, SUITES } from "@/lib/hotel-data";
import { useBooking } from "./BookingContext";

export function BookingBottomSheet() {
  const {
    checkIn,
    checkOut,
    adults,
    childrenCount,
    roomsCount,
    selectedSuiteId,
    selectedSuite,
    nights,
    estimatedTotal,
    isSheetOpen,
    isConfirmed,
    setCheckIn,
    setCheckOut,
    setAdults,
    setChildrenCount,
    setRoomsCount,
    setSelectedSuiteId,
    closeBooking,
    confirmRequest,
    resetConfirmation,
    whatsappBookingUrl,
  } = useBooking();

  const [copied, setCopied] = useState(false);

  // Lock background scroll cleanly when sheet is open
  useEffect(() => {
    if (!isSheetOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeBooking();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isSheetOpen, closeBooking]);

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.y > 110 || info.velocity.y > 450) {
      closeBooking();
    }
  };

  const handleCopySummary = async () => {
    const text = `Shakuntala Palace Puri Reservation Request\nSuite: ${selectedSuite.name}\nDates: ${checkIn} to ${checkOut} (${nights} nights)\nGuests: ${adults} Adults, ${childrenCount} Children\nDirect Est.: ₹${estimatedTotal.toLocaleString("en-IN")}\nContact: ${HOTEL_BRAND.contact.primaryPhone}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {isSheetOpen && (
        <div
          className="fixed inset-0 z-[90] flex items-end md:items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-sheet-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={closeBooking}
            className="absolute inset-0 bg-obsidian/55 backdrop-blur-xs"
          />

          {/* Android-Native Bottom Sheet (Mobile) / Architectural Dialog (Desktop) */}
          <motion.div
            initial={{ y: "100%", opacity: 0.9 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0.9 }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.45 }}
            onDragEnd={handleDragEnd}
            className="relative w-full md:max-w-xl rounded-t-[28px] md:rounded-3xl bg-alabaster text-obsidian shadow-2xl hairline-border max-h-[92svh] overflow-y-auto no-scrollbar pb-safe"
          >
            {/* Mobile Drag Handle */}
            <div className="sticky top-0 z-10 bg-alabaster/95 backdrop-blur-md px-5 pt-3 pb-3 border-b border-obsidian/10">
              <div className="mx-auto mb-3 h-1.5 w-11 rounded-full bg-obsidian/20 md:hidden" />
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-driftwood">
                    Direct Palace Concierge
                  </p>
                  <h2
                    id="booking-sheet-title"
                    className="font-serif text-2xl font-medium text-obsidian"
                  >
                    Reserve Your Sanctuary
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={closeBooking}
                  aria-label="Close booking panel"
                  className="native-tap h-10 w-10 rounded-full bg-sand/70 flex items-center justify-center text-obsidian hover:bg-sand"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="p-5 space-y-5">
              {!isConfirmed ? (
                <>
                  {/* Suite Picker */}
                  <div>
                    <p className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.2em] text-driftwood mb-2.5">
                      <Sparkles className="h-3.5 w-3.5 text-brass" />
                      Select Sanctuary
                    </p>
                    <div className="grid grid-cols-1 gap-2.5">
                      {SUITES.map((suite) => {
                        const active = suite.id === selectedSuiteId;
                        return (
                          <button
                            key={suite.id}
                            type="button"
                            onClick={() => setSelectedSuiteId(suite.id)}
                            className={`native-tap flex items-center justify-between rounded-2xl p-3.5 text-left transition-all ${
                              active
                                ? "bg-deep-sea text-alabaster shadow-md"
                                : "bg-ivory hover:bg-sand/70 text-obsidian hairline-border"
                            }`}
                          >
                            <div className="pr-3">
                              <p className="font-serif text-lg font-medium leading-tight">
                                {suite.name}
                              </p>
                              <p
                                className={`text-xs mt-1 ${
                                  active ? "text-ivory/75" : "text-umber"
                                }`}
                              >
                                {suite.sizeSqFt} sq.ft · {suite.balconyNote}
                              </p>
                            </div>
                            <div className="text-right shrink-0">
                              <p className="font-mono text-sm font-medium text-brass">
                                ₹{suite.directRateFrom.toLocaleString("en-IN")}
                              </p>
                              <p
                                className={`text-[10px] ${
                                  active ? "text-ivory/65" : "text-driftwood"
                                }`}
                              >
                                per night
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Dates */}
                  <div className="grid grid-cols-2 gap-3">
                    <label className="rounded-2xl bg-ivory p-3.5 hairline-border cursor-pointer">
                      <span className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.2em] text-driftwood">
                        <Calendar className="h-3 w-3 text-brass" />
                        Check-In
                      </span>
                      <input
                        type="date"
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="mt-1.5 w-full bg-transparent text-sm font-medium text-obsidian focus:outline-none"
                      />
                    </label>

                    <label className="rounded-2xl bg-ivory p-3.5 hairline-border cursor-pointer">
                      <span className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.2em] text-driftwood">
                        <Calendar className="h-3 w-3 text-brass" />
                        Check-Out
                      </span>
                      <input
                        type="date"
                        value={checkOut}
                        min={checkIn}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="mt-1.5 w-full bg-transparent text-sm font-medium text-obsidian focus:outline-none"
                      />
                    </label>
                  </div>

                  {/* Guests Stepper */}
                  <div className="rounded-2xl bg-ivory p-4 hairline-border space-y-3">
                    <p className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.2em] text-driftwood">
                      <Users className="h-3 w-3 text-brass" />
                      Guest Occupancy
                    </p>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-obsidian">
                          Adults
                        </p>
                        <p className="text-xs text-driftwood">
                          Max {selectedSuite.maxOccupancy * roomsCount} guests across {roomsCount} room{roomsCount > 1 ? "s" : ""}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setAdults(Math.max(1, adults - 1))}
                          aria-label="Decrease adults"
                          className="native-tap h-10 w-10 rounded-full bg-alabaster hairline-border flex items-center justify-center text-base"
                        >
                          −
                        </button>
                        <span className="w-5 text-center font-mono text-sm">
                          {adults}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setAdults(
                              Math.min(selectedSuite.maxOccupancy * roomsCount, adults + 1)
                            )
                          }
                          aria-label="Increase adults"
                          className="native-tap h-10 w-10 rounded-full bg-alabaster hairline-border flex items-center justify-center text-base"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-obsidian/10 pt-3">
                      <div>
                        <p className="text-sm font-medium text-obsidian">
                          Children
                        </p>
                        <p className="text-xs text-driftwood">Ages 0–12</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            setChildrenCount(Math.max(0, childrenCount - 1))
                          }
                          aria-label="Decrease children"
                          className="native-tap h-10 w-10 rounded-full bg-alabaster hairline-border flex items-center justify-center text-base"
                        >
                          −
                        </button>
                        <span className="w-5 text-center font-mono text-sm">
                          {childrenCount}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setChildrenCount(Math.min(3, childrenCount + 1))
                          }
                          aria-label="Increase children"
                          className="native-tap h-10 w-10 rounded-full bg-alabaster hairline-border flex items-center justify-center text-base"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-obsidian/10 pt-3">
                      <div>
                        <p className="text-sm font-medium text-obsidian">
                          Rooms
                        </p>
                        <p className="text-xs text-driftwood">Up to 5 rooms</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setRoomsCount(Math.max(1, roomsCount - 1))}
                          aria-label="Decrease rooms"
                          className="native-tap h-10 w-10 rounded-full bg-alabaster hairline-border flex items-center justify-center text-base"
                        >
                          −
                        </button>
                        <span className="w-5 text-center font-mono text-sm">
                          {roomsCount}
                        </span>
                        <button
                          type="button"
                          onClick={() => setRoomsCount(Math.min(5, roomsCount + 1))}
                          aria-label="Increase rooms"
                          className="native-tap h-10 w-10 rounded-full bg-alabaster hairline-border flex items-center justify-center text-base"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Direct Stay Summary & Primary Action */}
                  <div className="rounded-2xl bg-sand/75 p-4 flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-driftwood">
                        {nights} Night{nights > 1 ? "s" : ""} · {roomsCount} Room{roomsCount > 1 ? "s" : ""} · Estimate
                      </p>
                      <p className="font-serif text-2xl font-semibold text-obsidian mt-0.5">
                        ₹{estimatedTotal.toLocaleString("en-IN")}
                      </p>
                      <p className="text-[11px] text-umber">
                        Zero OTA fees · Priority balcony allocation
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={confirmRequest}
                      className="native-tap rounded-xl bg-deep-sea px-5 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-alabaster hover:bg-lagoon transition-colors"
                    >
                      Continue
                    </button>
                  </div>
                </>
              ) : (
                /* Direct Concierge Dispatch State */
                <div className="space-y-4">
                  <div className="rounded-2xl bg-deep-sea p-5 text-alabaster">
                    <div className="flex items-center gap-2 text-brass text-xs font-mono uppercase tracking-[0.2em]">
                      <Check className="h-4 w-4" />
                      Stay Brief Prepared
                    </div>
                    <h3 className="font-serif text-2xl mt-2">
                      {selectedSuite.name}
                    </h3>
                    <p className="text-sm text-ivory/80 mt-1">
                      {checkIn} → {checkOut} ({nights} night
                      {nights > 1 ? "s" : ""}) · {adults} Adult
                      {adults > 1 ? "s" : ""}
                      {childrenCount > 0 ? `, ${childrenCount} Children` : ""}
                    </p>
                    <p className="mt-3 font-mono text-sm text-brass">
                      Estimated Direct Tariff: ₹
                      {estimatedTotal.toLocaleString("en-IN")}
                    </p>
                  </div>

                  <p className="text-sm text-umber leading-relaxed">
                    Connect directly with our Gopal Ballabh Road front desk for
                    instant room confirmation, Rath Yatra / festive availability,
                    or Puri Station pickup:
                  </p>

                  <div className="grid grid-cols-1 gap-2.5">
                    <a
                      href={whatsappBookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="native-tap flex items-center justify-center gap-2.5 rounded-xl bg-deep-sea py-4 text-sm font-medium text-alabaster hover:bg-lagoon transition-colors"
                    >
                      <WhatsAppIcon className="h-4 w-4 text-brass" />
                      Confirm via WhatsApp Concierge
                    </a>

                    <a
                      href={HOTEL_BRAND.contact.primaryPhoneHref}
                      className="native-tap flex items-center justify-center gap-2.5 rounded-xl bg-sand py-3.5 text-sm font-medium text-obsidian hairline-border"
                    >
                      <PhoneCall className="h-4 w-4 text-terracotta" />
                      Call Reservations ({HOTEL_BRAND.contact.primaryPhone})
                    </a>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="native-tap flex items-center justify-center gap-2 rounded-xl bg-ivory py-3 text-xs font-mono uppercase tracking-[0.16em] text-umber hairline-border"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      {copied ? "Stay Summary Copied" : "Copy Stay Summary"}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={resetConfirmation}
                    className="w-full py-2 text-xs text-driftwood underline underline-offset-4"
                  >
                    Modify dates or suite selection
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
