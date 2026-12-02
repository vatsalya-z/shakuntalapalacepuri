import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpDown,
  BedDouble,
  Car,
  Compass,
  HeartHandshake,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Sun,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { ABOUT_METADATA, SITE_URL, buildPageMetadata } from "@/lib/seo-config";
import {
  GUEST_VOICES,
  HOTEL_BRAND,
  ROOM_POLICIES,
  SUITES,
} from "@/lib/hotel-data";
import { MIDNIGHT_BLUR_DATA_URL, SAND_BLUR_DATA_URL } from "@/lib/blur-placeholder";
import { EditorialReveal } from "@/components/motion/EditorialReveal";
import { HeroParallax } from "@/components/motion/HeroParallax";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { RevealImage } from "@/components/motion/RevealImage";
import { HotelCtaBanner } from "@/components/layout/HotelCtaBanner";

export const metadata: Metadata = buildPageMetadata({
  title: ABOUT_METADATA.title,
  description: ABOUT_METADATA.description,
  path: "/about",
  keywords: ABOUT_METADATA.keywords,
  image: "/images/hero-shakuntala-palace-hd.jpg",
  imageAlt:
    "Golden Beach sunrise near Shree Jagannath Temple — Shakuntala Palace Puri",
  imageWidth: 1920,
  imageHeight: 1080,
});

const HOSPITALITY_PILLARS = [
  {
    icon: Sun,
    title: "Steps from Golden Beach",
    detail:
      "Located on quiet Gopal Ballabh Road in Swargadwar, placing early-morning Bay of Bengal sea walks just 100 metres (2 minutes) from our gate.",
  },
  {
    icon: Sparkles,
    title: "Shree Jagannath Darshan Support",
    detail:
      "Practical guidance on temple darshan windows, Singhadwara auto/car drops (2.0 km), and Mahaprasad timings for visiting families.",
  },
  {
    icon: ArrowUpDown,
    title: "Elder-Friendly Lift & Parking",
    detail:
      "Passenger elevator access to all room floors paired with on-site courtyard car parking and generator power backup.",
  },
  {
    icon: ShieldCheck,
    title: "Direct Transparent Tariffs",
    detail:
      "Book directly via WhatsApp or telephone with our Swargadwar front desk—no third-party portal commissions or hidden booking fees.",
  },
];

