"use client";

import Link from "next/link";
import { ArrowRight, MapPin, Phone, Mail } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { HOTEL_BRAND } from "@/lib/hotel-data";
import { useBooking } from "@/components/booking/BookingContext";

export function Footer() {
  const { openBooking } = useBooking();

  return (
    <footer className="bg-midnight text-alabaster border-t border-alabaster/10 pb-24 md:pb-12 lg:pb-28 pt-14 sm:pt-16">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Structured Grid matching Image 3 */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-alabaster/12">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-3">
            <div className="leading-none">
              <p className="font-serif text-2xl font-medium uppercase tracking-[0.06em] text-alabaster">
                {HOTEL_BRAND.name}
              </p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.26em] text-brass">
                Puri, Odisha, India
              </p>
            </div>
            <p className="text-sm leading-relaxed text-ivory/72 max-w-sm pt-1">
              A refined coastal stay in the heart of Puri—steps from Golden
              Beach and within easy reach of sacred Shree Jagannath Temple.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <p className="font-sans text-xs font-semibold tracking-wider text-alabaster">
              Quick Links
            </p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-xs sm:text-sm text-ivory/78">
              <Link href="/" className="hover:text-brass transition-colors">
                Home
              </Link>
              <Link href="/about" className="hover:text-brass transition-colors">
                About Us
              </Link>
              <Link href="/rooms" className="hover:text-brass transition-colors">
                Rooms
              </Link>
              <Link href="/services" className="hover:text-brass transition-colors">
                Services
              </Link>
              <Link href="/gallery" className="hover:text-brass transition-colors">
                Gallery
              </Link>
              <Link href="/blog" className="hover:text-brass transition-colors">
                Blog
              </Link>
              <Link href="/contact" className="hover:text-brass transition-colors">
                Contact
              </Link>
            </div>
          </div>

          {/* Contact Us */}
          <div className="md:col-span-3 space-y-3">
            <p className="font-sans text-xs font-semibold tracking-wider text-alabaster">
              Contact Us
            </p>
            <div className="space-y-2.5 text-xs sm:text-sm text-ivory/80">
              <p className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-brass shrink-0 mt-0.5" />
                <span>{HOTEL_BRAND.address.full}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-brass shrink-0" />
                <a
                  href={HOTEL_BRAND.contact.primaryPhoneHref}
                  className="hover:text-brass transition-colors"
                >
                  {HOTEL_BRAND.contact.primaryPhone}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-brass shrink-0" />
                <a
                  href={`mailto:${HOTEL_BRAND.contact.email}`}
                  className="hover:text-brass transition-colors break-all"
                >
                  {HOTEL_BRAND.contact.email}
                </a>
              </p>
            </div>
          </div>

          {/* Direct Booking & WhatsApp Column */}
          <div className="md:col-span-2 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => openBooking()}
              className="native-tap w-full inline-flex items-center justify-center gap-2 rounded-lg bg-brass hover:bg-[#a88a55] px-4 py-3 text-xs font-semibold tracking-wide text-midnight transition-colors"
            >
              <span>Book Your Stay</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <a
              href={HOTEL_BRAND.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="native-tap w-full inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-wa hover:bg-[#16663a] px-4 py-3 text-xs font-semibold tracking-wide text-white transition-colors"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </div>

        {/* Legal & Map Utility Row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 pr-14 sm:pr-0 md:pr-20 text-[11px] text-ivory/55 font-mono">
          <p>
            © {new Date().getFullYear()} {HOTEL_BRAND.fullName} (
            {HOTEL_BRAND.host}). All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/rooms#policies" className="hover:text-brass">
              Check-In &amp; Cancellation Policy
            </Link>
            <a
              href={HOTEL_BRAND.gmbUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brass"
            >
              Google Maps
            </a>
            <a href="/sitemap.xml" className="hover:text-brass">
              Sitemap
            </a>
            <a href="/llms.txt" className="hover:text-brass">
              llms.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
