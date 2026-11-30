export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function isGaEnabled(): boolean {
  return Boolean(GA_MEASUREMENT_ID);
}

export function trackPageView(url: string, title?: string): void {
  if (typeof window === "undefined" || !GA_MEASUREMENT_ID || !window.gtag) {
    return;
  }
  window.gtag("event", "page_view", {
    page_location: url,
    page_path: new URL(url, window.location.origin).pathname,
    page_title: title || document.title,
  });
}

export function trackEvent(
  eventName: string,
  params: Record<string, string | number | boolean | undefined> = {}
): void {
  if (typeof window === "undefined" || !GA_MEASUREMENT_ID || !window.gtag) {
    return;
  }
  window.gtag("event", eventName, params);
}

export function trackViewRoom(roomId: string, roomName: string, rate: number): void {
  trackEvent("view_item", {
    currency: "INR",
    value: rate,
    item_id: roomId,
    item_name: roomName,
    item_category: "Hotel Room",
  });
}

export function trackBeginBooking(
  roomId: string,
  roomName: string,
  estimatedTotal: number,
  nights: number,
  roomsCount: number
): void {
  trackEvent("begin_checkout", {
    currency: "INR",
    value: estimatedTotal,
    item_id: roomId,
    item_name: roomName,
    nights,
    rooms: roomsCount,
  });
}

export function trackGenerateLead(
  source: "booking_sheet" | "contact_form",
  roomName: string,
  estimatedValue?: number
): void {
  trackEvent("generate_lead", {
    currency: "INR",
    value: estimatedValue,
    lead_source: source,
    room_category: roomName,
  });
}

export function trackContactClick(
  channel: "whatsapp" | "phone" | "maps" | "email",
  locationPath: string
): void {
  trackEvent("contact_click", {
    contact_channel: channel,
    page_path: locationPath,
  });
}
