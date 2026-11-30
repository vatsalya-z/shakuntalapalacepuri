"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { HOTEL_BRAND, SUITES, type SuiteCategory } from "@/lib/hotel-data";
import {
  trackBeginBooking,
  trackGenerateLead,
  trackViewRoom,
} from "@/lib/analytics";

interface BookingContextValue {
  checkIn: string;
  checkOut: string;
  adults: number;
  childrenCount: number;
  roomsCount: number;
  selectedSuiteId: string;
  selectedSuite: SuiteCategory;
  nights: number;
  estimatedTotal: number;
  isSheetOpen: boolean;
  isConfirmed: boolean;
  setCheckIn: (value: string) => void;
  setCheckOut: (value: string) => void;
  setAdults: (value: number) => void;
  setChildrenCount: (value: number) => void;
  setRoomsCount: (value: number) => void;
  setSelectedSuiteId: (id: string) => void;
  openBooking: (suiteId?: string) => void;
  closeBooking: () => void;
  confirmRequest: () => void;
  resetConfirmation: () => void;
  whatsappBookingUrl: string;
  buildRoomWhatsAppUrl: (roomName?: string) => string;
}

const BookingContext = createContext<BookingContextValue | null>(null);

function formatIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function addDays(dateStr: string, days: number): string {
  const base = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(base.getTime())) return dateStr;
  base.setDate(base.getDate() + days);
  return formatIsoDate(base);
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [checkIn, setCheckInState] = useState<string>("2026-12-01");
  const [checkOut, setCheckOutState] = useState<string>("2026-12-03");
  const [adults, setAdults] = useState<number>(2);
  const [childrenCount, setChildrenCount] = useState<number>(0);
  const [roomsCount, setRoomsCount] = useState<number>(1);
  const [selectedSuiteId, setSelectedSuiteId] = useState<string>(SUITES[0].id);
  const [isSheetOpen, setIsSheetOpen] = useState<boolean>(false);
  const [isConfirmed, setIsConfirmed] = useState<boolean>(false);

  // Initialize relative to visitor's actual local date after hydration
  useEffect(() => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    const plusThree = new Date(today);
    plusThree.setDate(today.getDate() + 3);

    setCheckInState(formatIsoDate(tomorrow));
    setCheckOutState(formatIsoDate(plusThree));
  }, []);

  const setCheckIn = useCallback(
    (value: string) => {
      setCheckInState(value);
      setIsConfirmed(false);
      if (value >= checkOut) {
        setCheckOutState(addDays(value, 1));
      }
    },
    [checkOut]
  );

  const setCheckOut = useCallback(
    (value: string) => {
      setIsConfirmed(false);
      if (value <= checkIn) {
        setCheckOutState(addDays(checkIn, 1));
      } else {
        setCheckOutState(value);
      }
    },
    [checkIn]
  );

  const selectedSuite = useMemo(
    () => SUITES.find((s) => s.id === selectedSuiteId) ?? SUITES[0],
    [selectedSuiteId]
  );

  const nights = useMemo(() => {
    const start = new Date(`${checkIn}T00:00:00`);
    const end = new Date(`${checkOut}T00:00:00`);
    const diff = Math.round(
      (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
    );
    return Number.isFinite(diff) && diff > 0 ? diff : 1;
  }, [checkIn, checkOut]);

  const estimatedTotal = useMemo(
    () => selectedSuite.directRateFrom * nights * roomsCount,
    [selectedSuite.directRateFrom, nights, roomsCount]
  );

  const openBooking = useCallback(
    (suiteId?: string) => {
      const target = suiteId
        ? SUITES.find((s) => s.id === suiteId) ?? selectedSuite
        : selectedSuite;
      if (suiteId) {
        setSelectedSuiteId(suiteId);
      }
      setIsConfirmed(false);
      setIsSheetOpen(true);
      trackViewRoom(target.id, target.name, target.directRateFrom);
      trackBeginBooking(
        target.id,
        target.name,
        target.directRateFrom * nights * roomsCount,
        nights,
        roomsCount
      );
    },
    [selectedSuite, nights, roomsCount]
  );

  const closeBooking = useCallback(() => {
    setIsSheetOpen(false);
  }, []);

  const confirmRequest = useCallback(() => {
    setIsConfirmed(true);
    trackGenerateLead("booking_sheet", selectedSuite.name, estimatedTotal);
  }, [selectedSuite.name, estimatedTotal]);

  const resetConfirmation = useCallback(() => {
    setIsConfirmed(false);
  }, []);

  const buildRoomWhatsAppUrl = useCallback(
    (roomName?: string) => {
      const targetSuite = roomName ?? selectedSuite.name;
      const message = [
        `Namaste Shakuntala Palace Puri Concierge,`,
        `I would like to check room availability & direct tariff:`,
        `• Room Category: ${targetSuite}`,
        `• Check-in: ${checkIn}`,
        `• Check-out: ${checkOut} (${nights} night${nights > 1 ? "s" : ""})`,
        `• Occupancy: ${roomsCount} Room${roomsCount > 1 ? "s" : ""}, ${adults} Adult${adults > 1 ? "s" : ""}${
          childrenCount > 0
            ? `, ${childrenCount} Child${childrenCount > 1 ? "ren" : ""}`
            : ""
        }`,
      ].join("\n");
      return `${HOTEL_BRAND.contact.whatsappUrl}?text=${encodeURIComponent(
        message
      )}`;
    },
    [selectedSuite.name, checkIn, checkOut, nights, roomsCount, adults, childrenCount]
  );

  const whatsappBookingUrl = useMemo(() => {
    const message = [
      `Namaste Shakuntala Palace Puri Concierge,`,
      `I would like to request direct room availability & tariff:`,
      `• Room Category: ${selectedSuite.name}`,
      `• Rooms: ${roomsCount}`,
      `• Check-in: ${checkIn}`,
      `• Check-out: ${checkOut} (${nights} night${nights > 1 ? "s" : ""})`,
      `• Guests: ${adults} Adult${adults > 1 ? "s" : ""}${
        childrenCount > 0
          ? `, ${childrenCount} Child${childrenCount > 1 ? "ren" : ""}`
          : ""
      }`,
      `• Estimated Direct Tariff: ₹${estimatedTotal.toLocaleString("en-IN")}`,
    ].join("\n");
    return `${HOTEL_BRAND.contact.whatsappUrl}?text=${encodeURIComponent(
      message
    )}`;
  }, [
    selectedSuite.name,
    roomsCount,
    checkIn,
    checkOut,
    nights,
    adults,
    childrenCount,
    estimatedTotal,
  ]);

  const value: BookingContextValue = {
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
    openBooking,
    closeBooking,
    confirmRequest,
    resetConfirmation,
    whatsappBookingUrl,
    buildRoomWhatsAppUrl,
  };

  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking must be used within a BookingProvider");
  }
  return ctx;
}
