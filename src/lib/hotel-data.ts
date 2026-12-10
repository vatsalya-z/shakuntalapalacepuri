export type RoomFilterTag = "couples" | "sea-balcony" | "family";

export interface SuiteGalleryPhoto {
  src: string;
  alt: string;
  caption: string;
}

export interface SuiteCategory {
  id: string;
  number: string;
  name: string;
  badge: string;
  idealFor: string;
  filterTags: RoomFilterTag[];
  featuredOnHome?: boolean;
  tagline: string;
  sizeSqFt: number;
  bedConfig: string;
  maxOccupancy: number;
  balconyNote: string;
  directRateFrom: number;
  image: string;
  imageAlt: string;
  gallery: SuiteGalleryPhoto[];
  description: string;
  highlights: string[];
}

export interface PuriChapter {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  distance: string;
  travelTime: string;
  insiderTiming: string;
  narrative: string;
  image: string;
  imageAlt: string;
}

export interface AmenityItem {
  id: string;
  title: string;
  detail: string;
  category: string;
}

export interface HotelServiceItem {
  id: string;
  number: string;
  title: string;
  category: string;
  summary: string;
  inclusions: string[];
  whatsappPrefill: string;
}

export interface GmbRealPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  alt: string;
  width: number;
  height: number;
  sourceLabel: string;
}

export type GalleryCategory =
  | "all"
  | "rooms"
  | "exterior"
  | "food-and-drink"
  | "visitors"
  | "suites-puri";

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  caption: string;
  alt: string;
  category: Exclude<GalleryCategory, "all">;
  tag: string;
  verifiedGmb?: boolean;
}

