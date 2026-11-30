import type { Metadata } from "next";
import { GALLERY_METADATA, SITE_URL } from "@/lib/seo-config";
import { GALLERY_ITEMS, HOTEL_BRAND } from "@/lib/hotel-data";
import { GMB_CATEGORY_PHOTOS } from "@/lib/gmb-gallery-manifest";
import { GalleryClientView } from "@/components/gallery/GalleryClientView";

export const metadata: Metadata = {
  title: GALLERY_METADATA.title,
  description: GALLERY_METADATA.description,
  keywords: GALLERY_METADATA.keywords,
  alternates: {
    canonical: "/gallery",
  },
  openGraph: {
    title: `${GALLERY_METADATA.title} | ${HOTEL_BRAND.name}`,
    description: GALLERY_METADATA.description,
    url: `${SITE_URL}/gallery`,
    images: [
      {
        url: "/images/hotel-hero-building-edited-hd.jpg",
        width: 2560,
        height: 1440,
        alt: "Illuminated coastal architecture of Shakuntala Palace Puri",
      },
    ],
  },
};

export default function GalleryPage() {
  const schemaHighlights = [
    ...GMB_CATEGORY_PHOTOS.rooms.slice(0, 4).map((p) => ({
      src: p.src,
      name: `${p.label} — Shakuntala Palace Puri`,
      description:
        "Verified guest room photograph from Google Maps listing at Shakuntala Palace, Puri.",
    })),
    ...GMB_CATEGORY_PHOTOS.exterior.slice(0, 3).map((p) => ({
      src: p.src,
      name: `${p.label} — Shakuntala Palace Puri`,
      description:
        "Verified exterior property photograph from Google Maps listing on Gopal Ballabh Road, Puri.",
    })),
    ...GMB_CATEGORY_PHOTOS["food-and-drink"].slice(0, 2).map((p) => ({
      src: p.src,
      name: `${p.label} — Shakuntala Palace Puri`,
      description:
        "Verified dining and food photograph from Google Maps listing at Shakuntala Palace, Puri.",
    })),
    ...GALLERY_ITEMS.map((item) => ({
      src: item.src,
      name: item.title,
      description: item.caption,
    })),
  ];

  const gallerySchema = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    "@id": `${SITE_URL}/gallery#imagegallery`,
    name: `${HOTEL_BRAND.name} Photo Gallery`,
    description: GALLERY_METADATA.description,
    url: `${SITE_URL}/gallery`,
    associatedMedia: schemaHighlights.map((item) => ({
      "@type": "ImageObject",
      contentUrl: `${SITE_URL}${item.src}`,
      name: item.name,
      description: item.description,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(gallerySchema) }}
      />
      <GalleryClientView />
    </>
  );
}
