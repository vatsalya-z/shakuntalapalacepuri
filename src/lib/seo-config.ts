import type { Metadata } from "next";
import { HOTEL_BRAND } from "./hotel-data";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || HOTEL_BRAND.domain
).replace(/\/$/, "");

export const GSC_VERIFICATION_TOKEN =
  process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim() ||
  "CwPgKFhD5L0o2PLaAXC8QeMPbQazDaNOw5fGn15zktA";
export const BING_VERIFICATION_TOKEN =
  process.env.NEXT_PUBLIC_BING_VERIFICATION?.trim() || "";

export const SEO_METADATA = {
  title: "Shakuntala Palace Puri | Boutique Hotel Near Golden Beach",
  titleTemplate: "%s | Shakuntala Palace Puri",
  description:
    "Stay at Shakuntala Palace in Swargadwar, Puri — 100 m from Golden Beach & 2 km from Shree Jagannath Temple. AC balcony rooms & direct rates.",
  keywords: [
    "Shakuntala Palace Puri",
    "Hotel Shakuntala Palace Puri",
    "luxury boutique hotel in Puri",
    "hotel near Puri Golden Beach",
    "hotel near Swargadwar Puri",
    "hotel near Shree Jagannath Temple Puri",
    "Gopal Ballabh Road Puri hotel",
    "coastal boutique stay Odisha",
    "family hotel in Puri with lift and parking",
    "AC balcony rooms Puri Sea Beach",
    "best hotel in Puri near sea beach",
    "shakuntalapalacepuri.co.in",
  ],
  ogImage: "/images/hotel-facade-front-hd.jpg",
};

export const ROOMS_METADATA = {
  title: "Rooms & Sea-View Balconies Near Golden Beach",
  description:
    "Compare 8 verified AC room categories (from ₹1,850/night) at Shakuntala Palace Puri — Deluxe, Super Deluxe, Sea-View Balcony & 4-Bed Family Suite.",
  keywords: [
    "Shakuntala Palace Puri rooms",
    "sea view balcony rooms in Puri Golden Beach",
    "4 bed family suite near Puri sea beach",
    "triple room hotel Swargadwar Puri",
    "hotel rooms near Jagannath Temple Puri",
    "deluxe room in Puri near Golden Beach",
    "super deluxe room Swargadwar Puri",
    "Shakuntala Palace room tariff",
  ],
};

export const SERVICES_METADATA = {
  title: "Hotel Services, Darshan & Puri Transfers",
  description:
    "24/7 front desk, Shree Jagannath darshan guidance, lift access, on-site parking, Wi-Fi, Puri Station & Airport pickups, and Konark day tours.",
  keywords: [
    "Shakuntala Palace Puri services",
    "Puri hotel with lift and parking",
    "Jagannath temple darshan concierge hotel",
    "Bhubaneswar airport pickup Puri hotel",
    "Konark and Chilika day tour from Puri",
  ],
};

export const ABOUT_METADATA = {
  title: "About Us — Boutique Stay in Swargadwar, Puri",
  description:
    "About Shakuntala Palace on Gopal Ballabh Road, Puri — 100 m from Golden Beach & 2.0 km from Shree Jagannath Temple with lift & direct hospitality.",
  keywords: [
    "About Shakuntala Palace Puri",
    "Shakuntala Palace Swargadwar story",
    "boutique hotel Gopal Ballabh Road Puri",
    "family hotel near Golden Beach Puri",
  ],
};

export const CONTACT_METADATA = {
  title: "Contact & Directions — Gopal Ballabh Road",
  description:
    "Contact Shakuntala Palace Puri directly via WhatsApp or call (+91 94390 01586). Behind Puri Hotel, Gopal Ballabh Road, Swargadwar, Puri 752001.",
  keywords: [
    "Shakuntala Palace Puri phone number",
    "Shakuntala Palace Puri WhatsApp booking",
    "Shakuntala Palace Gopal Ballabh Road address",
    "Hotel Shakuntala Palace Google Maps Puri",
  ],
};

export const GALLERY_METADATA = {
  title: "Photo Gallery — Real Rooms, Facade & Beach",
  description:
    "Browse verified Google Maps room photos, front hotel facade, AC balcony suites, dining, and Puri Golden Beach scenes at Shakuntala Palace Puri.",
  keywords: [
    "Shakuntala Palace Puri photos",
    "Shakuntala Palace Puri room images",
    "Hotel Shakuntala Palace Puri gallery",
    "Puri Golden Beach hotel real photos",
    "Swargadwar Puri hotel room pictures",
  ],
};

export const BLOG_METADATA = {
  title: "Puri Journal — Darshan Guides & Coastal Tips",
  description:
    "Puri travel journal by Shakuntala Palace: Shree Jagannath darshan guide, Golden Beach walks, Konark & Chilika 3-day itinerary, and stay tips.",
  keywords: [
    "Shakuntala Palace Puri blog",
    "Puri travel guide hotel blog",
    "Jagannath temple darshan timings guide",
    "Puri Konark Chilika 3 day itinerary",
    "best family hotel near Puri Golden Beach guide",
  ],
};