export interface GuestVoice {
  id: string;
  quote: string;
  guest: string;
  origin: string;
  stayNote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HOTEL_BRAND = {
  name: "Shakuntala Palace",
  fullName: "Hotel Shakuntala Palace, Puri",
  tagline: "Modern Indian Coastal Luxury by the Sacred Shore",
  domain: "https://www.shakuntalapalacepuri.co.in",
  host: "www.shakuntalapalacepuri.co.in",
  gmbUrl: "https://maps.app.goo.gl/jQBRKdwPFmEiUM2c7",
  address: {
    street: "Back Side of Puri Hotel, Gopal Ballabh Road, Swargadwar",
    locality: "Sea Beach Area, Puri",
    region: "Odisha",
    postalCode: "752001",
    country: "India",
    countryCode: "IN",
    full: "Back Side of Puri Hotel, Gopal Ballabh Road, Swargadwar, Sea Beach Area, Puri, Odisha 752001, India",
  },
  coordinates: {
    lat: 19.7960613,
    lng: 85.8235287,
    display: "19.7961° N · 85.8235° E",
  },
  contact: {
    primaryPhone: "+91 85218 06846",
    primaryPhoneHref: "tel:+918521806846",
    secondaryPhone: "+91 87633 02862",
    tertiaryPhone: "+91 92386 87026",
    whatsappNumber: "918521806846",
    whatsappUrl: "https://wa.me/918521806846",
    email: "reservations@shakuntalapalacepuri.co.in",
    alternateEmail: "hotelshakuntala@gmail.com",
  },
  policies: {
    checkIn: "12:00 PM IST (Flexible early-arrival assistance on request)",
    checkOut: "10:00 AM IST",
    checkInSchema: "12:00",
    checkOutSchema: "10:00",
    priceRange: "₹1,850 – ₹5,800",
  },
  distances: [
    { label: "Puri Sea Beach & Blue Flag Golden Beach", distance: "100 m", time: "2-min walk" },
    { label: "Swargadwar Beachfront & Market", distance: "250 m", time: "3-min walk" },
    { label: "Shree Jagannath Temple (Singhadwara)", distance: "2.0 km", time: "8-min drive" },
    { label: "Puri Railway Station (PURI)", distance: "3.2 km", time: "10-min drive" },
    { label: "Raghurajpur Heritage Craft Village", distance: "14 km", time: "25-min drive" },
    { label: "Konark Sun Temple (UNESCO)", distance: "36 km", time: "50-min Marine Drive" },
    { label: "Chilika Lake (Satapada Sanctuary)", distance: "48 km", time: "75-min drive" },
    { label: "Biju Patnaik Int'l Airport (BBI)", distance: "62 km", time: "90-min drive" },
  ],
} as const;

export const GMB_REAL_PHOTOS: GmbRealPhoto[] = [
  {
    id: "gmb-room-1",
    src: "/images/gmb/shakuntala-real-1.jpg",
    title: "Deluxe King Room with Attached Private Balcony",
    caption:
      "Actual guest room photograph from our verified Google Maps profile — featuring a plush upholstered king headboard, recessed warm cove lighting, bedside intercom, and sliding balcony doors.",
    alt: "Real guest room photo of Shakuntala Palace Puri showing king bed, warm cove ceiling lighting, wood paneling, and attached balcony doors",
    width: 1600,
    height: 1200,
    sourceLabel: "Verified GMB · Rooms",
  },
  {
    id: "gmb-exterior-day",
    src: "/images/gmb/shakuntala-real-2.jpg",
    title: "Shakuntala Palace Daytime Exterior & Curved Balconies",
    caption:
      "Actual daytime exterior photograph of Shakuntala Palace on Gopal Ballabh Road, featuring vertical English and Odia ('ଶକୁନ୍ତଳା ପ୍ୟାଲେସ୍') signage, glass staircase atrium, and curved sit-out balconies on every floor.",
    alt: "Real daytime exterior photo of Hotel Shakuntala Palace Puri showing building facade, Odia signage, and private balconies",
    width: 1600,
    height: 900,
    sourceLabel: "Verified GMB · Exterior",
  },
  {
    id: "gmb-exterior-evening",
    src: "/images/gmb/shakuntala-real-3.jpg",
    title: "Shakuntala Palace Illuminated Evening Facade",
    caption:
      "Verified Google Maps owner photograph showing the illuminated evening exterior of Shakuntala Palace, landscaped ground-floor planters, and multi-floor balcony rooms near Golden Beach.",
    alt: "Real evening exterior photo of Hotel Shakuntala Palace Puri showing lit building facade and balconies",
    width: 1152,
    height: 864,
    sourceLabel: "Verified GMB · By Owner",
  },
];

export const GALLERY_CATEGORIES: Array<{ id: GalleryCategory; label: string }> = [
  { id: "all", label: "All Photos" },
  { id: "rooms", label: "Rooms" },
  { id: "exterior", label: "Exterior" },
  { id: "food-and-drink", label: "Food & Drink" },
  { id: "visitors", label: "Visitor Moments" },
  { id: "suites-puri", label: "Suites & Puri" },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-gmb-exterior-day",
    src: "/images/gmb/shakuntala-real-2.jpg",
    title: "Shakuntala Palace Daytime Facade & Balconies",
    caption:
      "Actual daytime building photograph on Gopal Ballabh Road displaying English and Odia signage, glass atrium, and curved balconies across every floor.",
    alt: "Real daytime exterior photo of Shakuntala Palace Puri showing building facade and private balconies",
    category: "exterior",
    tag: "Verified GMB · Exterior",
    verifiedGmb: true,
  },
  {
    id: "gal-hero",
    src: "/images/hero-palace.png",
    title: "Shakuntala Palace Coastal Facade & Arrival",
    caption:
      "Modern Indian Coastal Luxury on Gopal Ballabh Road, Swargadwar — welcoming families and pilgrims two minutes on foot from Golden Beach.",
    alt: "Architectural facade and coastal arrival view of Shakuntala Palace Puri",
    category: "suites-puri",
    tag: "Coastal Architecture",
  },
  {
    id: "gal-verandah",
    src: "/images/suite-verandah.png",
    title: "Coastal Verandah Room",
    caption:
      "280 sq.ft airy sanctuary with Burma-teak joinery, Odisha handloom ikat accents, and a private sit-out balcony catching the Bay of Bengal breeze.",
    alt: "Coastal Verandah Room at Shakuntala Palace Puri with king bed and sunlit balcony",
    category: "suites-puri",
    tag: "Room Category 01",
  },
  {
    id: "gal-heritage",
    src: "/images/suite-heritage.png",
    title: "Kalinga Heritage Deluxe",
    caption:
      "340 sq.ft corner retreat with hand-limewashed walls, Pattachitra accents, woven cane reading corner, and wide wrap-around balcony.",
    alt: "Kalinga Heritage Deluxe room at Shakuntala Palace Puri with cane armchair and warm teak",
    category: "suites-puri",
    tag: "Room Category 02",
  },
  {
    id: "gal-palace",
    src: "/images/suite-palace.png",
    title: "Shakuntala Palace Family Suite",
    caption:
      "440 sq.ft multi-generational family suite accommodating up to four guests with two plush beds, lounge seating, and panoramic breeze balcony.",
    alt: "Shakuntala Palace Family Suite in Puri designed for families and senior pilgrims",
    category: "suites-puri",
    tag: "Room Category 03",
  },
  {
    id: "gal-sanctuary",
    src: "/images/sanctuary-detail.png",
    title: "Crafted Coastal Sanctuary Details",
    caption:
      "Tactile hospitality details blending coastal sandstone, warm brass accents, soft linens, and tranquil lighting across every floor.",
    alt: "Interior design details of Shakuntala Palace Puri featuring warm brass and coastal textures",
    category: "suites-puri",
    tag: "Interiors · Craft",
  },
  {
    id: "gal-dining",
    src: "/images/coastal-dining.png",
    title: "Satvik & Coastal Dining Experience",
    caption:
      "Freshly prepared pure-vegetarian Odia thalis, morning filter coffee, and comforting family meals served with warmth after temple darshan.",
    alt: "Coastal dining and traditional hospitality at Shakuntala Palace Puri",
    category: "suites-puri",
    tag: "Dining · Satvik",
  },
  {
    id: "gal-beach",
    src: "/images/puri-golden-beach.png",
    title: "Puri Golden Beach at Sunrise",
    caption:
      "Blue Flag Golden Beach is just 100–200 metres from our main gate — ideal for serene sunrise walks before Shree Jagannath Mandir darshan.",
    alt: "Golden Beach in Puri Odisha at sunrise, two minutes walk from Shakuntala Palace",
    category: "suites-puri",
    tag: "Destination · 2 Min Walk",
  },
];

