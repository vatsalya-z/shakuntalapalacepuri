"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, PhoneCall } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { HOTEL_BRAND, SUITES } from "@/lib/hotel-data";
import { trackGenerateLead } from "@/lib/analytics";

export function ContactFormCard() {
  const [guestName, setGuestName] = useState("");
  const [phone, setPhone] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [suiteName, setSuiteName] = useState<string>(SUITES[0].name);
  const [guests, setGuests] = useState("2 Adults");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const messageBody = [
    "Namaste Shakuntala Palace Puri Desk,",
    guestName ? `Name: ${guestName}` : null,
    phone ? `Phone: ${phone}` : null,
    `Room Preference: ${suiteName}`,
    checkIn ? `Check-in: ${checkIn}` : null,
    checkOut ? `Check-out: ${checkOut}` : null,
    `Guests: ${guests}`,
    notes ? `Notes: ${notes}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl = `${HOTEL_BRAND.contact.whatsappUrl}?text=${encodeURIComponent(
    messageBody
  )}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    trackGenerateLead("contact_form", suiteName);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(messageBody);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-3xl bg-alabaster p-6 sm:p-8 hairline-border shadow-[0_20px_50px_-20px_rgba(27,23,20,0.16)]">
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-terracotta">
        Direct Reservation Inquiry
      </p>
      <h2 className="font-serif text-3xl text-obsidian mt-1.5">
        Message Our Front Desk
      </h2>
      <p className="mt-2 text-sm text-umber font-light">
        Share your dates and preferences—your inquiry sends directly to our
        hotel WhatsApp concierge with zero OTA delays.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block space-y-1.5">
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-driftwood">
              Your Full Name *
            </span>
            <input
              type="text"
              required
              value={guestName}
              onChange={(e) => {
                setGuestName(e.target.value);
                setSubmitted(false);
              }}
              placeholder="e.g. Rajesh Mohapatra"
              className="w-full rounded-xl bg-ivory px-4 py-3 text-sm text-obsidian hairline-border focus:outline-none focus:border-brass"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-driftwood">
              Phone / WhatsApp Number *
            </span>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                setSubmitted(false);
              }}
              placeholder="+91 98XXXXXXXX"
              className="w-full rounded-xl bg-ivory px-4 py-3 text-sm text-obsidian hairline-border focus:outline-none focus:border-brass"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block space-y-1.5">
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-driftwood">
              Check-In Date
            </span>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => {
                setCheckIn(e.target.value);
                setSubmitted(false);
              }}
              className="w-full rounded-xl bg-ivory px-4 py-3 text-sm text-obsidian hairline-border focus:outline-none focus:border-brass"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-driftwood">
              Check-Out Date
            </span>
            <input
              type="date"
              value={checkOut}
              min={checkIn}
              onChange={(e) => {
                setCheckOut(e.target.value);
                setSubmitted(false);
              }}
              className="w-full rounded-xl bg-ivory px-4 py-3 text-sm text-obsidian hairline-border focus:outline-none focus:border-brass"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block space-y-1.5">
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-driftwood">
              Room Preference
            </span>
            <select
              value={suiteName}
              onChange={(e) => setSuiteName(e.target.value)}
              className="w-full rounded-xl bg-ivory px-4 py-3 text-sm text-obsidian hairline-border focus:outline-none focus:border-brass"
            >
              {SUITES.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name} (From ₹{s.directRateFrom.toLocaleString("en-IN")})
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-1.5">
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-driftwood">
              Guests
            </span>
            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="w-full rounded-xl bg-ivory px-4 py-3 text-sm text-obsidian hairline-border focus:outline-none focus:border-brass"
            >
              <option value="1 Adult">1 Adult</option>
              <option value="2 Adults">2 Adults</option>
              <option value="2 Adults, 1 Child">2 Adults, 1 Child</option>
              <option value="3 Adults">3 Adults</option>
              <option value="Family / 4+ Guests">Family / 4+ Guests</option>
            </select>
          </label>
        </div>

        <label className="block space-y-1.5">
          <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-driftwood">
            Arrival Time, Lift / Parking or Pickup Notes
          </span>
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g. Arriving via Puri Express at 6:30 AM, need station pickup or lower-floor room for elders."
            className="w-full rounded-xl bg-ivory px-4 py-3 text-sm text-obsidian hairline-border focus:outline-none focus:border-brass resize-none"
          />
        </label>

        {!submitted ? (
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="submit"
              className="native-tap flex-1 rounded-full bg-deep-sea py-4 px-6 text-xs font-semibold uppercase tracking-[0.18em] text-alabaster hover:bg-lagoon transition-colors"
            >
              Prepare Direct Inquiry
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="native-tap inline-flex items-center justify-center gap-2 rounded-full bg-[#1E7E4C] hover:bg-[#17683E] py-4 px-6 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Send on WhatsApp
            </a>
          </div>
        ) : (
          <div className="rounded-2xl bg-sand/85 p-5 hairline-border space-y-3">
            <p className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-deep-sea font-semibold">
              <Check className="h-4 w-4 text-[#1E7E4C]" />
              Inquiry Ready for Instant Dispatch
            </p>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="native-tap flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#1E7E4C] py-3.5 px-4 text-xs font-semibold uppercase tracking-[0.16em] text-white"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Open in WhatsApp
              </a>
              <a
                href={HOTEL_BRAND.contact.primaryPhoneHref}
                className="native-tap inline-flex items-center justify-center gap-2 rounded-xl bg-deep-sea py-3.5 px-4 text-xs font-medium uppercase tracking-[0.16em] text-alabaster"
              >
                <PhoneCall className="h-4 w-4 text-brass" />
                Call Now
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="native-tap inline-flex items-center justify-center gap-2 rounded-xl bg-alabaster py-3.5 px-4 text-xs font-mono uppercase tracking-[0.14em] text-obsidian hairline-border"
              >
                <Copy className="h-3.5 w-3.5" />
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
