import { HOTEL_BRAND, SUITES } from "@/lib/hotel-data";
import { SITE_URL, SEO_METADATA } from "@/lib/seo-config";

export function HotelJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Hotel", "LocalBusiness"],
        "@id": `${SITE_URL}/#hotel`,
        name: HOTEL_BRAND.name,
        alternateName: HOTEL_BRAND.fullName,
        url: SITE_URL,
        description: SEO_METADATA.description,
        telephone: HOTEL_BRAND.contact.primaryPhone,
        email: HOTEL_BRAND.contact.email,
        priceRange: HOTEL_BRAND.policies.priceRange,
        checkinTime: HOTEL_BRAND.policies.checkInSchema,
        checkoutTime: HOTEL_BRAND.policies.checkOutSchema,
        currenciesAccepted: "INR",
        paymentAccepted: "Cash, UPI, Credit Card, Debit Card",
        hasMap: HOTEL_BRAND.gmbUrl,
        sameAs: [HOTEL_BRAND.gmbUrl],
        image: [
          `${SITE_URL}/images/hotel-facade-front-hd.jpg`,
          `${SITE_URL}/images/services/hero-reception-hd.jpg`,
          `${SITE_URL}/images/rooms/room-26.jpg`,
          `${SITE_URL}/images/rooms/room-15.jpg`,
          `${SITE_URL}/images/puri-golden-beach.png`,
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress: HOTEL_BRAND.address.street,
          addressLocality: "Puri",
          addressRegion: "Odisha",
          postalCode: HOTEL_BRAND.address.postalCode,
          addressCountry: HOTEL_BRAND.address.countryCode,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: HOTEL_BRAND.coordinates.lat,
          longitude: HOTEL_BRAND.coordinates.lng,
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: HOTEL_BRAND.contact.primaryPhone,
            contactType: "reservations",
            areaServed: "IN",
            availableLanguage: ["English", "Hindi", "Odia", "Bengali"],
          },
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "00:00",
            closes: "23:59",
          },
        ],
        amenityFeature: [
          { "@type": "LocationFeatureSpecification", name: "Air Conditioning", value: true },
          { "@type": "LocationFeatureSpecification", name: "Private Attached Balcony", value: true },
          { "@type": "LocationFeatureSpecification", name: "Elevator / Lift Access", value: true },
          { "@type": "LocationFeatureSpecification", name: "Free High-Speed Wi-Fi", value: true },
          { "@type": "LocationFeatureSpecification", name: "On-Site Courtyard Guest Parking", value: true },
          { "@type": "LocationFeatureSpecification", name: "Rooftop Coastal Terrace", value: true },
          { "@type": "LocationFeatureSpecification", name: "24-Hour Front Desk & Temple Guidance", value: true },
        ],
        containsPlace: SUITES.map((suite) => ({
          "@type": "HotelRoom",
          "@id": `${SITE_URL}/rooms#${suite.id}`,
          name: suite.name,
          description: suite.description,
          floorSize: {
            "@type": "QuantitativeValue",
            value: suite.sizeSqFt,
            unitCode: "FTK",
          },
          occupancy: {
            "@type": "QuantitativeValue",
            maxValue: suite.maxOccupancy,
          },
          bed: {
            "@type": "BedDetails",
            typeOfBed: suite.bedConfig,
          },
          offers: {
            "@type": "Offer",
            price: suite.directRateFrom,
            priceCurrency: "INR",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/rooms#${suite.id}`,
          },
          image: `${SITE_URL}${suite.image}`,
        })),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: `${HOTEL_BRAND.name} Puri`,
        description: SEO_METADATA.description,
        inLanguage: "en-IN",
        publisher: {
          "@id": `${SITE_URL}/#hotel`,
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