export const SUITES: SuiteCategory[] = [
  {
    id: "coastal-verandah",
    number: "01",
    name: "Partial Sea-View Balcony Room",
    badge: "Sea-View Glimpse",
    idealFor: "Couples & Sunrise Seekers",
    filterTags: ["couples", "sea-balcony"],
    featuredOnHome: true,
    tagline: "Open balcony glimpse of Puri Golden Beach & Bay of Bengal",
    sizeSqFt: 280,
    bedConfig: "1 King Bed",
    maxOccupancy: 3,
    balconyNote: "Private Sea-View Balcony",
    directRateFrom: 3400,
    image: "/images/rooms/room-26.jpg",
    imageAlt:
      "Partial Sea-View Balcony Room at Shakuntala Palace Puri looking out toward Puri Golden Beach and the Bay of Bengal",
    gallery: [
      {
        src: "/images/rooms/room-26.jpg",
        alt: "Balcony doors opening directly toward Puri Golden Beach and Bay of Bengal shoreline",
        caption: "Private balcony opening toward Golden Beach & sea breeze",
      },
      {
        src: "/images/rooms/room-12.jpg",
        alt: "Full view of Partial Sea-View Balcony Room with stepped headboard, marble floor and AC loveseat",
        caption: "Stepped heritage headboard, cool marble flooring & loveseat",
      },
      {
        src: "/images/rooms/room-13.jpg",
        alt: "Clean king bed with freshly folded towels and daylight coming through balcony door",
        caption: "Fresh ivory linens, folded bath towels & morning light",
      },
      {
        src: "/images/rooms/room-32.jpg",
        alt: "Bedroom seating nook with upholstered loveseat, tea thermos and air conditioning",
        caption: "AC lounge corner with tea thermos & beside desk",
      },
    ],
    description:
      "Our signature beachside room on Gopal Ballabh Road. Slide open full glass balcony doors for a morning glimpse of Golden Beach and salt-breeze ventilation, paired with cool marble flooring, stepped woodwork, and a dedicated loveseat corner.",
    highlights: [
      "Private balcony overlooking Swargadwar & beach approach",
      "Air conditioning, ceiling fan & blackout curtains",
      "Polished marble floor with 2-seater sofa & tea table",
      "Bedside intercom, LED TV & elevator access to floor",
    ],
  },
  {
    id: "coastal-deluxe-king",
    number: "02",
    name: "Coastal Deluxe King Room",
    badge: "Guest Favorite",
    idealFor: "Couples & Leisure Travelers",
    filterTags: ["couples", "sea-balcony"],
    tagline: "Espresso tufted headboard, granite floors & full vanity dressing suite",
    sizeSqFt: 300,
    bedConfig: "1 Plush King Bed + Loveseat",
    maxOccupancy: 3,
    balconyNote: "Sliding Glass Balcony",
    directRateFrom: 3600,
    image: "/images/rooms/room-14.jpg",
    imageAlt:
      "Coastal Deluxe King Room at Shakuntala Palace Puri with espresso tufted headboard, loveseat, and sunlit sliding balcony",
    gallery: [
      {
        src: "/images/rooms/room-14.jpg",
        alt: "King bed with dark espresso leatherette tufted headboard and full-height glass balcony",
        caption: "Espresso tufted king headboard & bright balcony doors",
      },
      {
        src: "/images/rooms/room-21.jpg",
        alt: "Polished granite flooring leading to dressing mirror and built-in wardrobe",
        caption: "Granite walkway, tall dressing vanity & dual wardrobe",
      },
      {
        src: "/images/rooms/room-25.jpg",
        alt: "Wall-mounted flat-screen TV with wooden luggage rack and mirror cabinet",
        caption: "LED television, luggage console & enclosed storage",
      },
      {
        src: "/images/rooms/room-20.jpg",
        alt: "Dedicated patterned loveseat sofa corner beneath wall air conditioner",
        caption: "Comfortable 2-seater reading sofa beneath AC unit",
      },
    ],
    description:
      "Crafted for relaxed two-person stays two minutes from the sea. Recessed ceiling spotlights warm up an espresso-brown tufted headboard, complemented by speckled coastal granite flooring, a full-length dressing vanity, and sliding balcony doors.",
    highlights: [
      "Espresso tufted king headboard with soft ceiling spotlights",
      "Full-length dressing mirror, storage wardrobe & luggage bench",
      "Sliding balcony doors with patio seating & sea breeze",
      "Wall-mounted LED TV, high-speed Wi-Fi & 24/7 hot water",
    ],
  },
  {
    id: "kalinga-heritage-deluxe",
    number: "03",
    name: "Kalinga Heritage Balcony Double",
    badge: "Heritage Warmth",
    idealFor: "Couples & Pilgrim Stays",
    filterTags: ["couples", "sea-balcony"],
    featuredOnHome: true,
    tagline: "Warm saffron tones, arched tapestry headboard & carved wood vanity",
    sizeSqFt: 310,
    bedConfig: "1 Queen/King Bed + Sofa Nook",
    maxOccupancy: 3,
    balconyNote: "Warm Draped Sit-Out Balcony",
    directRateFrom: 3800,
    image: "/images/rooms/room-59.jpg",
    imageAlt:
      "Kalinga Heritage Balcony Double at Shakuntala Palace Puri with arched tapestry headboard and saffron coastal walls",
    gallery: [
      {
        src: "/images/rooms/room-59.jpg",
        alt: "King bed featuring arched crimson weave headboard and framed heritage prints",
        caption: "Arched tapestry headboard, bedside intercom & framed prints",
      },
      {
        src: "/images/rooms/room-11.jpg",
        alt: "Terracotta gold curtains leading to balcony alongside carved arched dressing mirror",
        caption: "Arched teak mirror, wooden wardrobe & balcony drapes",
      },
      {
        src: "/images/rooms/room-29.jpg",
        alt: "Flat-screen TV mounted over curved teak counter beside tall almirah",
        caption: "LED TV, teak dressing console & spacious wooden almirah",
      },
      {
        src: "/images/rooms/room-19.jpg",
        alt: "Generous entry walkway with cream tiled flooring and clean linen setup",
        caption: "Quiet tiled room layout with tea tray & corner sofa",
      },
    ],
    description:
      "Rich ochre-gold walls and traditional curved teak joinery give this double sanctuary a distinctly Odia warmth. Thoughtful touches—an arched wooden dressing mirror, tall almirah for multi-day temple attire, and draped balcony doors—invite unhurried rest.",
    highlights: [
      "Arched upholstery headboard & framed coastal artworks",
      "Carved arched vanity mirror & full double-door almirah",
      "Patterned corner sofa with tea kettle/thermos tray",
      "Elevator access on every floor for senior pilgrims",
    ],
  },
  {
    id: "executive-cove-king",
    number: "04",
    name: "Executive Cove-Lit King Room",
    badge: "Renovated Wing",
    idealFor: "Modern Luxury Seekers",
    filterTags: ["couples", "sea-balcony"],
    tagline: "Contemporary vertical-channel headboard & architectural LED cove ceiling",
    sizeSqFt: 325,
    bedConfig: "1 Upholstered King Bed",
    maxOccupancy: 3,
    balconyNote: "Full-Length Curtain Balcony",
    directRateFrom: 4200,
    image: "/images/rooms/room-01.jpg",
    imageAlt:
      "Executive Cove-Lit King Room at Shakuntala Palace Puri with vertical channel padded headboard and warm cove ceiling lighting",
    gallery: [
      {
        src: "/images/rooms/room-01.jpg",
        alt: "Modern bedroom with blonde wood wall paneling, vertical taupe padded headboard and recessed cove ceiling",
        caption: "Architectural LED cove ceiling & vertical taupe headboard",
      },
      {
        src: "/images/rooms/room-02.jpg",
        alt: "Updated coastal room interior with geometric curtains, beige loveseat and padded headboard",
        caption: "Updated sofa corner, coffee table & geometric drapes",
      },
      {
        src: "/images/suite-verandah.png",
        alt: "Coastal verandah hospitality details with warm teak and morning breeze ambiance",
        caption: "Golden Beach morning light & coastal verandah styling",
      },
    ],
    description:
      "Part of our refreshed modern wing, pairing contemporary minimalist elegance with practical Puri hospitality. Warm perimeter LED cove lighting wraps a tall vertical-channel king headboard framed in honeyed wood paneling, with dual bedside switches and heavy blackout balcony drapes.",
    highlights: [
      "Architectural LED cove ceiling & modern wall paneling",
      "Tall vertical-channel padded king headboard & dual nightstands",
      "Full-length insulated drapes & attached balcony access",
      "Quiet AC, ceiling fan, bedside phone & universal sockets",
    ],
  },
  {
    id: "teak-triple-family",
    number: "05",
    name: "Teak Ceiling Triple Family Room",
    badge: "True 3-Bed Setup",
    idealFor: "Small Families & 3 Adults",
    filterTags: ["family"],
    tagline: "1 King Bed + 1 Separate Single Bed beneath sculpted teak ceiling",
    sizeSqFt: 370,
    bedConfig: "1 King Bed + 1 Separate Single Bed",
    maxOccupancy: 4,
    balconyNote: "Wide Sunlit Coastal Window",
    directRateFrom: 4600,
    image: "/images/rooms/room-04.jpg",
    imageAlt:
      "Teak Ceiling Triple Family Room at Shakuntala Palace Puri featuring one king bed, one single bed, and teak-paneled cove ceiling",
    gallery: [
      {
        src: "/images/rooms/room-04.jpg",
        alt: "Triple family bedroom with 1 double bed, 1 separate single bed, teak wood tray ceiling and daylight window",
        caption: "True 1 King + 1 Single bed setup under teak cove ceiling",
      },
      {
        src: "/images/rooms/room-48.jpg",
        alt: "Corner bay window triple room with vibrant crimson drapes, upholstered chair and wide bedding",
        caption: "Corner sunlit bay-window lounge with soft seating",
      },
      {
        src: "/images/suite-heritage.png",
        alt: "Kalinga coastal room craftsmanship and peaceful afternoon light",
        caption: "Warm teak finishes designed for unhurried family rest",
      },
    ],
    description:
      "Unlike cramped rollaway cots, this spacious 370 sq.ft corner sanctuary gives families a proper full-size King bed alongside a dedicated permanent Single bed—crowned by a signature teak-paneled ceiling with recessed cove lighting.",
    highlights: [
      "Real 1 King + 1 permanent Single bed (comfortable for 3–4)",
      "Signature teak-wood recessed ceiling with cove illumination",
      "Wide daylight window, sofa seating & center tea table",
      "Ideal for parents traveling with a teenager or senior relative",
    ],
  },
  {
    id: "shakuntala-palace-suite",
    number: "06",
    name: "Grand Four-Bed Palace Family Suite",
    badge: "Flagship Family Suite",
    idealFor: "Large Families & Groups (4–5)",
    filterTags: ["family", "sea-balcony"],
    featuredOnHome: true,
    tagline: "Two full double beds, separate parlor lounge & wide sunlit balcony",
    sizeSqFt: 460,
    bedConfig: "2 Full Double Beds + Lounge",
    maxOccupancy: 5,
    balconyNote: "Wide Glass Balcony Terrace",
    directRateFrom: 5800,
    image: "/images/rooms/room-15.jpg",
    imageAlt:
      "Grand Four-Bed Palace Family Suite at Shakuntala Palace Puri with two full double beds and bright sliding balcony",
    gallery: [
      {
        src: "/images/rooms/room-15.jpg",
        alt: "Two full double beds side by side in bright sunlit golden room with wide glass balcony",
        caption: "Twin full double beds & floor-to-ceiling balcony glass",
      },
      {
        src: "/images/rooms/room-41.jpg",
        alt: "Close-up of both arched headboard beds with central intercom console and coffee thermos",
        caption: "Dual arched beds with central table & hospitality tray",
      },
      {
        src: "/images/rooms/room-34.jpg",
        alt: "Separate armchair seating, coffee table, LED TV, dressing mirror and luggage desk",
        caption: "Dedicated lounge armchair, LED TV & wide luggage desk",
      },
      {
        src: "/images/rooms/room-10.jpg",
        alt: "Spacious 3-seater checkered sofa lounge leading to enclosed closet alcove",
        caption: "Full 3-seater family sofa & walk-in wardrobe alcove",
      },
    ],
    description:
      "Our flagship multi-generational residence on Gopal Ballabh Road. Designed so parents, children, and grandparents stay together effortlessly—featuring two full double beds, a generous 3-seater sofa lounge, a wide sliding balcony terrace, and priority Shree Jagannath Mandir concierge.",
    highlights: [
      "Two full-size double beds comfortably sleeping 4–5 guests",
      "Separate 3-seater sofa & armchair lounge with LED TV",
      "Expansive glass balcony flooding the suite with sea light",
      "Priority temple darshan guidance & elevator access",
    ],
  },
  {
    id: "deluxe-room",
    number: "07",
    name: "Deluxe Room",
    badge: "Direct Value",
    idealFor: "Couples & Pilgrim Stays",
    filterTags: ["couples"],
    tagline: "Comfortable AC double bedroom steps from Swargadwar beach",
    sizeSqFt: 240,
    bedConfig: "1 Queen Double Bed",
    maxOccupancy: 2,
    balconyNote: "Sunlit Window",
    directRateFrom: 1850,
    image: "/images/rooms/deluxe-room-main.jpg",
    imageAlt:
      "Deluxe Room at Shakuntala Palace Puri with teak wooden headboard, crisp white queen bed, cushioned loveseat, split AC, and sunlit window",
    gallery: [
      {
        src: "/images/rooms/deluxe-room-main.jpg",
        alt: "Deluxe Room interior with teak headboard, crisp white queen bed, loveseat sofa, and coastal daylight",
        caption: "Bright AC Queen Bedroom with Loveseat & Sunlit Window",
      },
      {
        src: "/images/rooms/deluxe-room-detail.jpg",
        alt: "Deluxe Room interior showing wall-mounted LED TV on teak console, electric kettle tray, and woven bench",
        caption: "Teak TV Console, Tea Kettle & Sunlit Coastal Window",
      },
    ],
    description:
      "Our best-value AC double room on Gopal Ballabh Road—thoughtfully designed for pilgrims and couples seeking a clean, quiet coastal base 100 meters from Golden Beach without paying for unused extras.",
    highlights: [
      "Crisp white double bedding with cushioned headboard & AC",
      "Private loveseat sofa, coffee table, and sunlit window",
      "Attached Western bathroom with 24/7 hot & cold water",
      "Full elevator access, Wi-Fi & reception assistance",
    ],
  },
  {
    id: "super-deluxe-room",
    number: "08",
    name: "Super Deluxe Room",
    badge: "Spacious Upgrade",
    idealFor: "Couples & Small Families",
    filterTags: ["couples", "sea-balcony"],
    tagline: "Upgraded king room with cushioned headboard, lounge sofa & sliding balcony",
    sizeSqFt: 290,
    bedConfig: "1 King Bed",
    maxOccupancy: 3,
    balconyNote: "Private Sliding Balcony",
    directRateFrom: 2500,
    image: "/images/rooms/super-deluxe-main.jpg",
    imageAlt:
      "Super Deluxe Room at Shakuntala Palace Puri with tufted headboard, king bed, cove ceiling lighting, lounge sofa, and sliding glass balcony",
    gallery: [
      {
        src: "/images/rooms/super-deluxe-main.jpg",
        alt: "Super Deluxe Room featuring tufted leatherette king headboard, warm cove lighting, Kalinga art, and sliding glass balcony",
        caption: "Upgraded King Bed, Cove Lighting & Private Balcony",
      },
      {
        src: "/images/rooms/super-deluxe-balcony.jpg",
        alt: "Super Deluxe Room wide view showing lounge sofa, granite floor, and open coastal balcony with seating",
        caption: "Wide Sliding Glass Balcony & Coastal Lounge Corner",
      },
    ],
    description:
      "A generous step up from our standard Deluxe tier—offering an upholstered king bed, dedicated lounge sofa, polished granite flooring, and a private sliding glass balcony welcoming Puri's morning sea breeze.",
    highlights: [
      "Upholstered leatherette headboard with king-size double bed",
      "Private sliding glass balcony with seating chairs",
      "Dedicated lounge sofa, AC, ceiling fan & wall-mounted TV",
      "Elevator access, 24/7 hot water & high-speed Wi-Fi",
    ],
  },
];