interface BuildPageMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  absoluteTitle?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  image = SEO_METADATA.ogImage,
  imageAlt = `${HOTEL_BRAND.fullName} — Boutique Coastal Hotel near Golden Beach`,
  imageWidth = 1600,
  imageHeight = 900,
  absoluteTitle = false,
  type = "website",
  publishedTime,
}: BuildPageMetadataInput): Metadata {
  const canonicalUrl = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const fullTitle = absoluteTitle ? title : `${title} | ${HOTEL_BRAND.name} Puri`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type,
      locale: "en_IN",
      url: canonicalUrl,
      siteName: `${HOTEL_BRAND.name} Puri`,
      title: fullTitle,
      description,
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      images: [
        {
          url: image,
          width: imageWidth,
          height: imageHeight,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export const LIVE_SITEMAP_ROUTES: Array<{
  path: string;
  lastModified: string;
  changeFrequency: "daily" | "weekly" | "monthly";
  priority: number;
  images: string[];
}> = [
  {
    path: "/",
    lastModified: "2026-12-04",
    changeFrequency: "weekly",
    priority: 1.0,
    images: [
      `${SITE_URL}/images/hotel-facade-front-hd.jpg`,
      `${SITE_URL}/images/puri-golden-beach.png`,
      `${SITE_URL}/images/gmb/shakuntala-real-2.jpg`,
      `${SITE_URL}/images/rooms/room-26.jpg`,
      `${SITE_URL}/images/sanctuary-detail.png`,
    ],
  },
  {
    path: "/rooms",
    lastModified: "2026-12-04",
    changeFrequency: "weekly",
    priority: 0.95,
    images: [
      `${SITE_URL}/images/rooms/room-26.jpg`,
      `${SITE_URL}/images/rooms/room-14.jpg`,
      `${SITE_URL}/images/rooms/room-59.jpg`,
      `${SITE_URL}/images/rooms/room-01.jpg`,
      `${SITE_URL}/images/rooms/room-04.jpg`,
      `${SITE_URL}/images/rooms/room-15.jpg`,
      `${SITE_URL}/images/rooms/deluxe-room-main.jpg`,
      `${SITE_URL}/images/rooms/super-deluxe-main.jpg`,
    ],
  },
  {
    path: "/services",
    lastModified: "2026-11-29",
    changeFrequency: "weekly",
    priority: 0.9,
    images: [
      `${SITE_URL}/images/services/hero-reception-hd.jpg`,
      `${SITE_URL}/images/destinations/jagannath-temple-puri.jpg`,
      `${SITE_URL}/images/services/airport-transfer.jpg`,
      `${SITE_URL}/images/destinations/konark-sun-temple.jpg`,
      `${SITE_URL}/images/services/hotel-elevator.jpg`,
      `${SITE_URL}/images/services/onsite-parking.jpg`,
      `${SITE_URL}/images/services/family-reunion.jpg`,
      `${SITE_URL}/images/destinations/chilika-lake.jpg`,
      `${SITE_URL}/images/destinations/raghurajpur-crafts.jpg`,
      `${SITE_URL}/images/puri-golden-beach.png`,
    ],
  },
  {
    path: "/gallery",
    lastModified: "2026-11-29",
    changeFrequency: "weekly",
    priority: 0.9,
    images: [
      `${SITE_URL}/images/hotel-hero-building-edited-hd.jpg`,
      `${SITE_URL}/images/gmb/shakuntala-real-1.jpg`,
      `${SITE_URL}/images/gmb/shakuntala-real-2.jpg`,
      `${SITE_URL}/images/gmb/shakuntala-real-3.jpg`,
      `${SITE_URL}/images/rooms/room-26.jpg`,
      `${SITE_URL}/images/rooms/room-15.jpg`,
      `${SITE_URL}/images/puri-golden-beach.png`,
    ],
  },
  {
    path: "/about",
    lastModified: "2026-11-29",
    changeFrequency: "monthly",
    priority: 0.85,
    images: [
      `${SITE_URL}/images/hero-shakuntala-palace-hd.jpg`,
      `${SITE_URL}/images/hotel-facade-front-hd.jpg`,
      `${SITE_URL}/images/gmb/shakuntala-real-1.jpg`,
      `${SITE_URL}/images/rooms/room-26.jpg`,
    ],
  },
  {
    path: "/contact",
    lastModified: "2026-11-28",
    changeFrequency: "monthly",
    priority: 0.85,
    images: [
      `${SITE_URL}/images/hotel-facade-front-hd.jpg`,
      `${SITE_URL}/images/gmb/shakuntala-real-1.jpg`,
    ],
  },
  {
    path: "/blog",
    lastModified: "2026-11-28",
    changeFrequency: "weekly",
    priority: 0.85,
    images: [
      `${SITE_URL}/images/sanctuary-detail.png`,
      `${SITE_URL}/images/puri-golden-beach.png`,
      `${SITE_URL}/images/hero-palace.png`,
      `${SITE_URL}/images/rooms/room-15.jpg`,
      `${SITE_URL}/images/coastal-dining.png`,
      `${SITE_URL}/images/gmb/shakuntala-real-2.jpg`,
    ],
  },
];
