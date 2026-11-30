import { HOTEL_BRAND, SUITES, FAQS } from "@/lib/hotel-data";
import { SITE_URL, SEO_METADATA } from "@/lib/seo-config";

export function HotelJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Hotel",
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
          `${SITE_URL}/images/hero-palace.png`,
          `${SITE_URL}/images/suite-verandah.png`,
          `${SITE_URL}/images/suite-heritage.png`,
          `${SITE_URL}/images/suite-palace.png`,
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
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.0",
          bestRating: "5",
          worstRating: "1",
          reviewCount: "180",
        },
        amenityFeature: [
          { "@type": "LocationFeatureSpecification", name: "Air Conditioning", value: true },
          { "@type": "LocationFeatureSpecification", name: "Private Balcony", value: true },
          { "@type": "LocationFeatureSpecification", name: "Elevator / Lift", value: true },
          { "@type": "LocationFeatureSpecification", name: "Free High-Speed Wi-Fi", value: true },
          { "@type": "LocationFeatureSpecification", name: "On-Site Parking", value: true },
          { "@type": "LocationFeatureSpecification", name: "Rooftop Coastal Terrace", value: true },
          { "@type": "LocationFeatureSpecification", name: "24-Hour Front Desk & Temple Concierge", value: true },
        ],
        containsPlace: SUITES.map((suite) => ({
          "@type": "HotelRoom",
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
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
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