export const PURI_CHAPTERS: PuriChapter[] = [
  {
    id: "golden-beach",
    number: "01",
    title: "Swargadwar & Blue Flag Golden Beach",
    subtitle: "Dawn walks two minutes from our courtyard gate",
    distance: "100 meters",
    travelTime: "2-minute stroll",
    insiderTiming: "Best at 5:25 AM for molten Bay of Bengal sunrise",
    narrative:
      "Step out onto Gopal Ballabh Road before the town wakes. Within two minutes, fine golden sand meets rolling turquoise-amber swells of the Bay of Bengal—clean, calm, and perfumed by sea salt and early jasmine offerings.",
    image: "/images/puri-golden-beach.png",
    imageAlt:
      "Sunrise over Puri Golden Beach on the Bay of Bengal with gentle waves and distant traditional fishing boat",
  },
  {
    id: "jagannath-temple",
    number: "02",
    title: "Shree Jagannath Temple",
    subtitle: "12th-century Char Dham sanctity & living Vedic rhythm",
    distance: "2.0 kilometers",
    travelTime: "8 minutes by auto or car",
    insiderTiming: "Morning Mangal Alati (5:30 AM) or tranquil evening Sandhya Darshan",
    narrative:
      "As one of India's four sacred Char Dham shrines, the Nilachala temple governs the spiritual pulse of Puri. Our front desk guides guests on dress etiquette, mobile-locker protocols, and timing for peaceful darshan and sacred Mahaprasad.",
    image: "/images/sanctuary-detail.png",
    imageAlt:
      "Sunlit sandstone lattice shadow and brass jasmine offering celebrating Puri sacred temple architecture",
  },
  {
    id: "konark-marine-drive",
    number: "03",
    title: "Konark Sun Temple & Marine Drive",
    subtitle: "Casuarina forests leading to stone chariots of Surya",
    distance: "36 kilometers",
    travelTime: "50-minute scenic coastal drive",
    insiderTiming: "Late afternoon 3:30 PM golden light on the stone wheels",
    narrative:
      "Trace the Puri–Konark Marine Drive beside emerald casuarina groves and quiet Chandrabhaga sands to stand before the 13th-century UNESCO Black Pagoda—carved entirely as Surya Dev's twelve-wheeled solar chariot.",
    image: "/images/hero-palace.png",
    imageAlt:
      "Warm Konark sandstone archways and coastal twilight ambiance inspired by Odisha heritage architecture",
  },
  {
    id: "chilika-raghurajpur",
    number: "04",
    title: "Chilika Lagoon & Raghurajpur Artisans",
    subtitle: "Irrawaddy dolphins & living Pattachitra master painters",
    distance: "14 – 48 kilometers",
    travelTime: "25 to 75 minutes",
    insiderTiming: "Morning boat departure at Satapada (8:00 AM)",
    narrative:
      "Journey inward to Raghurajpur, where every courtyard is an open-air Pattachitra studio, or continue south to Satapada where Asia's largest brackish lagoon shelters playful Irrawaddy dolphins and migratory winter birds.",
    image: "/images/coastal-dining.png",
    imageAlt:
      "Traditional Odisha craft stoneware and hammered brass kansa table setting inspired by Raghurajpur and coastal hospitality",
  },
];