export default function AboutPage() {
  const aboutWhatsappUrl = `${HOTEL_BRAND.contact.whatsappUrl}?text=${encodeURIComponent(
    "Namaste Shakuntala Palace Puri! I am reading your About page and would like help selecting a room for my Puri stay."
  )}`;

  const aboutSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${SITE_URL}/about#webpage`,
        url: `${SITE_URL}/about`,
        name: ABOUT_METADATA.title,
        description: ABOUT_METADATA.description,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#hotel` },
        inLanguage: "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "About Us",
            item: `${SITE_URL}/about`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      {/* 1. Immersive About Hero Canvas: Clean 16:10 Mobile Sunset & Temple Showcase (< md), Full Bleed Desktop Backdrop (md+) */}
      <section className="relative w-full overflow-hidden flex flex-col md:flex-row md:items-center md:min-h-[66svh] bg-midnight text-alabaster">
        <HeroParallax
          className="relative mt-16 aspect-[16/10] w-full shrink-0 md:mt-0 md:aspect-auto md:absolute md:inset-0 pointer-events-none overflow-hidden"
        >
          <Image
            src="/images/hero-shakuntala-palace-hd.jpg"
            alt="Shree Jagannath Temple and Puri Golden Beach at Sunset - Shakuntala Palace Puri"
            fill
            priority
            placeholder="blur"
            blurDataURL={MIDNIGHT_BLUR_DATA_URL}
            quality={95}
            sizes="100vw"
            className="object-cover object-center md:object-[80%_center] lg:object-[84%_center]"
          />

          {/* Mobile bottom lip blend smoothly anchoring photo to midnight editorial stage */}
          <div
            aria-hidden="true"
            className="md:hidden absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-midnight via-midnight/45 to-transparent pointer-events-none z-[1]"
          />
        </HeroParallax>

        <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-10 pt-3 pb-10 sm:pt-4 sm:pb-12 md:pt-32 md:pb-20">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-[0.16em] text-brass drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] mb-2.5 sm:mb-3"
          >
            <Link href="/" className="hover:text-alabaster transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-alabaster">About</span>
          </nav>

          <div className="max-w-xl space-y-2.5 sm:space-y-3">
            <h1 className="font-serif text-[clamp(1.95rem,3.5vw,3.15rem)] font-medium leading-[1.08] text-alabaster drop-shadow-[0_3px_10px_rgba(0,0,0,0.75)]">
              <EditorialReveal immediate>
                About Shakuntala Palace
              </EditorialReveal>
            </h1>
            <p className="text-sm sm:text-[15px] leading-relaxed text-ivory/95 font-normal max-w-lg drop-shadow-[0_2px_6px_rgba(0,0,0,0.75)]">
              Intimate coastal hospitality on Gopal Ballabh Road—built for
              families, pilgrims, and Golden Beach mornings.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Coastal Architecture & Story */}
      <section className="bg-ivory py-14 sm:py-20 lg:py-24 border-b border-obsidian/8 overflow-x-clip">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal direction="left" className="lg:col-span-6 space-y-5">
              <div className="space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-terracotta">
                  Our Sanctuary in Swargadwar
                </p>
                <h2 className="font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.08] text-obsidian">
                  Warm Hospitality Between Sea Breeze &amp; Temple Bells
                </h2>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-umber font-light">
                {HOTEL_BRAND.fullName} sits just behind Puri Hotel on Gopal
                Ballabh Road—away from late-night Marine Drive traffic yet a
                short three-minute walk from Golden Beach. Families travelling
                with senior elders, couples seeking morning ocean air, and
                devotees visiting Shree Jagannath Temple gather here for
                clean, quiet rest.
              </p>

              <p className="text-sm sm:text-base leading-relaxed text-umber font-light">
                Every one of our {SUITES.length} curated room categories offers
                air conditioning, ceiling fan ventilation, LED television,
                hot-water attached baths, daily linen service, and elevator
                access—paired with helpful local transfer planning for Puri
                Railway Station, Bhubaneswar Airport, Konark, and Chilika Lake.
              </p>

              {/* Verified Property Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="rounded-xl bg-alabaster p-4 border border-obsidian/10">
                  <div className="flex items-center gap-2 text-deep-sea font-semibold text-sm">
                    <BedDouble className="h-4 w-4 text-brass shrink-0" />
                    <span>{SUITES.length} Room Categories</span>
                  </div>
                  <p className="text-xs text-driftwood mt-1">
                    From Deluxe King to 4-Bed Family Suites
                  </p>
                </div>

                <div className="rounded-xl bg-alabaster p-4 border border-obsidian/10">
                  <div className="flex items-center gap-2 text-deep-sea font-semibold text-sm">
                    <Car className="h-4 w-4 text-brass shrink-0" />
                    <span>Lift &amp; On-Site Parking</span>
                  </div>
                  <p className="text-xs text-driftwood mt-1">
                    Step-free access &amp; courtyard car parking
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 pt-2">
                <Link
                  href="/rooms"
                  className="native-tap w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-deep-sea hover:bg-midnight px-5 py-3.5 sm:py-3 text-xs font-semibold tracking-wide text-alabaster transition-colors"
                >
                  <span>Explore Rooms &amp; Tariffs</span>
                  <ArrowRight className="h-3.5 w-3.5 text-brass shrink-0" />
                </Link>
                <a
                  href={aboutWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="native-tap w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-wa hover:bg-[#16663a] px-5 py-3.5 sm:py-3 text-xs font-semibold tracking-wide text-white transition-colors"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </Reveal>

            {/* Right Authentic Hotel Photo Stack (direction: right -> left + staggered thumbnails) */}
            <div className="lg:col-span-6 space-y-3">
              <RevealImage
                src="/images/hotel-facade-front-hd.jpg"
                alt="Shakuntala Palace front symmetrical exterior on Gopal Ballabh Road, Puri"
                fill
                direction="right"
                blurDataURL={SAND_BLUR_DATA_URL}
                sizes="(max-width: 1024px) 100vw, 50vw"
                wrapperClassName="aspect-[16/10] w-full rounded-xl border border-obsidian/12 shadow-[0_20px_48px_-20px_rgba(16,45,47,0.22)] bg-sand"
                className="object-cover object-[48.5%_center]"
              />

              <div className="grid grid-cols-2 gap-3">
                <RevealImage
                  src="/images/gmb/shakuntala-real-1.jpg"
                  alt="Evening exterior lights at Shakuntala Palace Puri"
                  fill
                  direction="up"
                  delay={0.1}
                  blurDataURL={SAND_BLUR_DATA_URL}
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  wrapperClassName="aspect-[16/10] rounded-lg border border-obsidian/10 bg-sand"
                  className="object-cover"
                />
                <RevealImage
                  src="/images/rooms/room-26.jpg"
                  alt="Sea-view verandah bedroom inside Shakuntala Palace Puri"
                  fill
                  direction="up"
                  delay={0.2}
                  blurDataURL={SAND_BLUR_DATA_URL}
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  wrapperClassName="aspect-[16/10] rounded-lg border border-obsidian/10 bg-sand"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Deep Ocean Pillars Band */}
      <section className="bg-deep-sea text-alabaster py-14 sm:py-18 border-b border-alabaster/10 overflow-x-clip">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 space-y-10">
          <Reveal direction="right" className="max-w-2xl space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brass">
              Why Guests Return
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-alabaster">
              Our Coastal &amp; Pilgrim Commitments
            </h2>
          </Reveal>

          <RevealGroup
            stagger={0.09}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {HOSPITALITY_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <RevealItem key={item.title} direction="up" className="h-full">
                  <div className="h-full rounded-xl border border-alabaster/14 bg-midnight/60 p-5 space-y-3">
                    <Icon className="h-5 w-5 text-brass" />
                    <h3 className="font-serif text-xl font-medium text-alabaster">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-ivory/78 font-light">
                      {item.detail}
                    </p>
                  </div>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </section>

      {/* 4. Neighbourhood Proximity & Arrival Convenience */}
      <section className="bg-sand/60 py-14 sm:py-20 border-b border-obsidian/8 overflow-x-clip">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <RevealImage
              src="/images/puri-golden-beach.png"
              alt="Puri Golden Beach and Shree Jagannath coastal skyline"
              fill
              direction="left"
              blurDataURL={SAND_BLUR_DATA_URL}
              sizes="(max-width: 1024px) 100vw, 50vw"
              wrapperClassName="aspect-[16/10] w-full rounded-xl border border-obsidian/12 shadow-sm bg-sand"
              className="object-cover"
            />
          </div>

          <Reveal direction="right" className="lg:col-span-6 space-y-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-terracotta mb-1.5">
                Neighbourhood &amp; Transit
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-obsidian">
                Connected to Every Part of Puri
              </h2>
              <p className="mt-2 text-sm text-umber font-light">
                Verified distances from {HOTEL_BRAND.address.full}:
              </p>
            </div>

            <div className="space-y-2.5">
              {HOTEL_BRAND.distances.map((d) => (
                <div
                  key={d.label}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 rounded-lg bg-alabaster px-4 py-2.5 border border-obsidian/10 text-xs sm:text-sm"
                >
                  <span className="inline-flex items-center gap-2 font-medium text-obsidian">
                    <MapPin className="h-3.5 w-3.5 text-brass shrink-0" />
                    {d.label}
                  </span>
                  <span className="font-mono text-xs font-semibold text-deep-sea sm:shrink-0 pl-5 sm:pl-0">
                    {d.distance} · {d.time}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1">
              <Link
                href="/services"
                className="native-tap w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-terracotta hover:bg-[#8c5f30] px-5 py-3 sm:py-2.5 text-xs font-semibold text-alabaster transition-colors"
              >
                <Compass className="h-3.5 w-3.5 shrink-0" />
                <span>View Hotel Services</span>
              </Link>
              <Link
                href="/contact"
                className="native-tap w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg border border-obsidian/20 bg-alabaster hover:bg-sand px-5 py-3 sm:py-2.5 text-xs font-semibold text-obsidian transition-colors"
              >
                <PhoneCall className="h-3.5 w-3.5 text-brass shrink-0" />
                <span>Directions &amp; Contact</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Guest Voices & Stay Policies */}
      <section className="bg-ivory py-14 sm:py-20 overflow-x-clip">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 space-y-12">
          <div>
            <Reveal direction="left">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-terracotta mb-1.5">
                Hospitality Notes
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-obsidian mb-6">
                Voices from Recent Stays
              </h2>
            </Reveal>

            <RevealGroup stagger={0.1} className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {GUEST_VOICES.map((voice) => (
                <RevealItem key={voice.id} direction="up" className="h-full">
                  <blockquote className="h-full rounded-xl bg-alabaster p-6 border border-obsidian/10 shadow-sm flex flex-col justify-between gap-4">
                    <p className="font-serif text-lg leading-relaxed text-obsidian italic">
                      &ldquo;{voice.quote}&rdquo;
                    </p>
                    <footer className="border-t border-obsidian/10 pt-3">
                      <p className="text-sm font-semibold text-obsidian">
                        {voice.guest}
                      </p>
                      <p className="text-xs text-driftwood mt-0.5">
                        {voice.origin} · {voice.stayNote}
                      </p>
                    </footer>
                  </blockquote>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          <div className="space-y-4">
            <Reveal direction="right">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-driftwood">
                <HeartHandshake className="h-4 w-4 text-brass" />
                <span>House Policies at a Glance</span>
              </div>
            </Reveal>
            <RevealGroup
              stagger={0.08}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5"
            >
              {ROOM_POLICIES.map((pol) => (
                <RevealItem key={pol.label} direction="up" className="h-full">
                  <div className="h-full rounded-xl bg-alabaster p-4 border border-obsidian/10">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-terracotta">
                      {pol.label}
                    </p>
                    <p className="mt-1.5 text-xs sm:text-sm font-medium text-obsidian leading-snug">
                      {pol.value}
                    </p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </section>

      <HotelCtaBanner
        eyebrow="Plan Your Puri Stay"
        title="Speak with our Gopal Ballabh Road front desk directly."
        whatsappText="Namaste Shakuntala Palace Puri! I visited your About page and would like to enquire about upcoming dates and direct room tariffs."
      />
    </>
  );
}
