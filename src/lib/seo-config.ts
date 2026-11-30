import { HOTEL_BRAND } from "./hotel-data";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || HOTEL_BRAND.domain
).replace(/\/$/, "");

export const SEO_METADATA = {
  title: "Shakuntala Palace Puri | Boutique Hotel Near Golden Beach",
  titleTemplate: "%s | Shakuntala Palace Puri",
  description:
    "Stay at Shakuntala Palace on Gopal Ballabh Road, Swargadwar, Puri — 2 mins from Golden Beach & 2 km from Shree Jagannath Temple. AC balcony rooms & direct rates.",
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
  ogImage: "/images/hero-shakuntala-palace-hd.jpg",
};

export const ROOMS_METADATA = {
  title: "6 Room Categories & Sea-View Balconies Near Golden Beach",
  description:
    "Explore 6 verified room types at Shakuntala Palace Puri — Partial Sea-View Balcony Room, Coastal Deluxe King, Kalinga Heritage Double, Executive Cove King, Triple Family Room & 4-Bed Palace Suite.",
  keywords: [
    "Shakuntala Palace Puri rooms",
    "sea view balcony rooms in Puri Golden Beach",
    "4 bed family suite near Puri sea beach",
    "triple room hotel Swargadwar Puri",
    "hotel rooms near Jagannath Temple Puri",
    "Shakuntala Palace room tariff",
  ],
};

export const SERVICES_METADATA = {
  title: "Hotel Services & Pilgrim Concierge in Puri",
  description:
    "24/7 front desk, Shree Jagannath darshan concierge, elevator access, on-site parking, Wi-Fi, Puri Station & Bhubaneswar Airport transfers, and Konark trips.",
  keywords: [
    "Shakuntala Palace Puri services",
    "Puri hotel with lift and parking",
    "Jagannath temple darshan concierge hotel",
    "Bhubaneswar airport pickup Puri hotel",
    "Konark and Chilika day tour from Puri",
  ],
};

export const ABOUT_METADATA = {
  title: "About Us — Coastal Boutique Stay in Swargadwar, Puri",
  description:
    "Learn about Shakuntala Palace on Gopal Ballabh Road, Puri — steps from Golden Beach and 2.2 km from Shree Jagannath Temple, offering lift-accessible AC rooms and direct hospitality.",
  keywords: [
    "About Shakuntala Palace Puri",
    "Shakuntala Palace Swargadwar story",
    "boutique hotel Gopal Ballabh Road Puri",
    "family hotel near Golden Beach Puri",
  ],
};

export const CONTACT_METADATA = {
  title: "Contact & Directions — Gopal Ballabh Road, Puri",
  description:
    "Book directly with Shakuntala Palace Puri via WhatsApp or phone (+91 94390 01586). Located behind Puri Hotel, Gopal Ballabh Road, Swargadwar, Puri 752001.",
  keywords: [
    "Shakuntala Palace Puri phone number",
    "Shakuntala Palace Puri WhatsApp booking",
    "Shakuntala Palace Gopal Ballabh Road address",
    "Hotel Shakuntala Palace Google Maps Puri",
  ],
};

export const GALLERY_METADATA = {
  title: "Photo Gallery — Real Rooms, Suites & Golden Beach",
  description:
    "View verified Google Maps room photographs, AC balcony suites, coastal interiors, dining, and Golden Beach surroundings of Shakuntala Palace Puri.",
  keywords: [
    "Shakuntala Palace Puri photos",
    "Shakuntala Palace Puri room images",
    "Hotel Shakuntala Palace Puri gallery",
    "Puri Golden Beach hotel real photos",
    "Swargadwar Puri hotel room pictures",
  ],
};

export const BLOG_METADATA = {
  title: "The Puri Journal — Darshan Guides, Beach Walks & Travel Tips",
  description:
    "Insider Puri travel journal by Shakuntala Palace: Shree Jagannath Temple darshan guide, Golden Beach sunrise walks, Konark & Chilika 3-day itinerary, and family stay tips.",
  keywords: [
    "Shakuntala Palace Puri blog",
    "Puri travel guide hotel blog",
    "Jagannath temple darshan timings guide",
    "Puri Konark Chilika 3 day itinerary",
    "best family hotel near Puri Golden Beach guide",
  ],
};

export const LIVE_SITEMAP_ROUTES: Array<{
  path: string;
  changeFrequency: "daily" | "weekly" | "monthly";
  priority: number;
  images: string[];
}> = [
  {
    path: "/",
    changeFrequency: "weekly",
    priority: 1.0,
    images: [
      `${SITE_URL}/images/hero-palace.png`,
      `${SITE_URL}/images/sanctuary-detail.png`,
      `${SITE_URL}/images/puri-golden-beach.png`,
      `${SITE_URL}/images/coastal-dining.png`,
    ],
  },
  {
    path: "/rooms",
    changeFrequency: "weekly",
    priority: 0.95,
    images: [
      `${SITE_URL}/images/rooms/room-26.jpg`,
      `${SITE_URL}/images/rooms/room-14.jpg`,
      `${SITE_URL}/images/rooms/room-59.jpg`,
      `${SITE_URL}/images/rooms/room-01.jpg`,
      `${SITE_URL}/images/rooms/room-04.jpg`,
      `${SITE_URL}/images/rooms/room-15.jpg`,
    ],
  },
  {
    path: "/gallery",
    changeFrequency: "weekly",
    priority: 0.9,
    images: [
      `${SITE_URL}/images/gmb/shakuntala-real-1.jpg`,
      `${SITE_URL}/images/gmb/shakuntala-real-2.jpg`,
      `${SITE_URL}/images/gmb/shakuntala-real-3.jpg`,
      `${SITE_URL}/images/hero-palace.png`,
      `${SITE_URL}/images/suite-verandah.png`,
      `${SITE_URL}/images/suite-heritage.png`,
      `${SITE_URL}/images/suite-palace.png`,
      `${SITE_URL}/images/sanctuary-detail.png`,
      `${SITE_URL}/images/coastal-dining.png`,
      `${SITE_URL}/images/puri-golden-beach.png`,
    ],
  },
  {
    path: "/services",
    changeFrequency: "weekly",
    priority: 0.9,
    images: [
      `${SITE_URL}/images/coastal-dining.png`,
      `${SITE_URL}/images/puri-golden-beach.png`,
      `${SITE_URL}/images/sanctuary-detail.png`,
    ],
  },
  {
    path: "/contact",
    changeFrequency: "monthly",
    priority: 0.85,
    images: [
      `${SITE_URL}/images/hero-palace.png`,
      `${SITE_URL}/images/gmb/shakuntala-real-1.jpg`,
    ],
  },
  {
    path: "/about",
    changeFrequency: "monthly",
    priority: 0.85,
    images: [
      `${SITE_URL}/images/gmb/shakuntala-real-2.jpg`,
      `${SITE_URL}/images/gmb/shakuntala-real-1.jpg`,
      `${SITE_URL}/images/puri-golden-beach.png`,
    ],
  },
  {
    path: "/blog",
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