export const EXPERIENCES_AMENITIES: AmenityItem[] = [
  {
    id: "balconies",
    title: "Private Attached Balconies",
    detail: "Airy sit-out balconies welcoming the Bay of Bengal sea breeze on quiet Gopal Ballabh Road.",
    category: "Architecture",
  },
  {
    id: "elevator",
    title: "Full Elevator Access",
    detail: "Smooth lift service across all floors—thoughtfully designed for elders & multi-generational families.",
    category: "Accessibility",
  },
  {
    id: "wifi",
    title: "High-Speed Coastal Wi-Fi",
    detail: "Complimentary reliable connectivity across suites, balconies, and our rooftop terrace.",
    category: "Connectivity",
  },
  {
    id: "parking",
    title: "On-Site Guest Parking",
    detail: "Dedicated off-street parking near Swargadwar—rare convenience just steps from the sea beach.",
    category: "Arrival",
  },
  {
    id: "darshan-desk",
    title: "Temple & Heritage Concierge",
    detail: "Curated guidance for Shree Jagannath darshan, Raghurajpur craft walks, and Konark private cars.",
    category: "Concierge",
  },
  {
    id: "rooftop",
    title: "Rooftop Coastal Terrace",
    detail: "Elevated open-air terrace catching salt-sweet evening breezes and golden coastal twilight.",
    category: "Sanctuary",
  },
];

