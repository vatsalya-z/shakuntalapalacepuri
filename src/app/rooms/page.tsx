import type { Metadata } from "next";
import { ROOMS_METADATA, SITE_URL, buildPageMetadata } from "@/lib/seo-config";
import { ROOMS_FAQS, SUITES } from "@/lib/hotel-data";
import { RoomsClientView } from "@/components/rooms/RoomsClientView";

export const metadata: Metadata = buildPageMetadata({
  title: ROOMS_METADATA.title,
  description: ROOMS_METADATA.description,
  path: "/rooms",
  keywords: ROOMS_METADATA.keywords,
  image: "/images/rooms/room-26.jpg",
  imageAlt:
    "Partial Sea-View Balcony Room at Shakuntala Palace Puri overlooking Golden Beach",
  imageWidth: 1600,
  imageHeight: 1200,
});

export default function RoomsPage() {
  const roomsSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/rooms#webpage`,
        url: `${SITE_URL}/rooms`,
        name: ROOMS_METADATA.title,
        description: ROOMS_METADATA.description,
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
            name: "Rooms & Suites",
            item: `${SITE_URL}/rooms`,
          },
        ],
      },
      {
        "@type": "OfferCatalog",
        name: "Guest Rooms & Family Suites at Shakuntala Palace Puri",
        url: `${SITE_URL}/rooms`,
        itemListElement: SUITES.map((suite, index) => ({
          "@type": "Offer",
          position: index + 1,
          priceCurrency: "INR",
          price: suite.directRateFrom,
          url: `${SITE_URL}/rooms#${suite.id}`,
          itemOffered: {
            "@type": "HotelRoom",
            name: suite.name,
            description: suite.description,
            bed: { "@type": "BedDetails", typeOfBed: suite.bedConfig },
            occupancy: {
              "@type": "QuantitativeValue",
              maxValue: suite.maxOccupancy,
            },
            floorSize: {
              "@type": "QuantitativeValue",
              value: suite.sizeSqFt,
              unitCode: "FTK",
            },
          },
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: ROOMS_FAQS.map((faq) => ({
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
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(roomsSchema) }}
      />
      <RoomsClientView />
    </>
  );
}
