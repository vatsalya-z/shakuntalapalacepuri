import type { Metadata } from "next";
import Link from "next/link";
import {
  Mail,
  MapPin,
  Navigation,
  PhoneCall,
  Plane,
  Train,
  Car,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { HOTEL_BRAND } from "@/lib/hotel-data";
import { CONTACT_METADATA, SITE_URL, buildPageMetadata } from "@/lib/seo-config";
import { EditorialReveal } from "@/components/motion/EditorialReveal";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { ContactFormCard } from "@/components/contact/ContactFormCard";

export const metadata: Metadata = buildPageMetadata({
  title: CONTACT_METADATA.title,
  description: CONTACT_METADATA.description,
  path: "/contact",
  keywords: CONTACT_METADATA.keywords,
  image: "/images/hotel-facade-front-hd.jpg",
  imageAlt: "Shakuntala Palace Puri front facade on Gopal Ballabh Road, Swargadwar",
  imageWidth: 2560,
  imageHeight: 1440,
});

export default function ContactPage() {
  const contactSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${SITE_URL}/contact#webpage`,
        url: `${SITE_URL}/contact`,
        name: CONTACT_METADATA.title,
        description: CONTACT_METADATA.description,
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
            name: "Contact & Directions",
            item: `${SITE_URL}/contact`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />

      {/* Dark Hero */}
      <section className="bg-deep-sea text-alabaster pt-24 sm:pt-30 pb-12 sm:pb-14">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-[0.16em] text-ivory/80 mb-3">
            <Link href="/" className="hover:text-brass transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-brass">Contact &amp; Directions</span>
          </div>

          <div className="max-w-lg">
            <h1 className="font-serif text-[clamp(1.95rem,3.5vw,3.15rem)] font-medium leading-[1.08] text-alabaster">
              <EditorialReveal immediate>Reach Our Desk on</EditorialReveal>
              <EditorialReveal immediate delay={0.1}>
                <span className="italic font-normal text-sand">
                  Gopal Ballabh Road
                </span>
              </EditorialReveal>
            </h1>
            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-ivory/90 font-normal max-w-md">
              Direct phone, WhatsApp concierge, and GPS directions to{" "}
              {HOTEL_BRAND.fullName} in Swargadwar, Puri.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Details + Interactive Form */}
      <section className="bg-ivory coastal-grain py-16 sm:py-24 overflow-x-clip">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Verified Contact & Map (direction: left -> right) */}
          <Reveal direction="left" className="lg:col-span-6 space-y-6">
            <div className="rounded-3xl bg-alabaster p-6 sm:p-8 hairline-border space-y-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-terracotta">
                  Official Address &amp; Concierge
                </p>
                <h2 className="font-serif text-3xl text-obsidian mt-1.5">
                  {HOTEL_BRAND.fullName}
                </h2>
              </div>

              <div className="space-y-4 text-sm text-umber">
                <p className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-terracotta shrink-0 mt-1" />
                  <span>{HOTEL_BRAND.address.full}</span>
                </p>

                <div className="flex items-start gap-3">
                  <PhoneCall className="h-4 w-4 text-terracotta shrink-0 mt-1" />
                  <div className="space-y-1">
                    <p>
                      Primary Reservations:{" "}
                      <a
                        href={HOTEL_BRAND.contact.primaryPhoneHref}
                        className="font-semibold text-obsidian hover:text-terracotta"
                      >
                        {HOTEL_BRAND.contact.primaryPhone}
                      </a>
                    </p>
                    <p className="text-xs text-driftwood">
                      Front Desk Lines: {HOTEL_BRAND.contact.secondaryPhone} ·{" "}
                      {HOTEL_BRAND.contact.tertiaryPhone}
                    </p>
                  </div>
                </div>

                <p className="flex items-start gap-3">
                  <Mail className="h-4 w-4 text-terracotta shrink-0 mt-1" />
                  <span className="min-w-0 break-all">
                    <a
                      href={`mailto:${HOTEL_BRAND.contact.email}`}
                      className="text-obsidian font-medium hover:text-terracotta"
                    >
                      {HOTEL_BRAND.contact.email}
                    </a>{" "}
                    <span className="text-xs text-driftwood">
                      ({HOTEL_BRAND.contact.alternateEmail})
                    </span>
                  </span>
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={HOTEL_BRAND.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="native-tap inline-flex items-center gap-2 rounded-full bg-[#1E7E4C] hover:bg-[#17683E] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp Concierge
                </a>
                <a
                  href={HOTEL_BRAND.gmbUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="native-tap inline-flex items-center gap-2 rounded-full bg-deep-sea px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-alabaster"
                >
                  <Navigation className="h-3.5 w-3.5 text-brass" />
                  Open Google Maps
                </a>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden hairline-border bg-sand aspect-[16/10]">
              <iframe
                title="Shakuntala Palace Puri Google Map"
                src="https://maps.google.com/maps?q=19.7960613,85.8235287&z=16&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
          </Reveal>

          {/* Right: Direct Inquiry Form (direction: right -> left) */}
          <Reveal direction="right" className="lg:col-span-6">
            <ContactFormCard />
          </Reveal>
        </div>
      </section>

      {/* Arrival Guide */}
      <section className="bg-sand py-16 border-t border-obsidian/10 overflow-x-clip">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <Reveal direction="left">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-driftwood mb-2">
              How to Reach Us
            </p>
            <h2 className="font-serif text-3xl text-obsidian mb-8">
              Arrival from Airport, Rail &amp; Highway
            </h2>
          </Reveal>

          <RevealGroup stagger={0.1} className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <RevealItem direction="up" className="h-full">
              <div className="h-full rounded-2xl bg-alabaster p-6 hairline-border space-y-2.5">
                <Plane className="h-5 w-5 text-terracotta" />
                <h3 className="font-serif text-2xl text-obsidian">
                  By Air (BBI Airport)
                </h3>
                <p className="text-sm text-umber leading-relaxed">
                  62 km (~90 mins) from Biju Patnaik International Airport,
                  Bhubaneswar via NH-316. Private airport cabs arranged on call.
                </p>
              </div>
            </RevealItem>

            <RevealItem direction="up" className="h-full">
              <div className="h-full rounded-2xl bg-alabaster p-6 hairline-border space-y-2.5">
                <Train className="h-5 w-5 text-terracotta" />
                <h3 className="font-serif text-2xl text-obsidian">
                  By Rail (Puri Station)
                </h3>
                <p className="text-sm text-umber leading-relaxed">
                  Just 3.2 km (~10 mins) from Puri Railway Station toward
                  Swargadwar Sea Beach on Gopal Ballabh Road behind Puri Hotel.
                </p>
              </div>
            </RevealItem>

            <RevealItem direction="up" className="h-full">
              <div className="h-full rounded-2xl bg-alabaster p-6 hairline-border space-y-2.5">
                <Car className="h-5 w-5 text-terracotta" />
                <h3 className="font-serif text-2xl text-obsidian">
                  By Road &amp; Parking
                </h3>
                <p className="text-sm text-umber leading-relaxed">
                  Smooth highway access via NH-316 and Puri–Konark Marine Drive.
                  Dedicated on-site guest parking is available at the property.
                </p>
              </div>
            </RevealItem>
          </RevealGroup>
        </div>
      </section>
    </>
  );
}