export const HOTEL_SERVICES: HotelServiceItem[] = [
  {
    id: "front-desk",
    number: "01",
    title: "24/7 Front Desk & Early-Train Welcome",
    category: "Arrival & Guest Assistance",
    summary:
      "Many Puri trains arrive before dawn. Our 24-hour reception welcomes early guests with complimentary luggage storage, fresh wash-up assistance, and early check-in priority whenever rooms are ready.",
    inclusions: [
      "Round-the-clock reception & bell assistance",
      "Complimentary secure luggage hold before check-in / after check-out",
      "ID verification & smooth direct check-in",
    ],
    whatsappPrefill: "Namaste, I want to ask about early train arrival & check-in at Shakuntala Palace Puri.",
  },
  {
    id: "darshan-concierge",
    number: "02",
    title: "Shree Jagannath Temple Darshan Guidance",
    category: "Spiritual Guidance",
    summary:
      "Navigate Singhadwara with confidence. Our desk shares daily Mangal Alati, Sakala Dhupa, and Sandhya Darshan windows, dress guidelines, locker rules, and reliable temple auto/cab rides.",
    inclusions: [
      "Up-to-date darshan & ritual timing guidance",
      "Ananda Bazaar Mahaprasad etiquette tips",
      "8-minute auto or car arrangement to Singhadwara",
    ],
    whatsappPrefill: "Namaste, I need Shree Jagannath Temple darshan & stay guidance at Shakuntala Palace Puri.",
  },
  {
    id: "transfers",
    number: "03",
    title: "Puri Station & Bhubaneswar Airport Transfers",
    category: "Airport & Railway Transfers",
    summary:
      "Skip haggling after a long journey. Pre-book clean air-conditioned sedans or spacious family SUVs directly from Puri Railway Station (3.2 km) or Biju Patnaik International Airport (62 km).",
    inclusions: [
      "Puri Railway Station pickup (approx. 10 mins)",
      "Bhubaneswar Airport (BBI) highway pickup (approx. 90 mins)",
      "Flight/train delay tracking by our desk",
    ],
    whatsappPrefill: "Namaste, I would like to arrange station/airport pickup for my stay at Shakuntala Palace Puri.",
  },
  {
    id: "excursions",
    number: "04",
    title: "Konark, Chilika & Raghurajpur Day Tours",
    category: "Local Experiences",
    summary:
      "Discover Odisha's architectural and natural wonders with curated private half-day and full-day routes starting right outside our Gopal Ballabh Road porch.",
    inclusions: [
      "Konark Sun Temple & Chandrabhaga via Marine Drive (36 km)",
      "Chilika Lake Satapada Irrawaddy dolphin boat coordination (48 km)",
      "Raghurajpur Pattachitra heritage crafts village (14 km)",
    ],
    whatsappPrefill: "Namaste, please share private cab rates for Konark / Chilika tours from Shakuntala Palace Puri.",
  },
  {
    id: "elevator-elders",
    number: "05",
    title: "Full Elevator Access & Senior-Citizen Comfort",
    category: "Accessibility",
    summary:
      "Thoughtfully equipped for multi-generational family pilgrimages. Smooth lift service connects every guest floor, complemented by attached Western bathrooms and polite room-service support.",
    inclusions: [
      "Modern elevator serving all upper room floors",
      "Lower-floor or near-lift room allocation on request",
      "Hot water & 24/7 intercom to front desk",
    ],
    whatsappPrefill: "Namaste, we are traveling with senior citizens and need lift-accessible rooms at Shakuntala Palace.",
  },
  {
    id: "parking-wifi",
    number: "06",
    title: "On-Site Parking & High-Speed Coastal Wi-Fi",
    category: "Modern Essentials",
    summary:
      "Rare off-street convenience in the Swargadwar beach zone—arrive in your own vehicle with on-site parking and stay connected with dependable Wi-Fi throughout rooms and common spaces.",
    inclusions: [
      "Dedicated on-site guest parking space",
      "Complimentary high-speed Wi-Fi in all rooms",
      "Power backup & smart LED TVs in suites",
    ],
    whatsappPrefill: "Namaste, I am driving to Puri and want to confirm room + parking availability at Shakuntala Palace.",
  },
  {
    id: "housekeeping-dining",
    number: "07",
    title: "In-Room Service, Housekeeping & Rooftop Terrace",
    category: "In-Room Comfort",
    summary:
      "Enjoy daily fresh housekeeping, tea/refreshment service in your room, an elevated rooftop terrace for cool sea breezes, and walking access to Swargadwar's finest pure-veg kitchens.",
    inclusions: [
      "Daily housekeeping & sanitized cotton linens",
      "In-room beverages, snacks & vegetarian room service",
      "Open-air rooftop terrace steps from Golden Beach",
    ],
    whatsappPrefill: "Namaste, I have a question about in-room hospitality & dining at Shakuntala Palace Puri.",
  },
  {
    id: "group-rath-yatra",
    number: "08",
    title: "Family Reunions & Rath Yatra Group Stays",
    category: "Group Hospitality",
    summary:
      "Planning a family pilgrimage, Kartik Purnima bath, or Rath Yatra trip? Reserve adjacent balcony rooms or multi-room family blocks with personalized direct coordination.",
    inclusions: [
      "Adjacent room blocks on the same floor",
      "Priority advance holds for Rath Yatra & peak festivals",
      "Flexible extra-bed & child stay assistance",
    ],
    whatsappPrefill: "Namaste, I want to book multiple rooms for a family/group stay at Shakuntala Palace Puri.",
  },
];

