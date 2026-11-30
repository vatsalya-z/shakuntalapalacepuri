"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, PhoneCall } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { HOTEL_BRAND } from "@/lib/hotel-data";
import { useBooking } from "@/components/booking/BookingContext";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Rooms", href: "/rooms" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { openBooking } = useBooking();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 pt-safe ${
        scrolled || mobileMenuOpen
          ? "bg-midnight/98 backdrop-blur-md border-b border-alabaster/12 text-alabaster shadow-[0_10px_30px_-14px_rgba(16,45,47,0.45)]"
          : "bg-transparent text-alabaster"
      }`}
    >
      <div className="mx-auto flex h-16 md:h-[72px] max-w-[1380px] items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Brand Wordmark matching Image 3 */}
        <Link
          href="/"
          className={`flex flex-col leading-none group focus:outline-none shrink-0 whitespace-nowrap ${
            !scrolled ? "drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)]" : ""
          }`}
          aria-label="Shakuntala Palace"
        >
          <span className="font-serif text-lg sm:text-xl md:text-[22px] font-medium tracking-[0.06em] uppercase text-alabaster">
            Shakuntala Palace
          </span>
          <span className="mt-0.5 text-[9px] font-mono uppercase tracking-[0.28em] text-brass">
            Puri, Odisha, India
          </span>
        </Link>

        {/* Desktop Multi-Page Navigation (1024px+) */}
        <nav
          aria-label="Primary Navigation"
          className={`hidden lg:flex items-center gap-5 xl:gap-7 ${
            !scrolled ? "drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)]" : ""
          }`}
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1.5 text-xs font-medium tracking-[0.06em] whitespace-nowrap transition-colors ${
                  isActive
                    ? "text-brass font-semibold"
                    : "text-ivory/90 hover:text-brass"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[1.5px] bg-brass"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Primary CTA */}
        <div className="hidden lg:flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={() => openBooking()}
            className="native-tap rounded-md bg-brass hover:bg-[#a88a55] px-5 py-2.5 text-xs font-semibold tracking-wide text-midnight whitespace-nowrap transition-colors shadow-sm"
          >
            Book Your Stay
          </button>
        </div>

        {/* Tablet & Mobile Menu Trigger (< 1024px) */}
        <div className="flex lg:hidden items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => openBooking()}
            className="hidden sm:inline-flex native-tap rounded-md bg-brass hover:bg-[#a88a55] px-4 py-2 text-xs font-semibold tracking-wide text-midnight whitespace-nowrap transition-colors shadow-sm"
          >
            Book Your Stay
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            className="native-tap h-10 w-10 rounded-md flex items-center justify-center text-alabaster hover:bg-alabaster/10 transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Slide-Down Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-midnight border-t border-alabaster/10 px-5 py-5 space-y-4">
          <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((item, idx) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              const isOddLastItem =
                NAV_LINKS.length % 2 === 1 && idx === NAV_LINKS.length - 1;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isOddLastItem ? "col-span-2 text-center" : ""
                  } ${
                    isActive
                      ? "bg-brass text-midnight font-semibold"
                      : "bg-deep-sea/70 text-ivory/90 hover:bg-deep-sea"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="pt-2 border-t border-alabaster/10 grid grid-cols-1 gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openBooking();
              }}
              className="native-tap w-full rounded-lg bg-brass py-3 text-xs font-semibold uppercase tracking-[0.14em] text-midnight"
            >
              Book Your Stay
            </button>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={HOTEL_BRAND.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="native-tap flex items-center justify-center gap-1.5 rounded-lg bg-emerald-wa py-2.5 text-xs font-medium text-white"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                WhatsApp
              </a>
              <a
                href={HOTEL_BRAND.contact.primaryPhoneHref}
                className="native-tap flex items-center justify-center gap-1.5 rounded-lg border border-alabaster/20 py-2.5 text-xs font-medium text-alabaster"
              >
                <PhoneCall className="h-3.5 w-3.5 text-brass" />
                Call Desk
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
