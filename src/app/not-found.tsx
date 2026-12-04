import Link from "next/link";
import { ArrowRight, BedDouble, Compass, Home, PhoneCall } from "lucide-react";
import { HOTEL_BRAND } from "@/lib/hotel-data";
import { Reveal } from "@/components/motion/Reveal";

export default function NotFound() {
  return (
    <section className="min-h-[75svh] bg-ivory coastal-grain flex items-center pt-28 pb-20">
      <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-10 text-center space-y-6">
        <Reveal direction="zoom">
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-terracotta">
            404 · Page Not Found
          </p>
          <h1 className="mt-3 font-serif text-[clamp(2.25rem,5vw,3.75rem)] font-medium leading-[1.06] text-obsidian">
            This Coastal Path Seems Unlisted
          </h1>
          <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base leading-relaxed text-umber font-light">
            The page you requested may have moved or is no longer available.
            Explore our rooms near Golden Beach, guest concierge services, or
            reach our Gopal Ballabh Road front desk directly.
          </p>
        </Reveal>

        <Reveal
          direction="up"
          delay={0.12}
          className="flex flex-wrap items-center justify-center gap-3 pt-2"
        >
          <Link
            href="/"
            className="native-tap inline-flex items-center gap-2 rounded-full bg-deep-sea hover:bg-midnight px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-alabaster transition-colors"
          >
            <Home className="h-3.5 w-3.5 text-brass" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/rooms"
            className="native-tap inline-flex items-center gap-2 rounded-full bg-brass hover:bg-[#a88a55] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-midnight transition-colors"
          >
            <BedDouble className="h-3.5 w-3.5" />
            <span>View 8 Room Types</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <Link
            href="/services"
            className="native-tap inline-flex items-center gap-2 rounded-full bg-alabaster hover:bg-sand px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-obsidian hairline-border transition-colors"
          >
            <Compass className="h-3.5 w-3.5 text-terracotta" />
            <span>Hotel Services</span>
          </Link>

          <a
            href={HOTEL_BRAND.contact.primaryPhoneHref}
            className="native-tap inline-flex items-center gap-2 rounded-full bg-alabaster hover:bg-sand px-5 py-3 text-xs font-mono text-obsidian hairline-border transition-colors"
          >
            <PhoneCall className="h-3.5 w-3.5 text-brass" />
            <span>{HOTEL_BRAND.contact.primaryPhone}</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