export const ROOM_POLICIES = [
  { label: "Check-In", value: "12:00 PM IST (Complimentary early bag drop)" },
  { label: "Check-Out", value: "10:00 AM IST" },
  { label: "Identification", value: "Valid Govt. Photo ID for all adult guests" },
  { label: "Direct Guarantee", value: "Zero OTA fees · Priority balcony allocation" },
];

export const GUEST_VOICES: GuestVoice[] = [
  {
    id: "voice-1",
    quote:
      "Stepping out to Golden Beach in two minutes at sunrise while returning to such calm, spacious balcony rooms made our family pilgrimage effortless.",
    guest: "Anirban & Meera Chatterjee",
    origin: "Kolkata",
    stayNote: "Stayed in The Shakuntala Palace Suite",
  },
  {
    id: "voice-2",
    quote:
      "The staff handled our parents' darshan timings and station pickup with quiet warmth. Lift access and spotlessly clean rooms meant zero stress for elders.",
    guest: "Dr. Subhashis Mohanty",
    origin: "Bhubaneswar",
    stayNote: "Stayed in Kalinga Heritage Deluxe",
  },
  {
    id: "voice-3",
    quote:
      "Tucked just behind the seafront bustle on Gopal Ballabh Road—quiet enough for afternoon rest yet a short stroll to Swargadwar and the temple route.",
    guest: "Priyanka Deshmukh",
    origin: "Pune",
    stayNote: "Stayed in Coastal Verandah Room",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "faq-beach-distance",
    question: "How far is Shakuntala Palace from Puri Sea Beach and Swargadwar?",
    answer:
      "Shakuntala Palace is situated on Gopal Ballabh Road (back side of Puri Hotel) in the Swargadwar Sea Beach area—just 100 meters, or an easy 2-minute walk, from Puri Golden Beach.",
  },
  {
    id: "faq-temple-distance",
    question: "How far is Shree Jagannath Temple from the hotel?",
    answer:
      "Shree Jagannath Temple (Singhadwara) is approximately 2 kilometers away—around 8 minutes by auto-rickshaw or private cab, which our 24/7 front desk can arrange on request.",
  },
  {
    id: "faq-amenities",
    question: "Does Shakuntala Palace have a lift, AC rooms, balconies, and parking?",
    answer:
      "Yes. All guest rooms feature air conditioning, attached Western bathrooms, televisions, complimentary Wi-Fi, and most feature spacious private balconies. The property also provides elevator/lift access, a rooftop terrace, and on-site parking.",
  },
  {
    id: "faq-checkin",
    question: "What are the check-in and check-out timings?",
    answer:
      "Standard check-in begins at 12:00 PM IST and check-out is at 10:00 AM IST. Because Puri trains arrive early in the morning, we gladly store luggage and assist with early check-in subject to room readiness.",
  },
  {
    id: "faq-transfers",
    question: "Can the hotel arrange Puri Railway Station or Bhubaneswar Airport pickup?",
    answer:
      "Yes. Puri Railway Station is 3.2 km (10 minutes) away and Biju Patnaik International Airport in Bhubaneswar is 62 km (90 minutes) away. Contact our reservations desk on +91 85218 06846 or WhatsApp to pre-arrange a private car.",
  },
  {
    id: "faq-direct-booking",
    question: "Why reserve directly through shakuntalapalacepuri.co.in?",
    answer:
      "Direct reservations through our official website or WhatsApp concierge receive transparent direct rates, priority allocation of upper-floor balcony rooms, flexible pilgrim timing support, and zero intermediary fees.",
  },
];

