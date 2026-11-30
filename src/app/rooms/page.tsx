import type { Metadata } from "next";
import { ROOMS_METADATA, SITE_URL } from "@/lib/seo-config";
import { RoomsClientView } from "@/components/rooms/RoomsClientView";

export const metadata: Metadata = {
  title: ROOMS_METADATA.title,
  description: ROOMS_METADATA.description,
  keywords: ROOMS_METADATA.keywords,
  alternates: {
    canonical: `${SITE_URL}/rooms`,
  },
  openGraph: {
    title: `${ROOMS_METADATA.title} | Shakuntala Palace Puri`,
    description: ROOMS_METADATA.description,
    url: `${SITE_URL}/rooms`,
    images: [
      {
        url: "/images/rooms/room-26.jpg",
        width: 1600,
        height: 1200,
        alt: "Partial Sea-View Balcony Room at Shakuntala Palace Puri overlooking Golden Beach",
      },
    ],
  },
};

export default function RoomsPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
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
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <RoomsClientView />
    </>
  );
}
