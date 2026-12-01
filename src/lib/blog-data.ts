export type BlogCategory =
  | "Temple & Pilgrimage"
  | "Beaches & Coast"
  | "Itineraries"
  | "Stay Guide"
  | "Food & Culture"
  | "Travel Tips";

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  publishedAt: string;
  readTime: string;
  author: string;
  coverImage: string;
  coverAlt: string;
  featured?: boolean;
  keyTakeaways: string[];
  sections: BlogSection[];
  relatedRoomId: string;
  seoKeywords: string[];
}

export const BLOG_CATEGORIES: Array<"All Stories" | BlogCategory> = [
  "All Stories",
  "Temple & Pilgrimage",
  "Beaches & Coast",
  "Itineraries",
  "Stay Guide",
  "Food & Culture",
  "Travel Tips",
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "shree-jagannath-temple-darshan-guide-from-swargadwar",
    title:
      "Shree Jagannath Temple Darshan Guide: Timings, Protocol & Tips from Swargadwar",
    excerpt:
      "Plan a peaceful darshan at the 12th-century Shree Jagannath Mandir just 2 km from Shakuntala Palace—covering Mangal Alati hours, locker etiquette, Singhadwara entry, and Ananda Bazaar Mahaprasad.",
    category: "Temple & Pilgrimage",
    publishedAt: "2026-11-22",
    readTime: "7 min read",
    author: "Shakuntala Palace Concierge Desk",
    coverImage: "/images/journal/jagannath-darshan-guide.jpg",
    coverAlt:
      "Early-dawn Mangal Alati view of Shree Jagannath Temple Singhadwara, Aruna Stambha, Nilachakra, and calm morning pilgrims in Puri",
    featured: true,
    relatedRoomId: "kalinga-heritage-deluxe",
    seoKeywords: [
      "Jagannath temple darshan timings from Swargadwar",
      "hotel near Shree Jagannath Temple Puri",
      "Puri temple dress code and locker guide",
      "Mahaprasad Ananda Bazaar Puri guide",
    ],
    keyTakeaways: [
      "Shree Jagannath Mandir (Singhadwara) is only 2.0 km (~8 minutes by auto) from Shakuntala Palace on Gopal Ballabh Road.",
      "Mobile phones, cameras, and leather belts/wallets are strictly prohibited inside; leave valuables safely in your hotel room before leaving.",
      "Morning Mangal Alati opens around 5:00–5:30 AM and offers the calmest spiritual darshan window.",
      "Senior citizens staying at Shakuntala Palace enjoy elevator access and 24×7 hot water before early-morning temple visits.",
    ],
    sections: [
      {
        heading: "Best Darshan Windows from Gopal Ballabh Road",
        paragraphs: [
          "Staying in the calm Swargadwar corridor places you close enough to Shree Jagannath Temple (2.0 km) that you can wake at 4:45 AM, prepare comfortably with 24×7 hot geyser water, and reach Singhadwara within eight minutes by auto-rickshaw.",
          "For families with senior parents or young children, early morning Mangal Alati (around 5:30 AM) and late evening Sandhya Alati offer milder coastal temperatures and smoother queue movement than peak midday hours.",
        ],
        bullets: [
          "Mangal Alati & Abakasha (5:00 AM – 7:30 AM): Quietest, most atmospheric temple dawn.",
          "Sakala Dhupa (10:00 AM – 11:00 AM): Sacred morning offering period.",
          "Ananda Bazaar Mahaprasad (12:30 PM – 3:00 PM): Fresh Chhappan Bhog arrival.",
          "Sandhya Darshan (7:00 PM – 8:30 PM): Luminous evening oil-lamp ambiance.",
        ],
      },
      {
        heading: "What to Carry & Locker Etiquette",
        paragraphs: [
          "Electronic devices including mobile phones, smartwatches, earpods, and cameras—as well as leather items—are not permitted inside the temple complex. Instead of standing in external locker queues outside the main gate, most guests at Shakuntala Palace leave phones and bags safely locked in their rooms.",
          "Carry only minimal cash in a small cloth pouch for offerings, tulsi garlands, or Ananda Bazaar Mahaprasad.",
        ],
        bullets: [
          "Dress modestly in traditional Indian or comfortable full-length cotton attire.",
          "Footwear stands operate near all four cardinal gates—Singhadwara (East) is closest from Grand Road.",
          "Ask our 24×7 front desk before departing so we can confirm live ritual timings and arrange trusted auto transport.",
        ],
      },
      {
        heading: "Returning to Rest & Refresh",
        paragraphs: [
          "After walking through the sprawling inner courtyard and Ananda Bazaar, nothing feels better than returning within ten minutes to cool marble floors, air-conditioned calm, and elevator access directly to your room floor—especially helpful for elderly family members.",
        ],
      },
    ],
  },
  {
    slug: "puri-golden-beach-swargadwar-morning-guide",
    title:
      "Morning Rituals on Puri Golden Beach: Sunrise Walks 2 Minutes from Our Gate",
    excerpt:
      "Step outside Shakuntala Palace onto Gopal Ballabh Road at 5:20 AM and reach Puri's Blue Flag Golden Beach in under two minutes for calm waves, sunrise tea, and coastal photography.",
    category: "Beaches & Coast",
    publishedAt: "2026-11-19",
    readTime: "5 min read",
    author: "Editorial Desk, Puri",
    coverImage: "/images/journal/golden-beach-morning-rituals.jpg",
    coverAlt:
      "Sunrise morning ritual on Puri Blue Flag Golden Beach with steaming clay kulhad tea on a coastal boardwalk rail and walkers along the Bay of Bengal shore",
    relatedRoomId: "coastal-verandah",
    seoKeywords: [
      "hotel 2 minutes from Puri Golden Beach",
      "Swargadwar beach morning walk",
      "Blue Flag Golden Beach Puri sunrise time",
      "sea view balcony hotel Gopal Ballabh Road",
    ],
    keyTakeaways: [
      "Golden Beach lies just 100–200 meters (a 2-minute walk) from Shakuntala Palace.",
      "Between 5:15 AM and 6:15 AM, the shoreline is clean, uncrowded, and ideal for yoga or family photographs.",
      "Freshly washed beach towels and warm morning tea are ready whenever you step back indoors.",
    ],
    sections: [
      {
        heading: "Why Gopal Ballabh Road Gives You the Best of Both Worlds",
        paragraphs: [
          "Hotels situated directly inside the noisy bus-stand belt miss the ocean breeze, while resorts far down Marine Drive require expensive cab rides back to Swargadwar. Shakuntala Palace sits quietly right behind Puri Hotel on Gopal Ballabh Road—tucked away from traffic noise yet just a two-minute stroll from the sand.",
          "Guests staying in our Partial Sea-View Balcony Rooms even catch the early coastal glow and ocean horizon directly through their sliding balcony doors.",
        ],
      },
      {
        heading: "Blue Flag Zone & Family Bathing Safety",
        paragraphs: [
          "Puri's Golden Beach holds international Blue Flag certification for cleanliness, lifeguard coverage, and paved boardwalk seating. For safe family sea-bathing, stick to the marked lifeguard zones between 6:30 AM and 10:00 AM, and watch for the red/yellow flag advisories.",
        ],
        bullets: [
          "Bring an extra cotton change or wrap; ask reception for fresh bath towels before heading out.",
          "Rinse sand outside the ground courtyard before taking the elevator up to your room.",
          "Evening promenade near Swargadwar offers handmade seashell crafts, roasted corn, and cool sea wind.",
        ],
      },
    ],
  },
  {
    slug: "3-day-puri-konark-chilika-raghurajpur-itinerary",
    title:
      "The Complete 3-Day Puri, Konark, Chilika & Raghurajpur Coastal Itinerary",
    excerpt:
      "A relaxed 3-day itinerary designed for families and senior travelers using Shakuntala Palace as your calm Puri base—balancing sacred shrines, UNESCO stone chariots, dolphins, and artisan villages.",
    category: "Itineraries",
    publishedAt: "2026-11-16",
    readTime: "8 min read",
    author: "Shakuntala Palace Travel Desk",
    coverImage: "/images/journal/puri-konark-chilika-itinerary.jpg",
    coverAlt:
      "Golden afternoon coastal Odisha journey showing Konark Sun Temple carved stone chariot wheel beside palm groves and Chilika coastal boats",
    relatedRoomId: "teak-triple-family",
    seoKeywords: [
      "3 day Puri Konark Chilika family itinerary",
      "Puri to Konark Sun Temple Marine Drive cab",
      "Raghurajpur Pattachitra village tour from Puri",
      "Chilika Lake Satapada dolphin trip from Puri",
    ],
    keyTakeaways: [
      "Day 1 centers on dawn beach walks and peaceful Shree Jagannath Temple darshan.",
      "Day 2 covers Raghurajpur Artisan Village (14 km) & the UNESCO Konark Sun Temple via Marine Drive (36 km).",
      "Day 3 takes an early boat trip to Chilika Lagoon at Satapada (48 km) to spot Irrawaddy dolphins.",
    ],
    sections: [
      {
        heading: "Day 1: Sacred Puri & Swargadwar Shores",
        paragraphs: [
          "Arrive at Puri Railway Station (just 10 minutes from our hotel) and settle into your air-conditioned balcony room. Spend the early afternoon resting before taking an unhurried evening walk to Golden Beach, followed by Sandhya Darshan at Shree Jagannath Mandir.",
        ],
      },
      {
        heading: "Day 2: Raghurajpur Artisans & Konark Marine Drive",
        paragraphs: [
          "Depart at 8:30 AM via our reception travel desk in a private AC sedan or Innova. Stop first at Raghurajpur Heritage Crafts Village (14 km, 25 minutes) where families paint palm-leaf etchings and Pattachitra scrolls inside courtyard homes.",
          "Continue via the tree-lined Puri–Konark Marine Drive along Chandrabhaga Beach to reach the 13th-century Konark Sun Temple before late-afternoon golden light illuminates its intricately carved twelve chariot wheels.",
        ],
      },
      {
        heading: "Day 3: Chilika Lagoon Dolphins & Departure",
        paragraphs: [
          "Leave by 7:30 AM for Satapada on Chilika Lake (48 km, ~75 minutes) to board a tranquil boat onto Asia's largest brackish-water lagoon. Morning hours offer the best sightings of rare Irrawaddy dolphins before returning to Puri for Mahaprasad lunch and station drop-off.",
        ],
      },
    ],
  },
  {
    slug: "how-to-choose-best-family-hotel-near-puri-sea-beach",
    title:
      "How to Choose the Best Family Hotel Near Puri Sea Beach (Senior & Kid Friendly)",
    excerpt:
      "Before booking a hotel in Puri for your parents or family, check five essentials—elevator access, true multi-bed room layouts, quiet approach lanes, hot water reliability, and direct tariffs.",
    category: "Stay Guide",
    publishedAt: "2026-11-12",
    readTime: "6 min read",
    author: "Hospitality Team, Shakuntala Palace",
    coverImage: "/images/rooms/room-15.jpg",
    coverAlt:
      "Four-Bed Family Suite with two full double beds and sunny balcony at Shakuntala Palace Puri",
    relatedRoomId: "shakuntala-palace-suite",
    seoKeywords: [
      "best family hotel in Puri with lift",
      "4 bed family room hotel Puri Golden Beach",
      "senior citizen friendly hotel near Puri beach",
      "Shakuntala Palace Puri direct booking benefits",
    ],
    keyTakeaways: [
      "Avoid steep walk-up guesthouses—verify true elevator access to every guest floor.",
      "Look for permanent triple-bed (1 King + 1 Single) or 4-bed (2 Full Double Beds) layouts rather than cramped floor mattresses.",
      "Book directly over WhatsApp or phone to confirm exact balcony preferences and save OTA commission markups.",
    ],
    sections: [
      {
        heading: "1. Elevator Access & Elderly Mobility",
        paragraphs: [
          "Many older lodges around Swargadwar lack elevators, forcing senior pilgrims to climb three or four flights of stairs after long temple visits. At Shakuntala Palace, a smooth modern elevator connects our ground courtyard and parking directly to every guest corridor.",
        ],
      },
      {
        heading: "2. Real Multi-Bed Room Configurations",
        paragraphs: [
          "Inspect actual room photos before paying. Our Teak Ceiling Triple Family Room pairs one full King bed with a genuine permanent Single bed, while our Grand Four-Bed Palace Suite offers two full Double beds plus a 3-seater sofa lounge so 4 to 5 family members rest comfortably together.",
        ],
      },
      {
        heading: "3. Direct Room Verification Over WhatsApp",
        paragraphs: [
          "Booking portals rarely guarantee floor level or balcony orientation. When you contact Shakuntala Palace directly on WhatsApp (+91 94390 01586), our front desk can share a live room video, confirm adjoining rooms for families, and lock transparent direct rates with zero hidden fees.",
        ],
      },
    ],
  },
  {
    slug: "odia-satvik-food-mahaprasad-dining-guide-puri",
    title:
      "Satvik Dining, Temple Mahaprasad & Authentic Odia Flavors Around Swargadwar",
    excerpt:
      "Discover what to eat during your stay in Puri—from sacred earthen-pot Abhada Mahaprasad and wholesome Dalma to crispy Puri Khaja and pure-veg family meals.",
    category: "Food & Culture",
    publishedAt: "2026-11-08",
    readTime: "5 min read",
    author: "Culinary Concierge, Puri",
    coverImage: "/images/coastal-dining.png",
    coverAlt:
      "Pure-vegetarian Odia hospitality and brass kansa dining table experience in Puri",
    relatedRoomId: "coastal-deluxe-king",
    seoKeywords: [
      "best pure veg food near Swargadwar Puri",
      "Puri Jagannath Mahaprasad guide",
      "Odia Dalma and Khaja near Golden Beach",
      "family dining hotel Gopal Ballabh Road Puri",
    ],
    keyTakeaways: [
      "Temple Abhada Mahaprasad is cooked without onion or garlic over wood fires in earthen pots.",
      "Try local favorites around Swargadwar: Odia Dalma, Kanika (fragrant sweet rice), Chhena Poda, and crispy Khaja.",
      "Our in-room thermos & intercom tea service ensures comforting hot beverages right after dawn beach walks.",
    ],
    sections: [
      {
        heading: "Understanding Sacred Temple Mahaprasad (Abhada)",
        paragraphs: [
          "Steaming earthen pots stacked atop one another in the Shree Jagannath Temple kitchen prepare one of the world's oldest satvik culinary traditions. Available to visitors at Ananda Bazaar inside the temple perimeter, a full Mahaprasad thali features fragrant Kanika rice, spiced Dalma, Besara (mustard vegetable medley), and sweet Kheer.",
        ],
      },
      {
        heading: "Sweets & Family Dining Around Gopal Ballabh Road",
        paragraphs: [
          "Within walking distance of Shakuntala Palace along Gopal Ballabh Road and Swargadwar, dozens of clean pure-vegetarian restaurants serve North Indian, South Indian, and authentic Odia thalis suited to families with elders and kids. Before returning home, pick up freshly layered Puri Khaja and caramelized Chhena Poda from trusted heritage sweet shops near Grand Road.",
        ],
      },
    ],
  },
  {
    slug: "reaching-shakuntala-palace-puri-railway-station-airport",
    title:
      "How to Reach Shakuntala Palace Puri Smoothly from Puri Station & Bhubaneswar Airport",
    excerpt:
      "Exact route, landmarks, travel duration, and courtyard parking details to arrive stress-free at Back Side of Puri Hotel, Gopal Ballabh Road, Swargadwar.",
    category: "Travel Tips",
    publishedAt: "2026-11-03",
    readTime: "4 min read",
    author: "Shakuntala Palace Front Desk",
    coverImage: "/images/gmb/shakuntala-real-2.jpg",
    coverAlt:
      "Daytime exterior of Shakuntala Palace Puri showing English and Odia signage on Gopal Ballabh Road",
    relatedRoomId: "executive-cove-king",
    seoKeywords: [
      "Puri railway station to Shakuntala Palace distance",
      "Bhubaneswar airport to Gopal Ballabh Road Puri taxi",
      "Shakuntala Palace address Back Side of Puri Hotel",
      "Puri hotel with parking near sea beach",
    ],
    keyTakeaways: [
      "From Puri Railway Station (PURI): 3.2 km (~10 minutes by auto-rickshaw or pre-arranged hotel cab).",
      "From Bhubaneswar BBI Airport: 62 km (~90 minutes via NH-316 coastal expressway).",
      "Landmark to tell your driver: Back Side of Puri Hotel, Gopal Ballabh Road, near Swargadwar.",
    ],
    sections: [
      {
        heading: "Arriving by Train (Puri Railway Station · 10 Mins)",
        paragraphs: [
          "Shakuntala Palace sits just 3.2 km west of Puri Railway Station via VIP Road and Chakra Tirtha / Marine Drive toward Swargadwar. Exit from the main station gate and mention 'Gopal Ballabh Road, Back Side of Puri Hotel' — every local auto driver recognizes the landmark immediately.",
        ],
      },
      {
        heading: "Arriving by Flight (Bhubaneswar Airport BBI · 90 Mins)",
        paragraphs: [
          "Biju Patnaik International Airport in Bhubaneswar is 62 km away along the smooth four-lane NH-316 Puri highway. Message our WhatsApp concierge 24 hours before landing and we can dispatch a clean AC sedan or SUV with a driver holding your name placard.",
        ],
      },
      {
        heading: "Driving in Your Own Vehicle",
        paragraphs: [
          "Guests arriving by road from Kolkata, Bhubaneswar, Cuttack, or Visakhapatnam benefit from complimentary on-site courtyard parking right beside our lobby entrance—sparing you the hassle of paid street parking near Swargadwar.",
        ],
      },
    ],
  },
];