export const ROOMS_FAQS: FaqItem[] = [
  {
    id: "rooms-sea-view",
    question: "Which room categories at Shakuntala Palace have sea-view or private balconies?",
    answer:
      "Six of our eight categories—Partial Sea-View Balcony Room, Coastal Deluxe King Room, Kalinga Heritage Balcony Double, Executive Cove-Lit King Room, Grand Four-Bed Palace Family Suite, and Super Deluxe Room—feature private attached balconies or balcony access. Guests in upper-floor Partial Sea-View Balcony Rooms also enjoy a coastal glimpse toward Golden Beach.",
  },
  {
    id: "rooms-family-beds",
    question: "Do you have dedicated 3-bed or 4-bed family rooms without extra floor mattresses?",
    answer:
      "Yes. Our Teak Ceiling Triple Family Room (370 sq.ft) includes one King bed plus one permanent Single bed for 3–4 guests, and our Grand Four-Bed Palace Family Suite (460 sq.ft) includes two full Double beds plus a lounge sofa comfortably accommodating 4–5 family members.",
  },
  {
    id: "rooms-elevator",
    question: "Are upper-floor rooms accessible by lift for senior citizens?",
    answer:
      "Yes. A modern passenger elevator serves all upper room floors from the ground reception and courtyard parking level, making every room tier comfortable for senior pilgrims and guests with luggage.",
  },
  {
    id: "rooms-inclusions",
    question: "What amenities are included in direct room tariffs?",
    answer:
      "Every room at Shakuntala Palace includes air conditioning, ceiling fan, attached Western bathroom with 24/7 hot geyser water, LED television, complimentary Wi-Fi, bedside intercom, daily housekeeping, and fresh cotton linens.",
  },
];

export const SERVICES_FAQS: FaqItem[] = [
  {
    id: "services-early-train",
    question: "Do you assist guests arriving on early-morning Puri Express trains before 12:00 PM check-in?",
    answer:
      "Yes. Our 24/7 front desk on Gopal Ballabh Road welcomes early-train arrivals with complimentary secure luggage storage and wash-up support, and prioritizes early check-in whenever clean rooms become ready.",
  },
  {
    id: "services-airport-pickup",
    question: "How far is Shakuntala Palace from Puri Railway Station and Bhubaneswar Airport?",
    answer:
      "Puri Railway Station (PURI) is 3.2 km away (around 10 minutes by car or auto-rickshaw), and Biju Patnaik International Airport (BBI) in Bhubaneswar is 62 km away (around 90 minutes via NH-316). Both pickups can be pre-arranged via our WhatsApp concierge.",
  },
  {
    id: "services-darshan",
    question: "Does the hotel help with Shree Jagannath Temple darshan timings and Konark trips?",
    answer:
      "Yes. While temple tickets and shrines operate independently, our reception team guides guests daily on Mangal Alati and Sandhya Darshan windows, Mahaprasad etiquette, and arranges private AC cars to Shree Jagannath Temple (2.0 km), Konark Sun Temple (36 km), Raghurajpur (14 km), and Chilika Lake (48 km).",
  },
  {
    id: "services-parking-wifi",
    question: "Does Shakuntala Palace provide on-site car parking near Swargadwar?",
    answer:
      "Yes. Guests traveling in private vehicles enjoy dedicated on-site courtyard parking at the property along with complimentary Wi-Fi and generator backup.",
  },
];
