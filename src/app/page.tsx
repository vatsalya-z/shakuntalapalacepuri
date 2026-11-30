import type { Metadata } from "next";
import { FAQS } from "@/lib/hotel-data";
import { buildPageMetadata, SEO_METADATA, SITE_URL } from "@/lib/seo-config";
import { HeroSection } from "@/components/home/HeroSection";
import { PhilosophySection } from "@/components/home/PhilosophySection";
import { SuitesSection } from "@/components/home/SuitesSection";
import { HomeFacilitiesBand } from "@/components/home/HomeFacilitiesBand";
import { PuriStorySection } from "@/components/home/PuriStorySection";
import { HomeGalleryPreview } from "@/components/home/HomeGalleryPreview";
import { HomeJournalSection } from "@/components/home/HomeJournalSection";
import { LocationFaqSection } from "@/components/home/LocationFaqSection";
import { HotelCtaBanner } from "@/components/layout/HotelCtaBanner";

export const metadata: Metadata = buildPageMetadata({
  title: SEO_METADATA.title,
  description: SEO_METADATA.description,
  path: "/",
  keywords: SEO_METADATA.keywords,
  image: SEO_METADATA.ogImage,
  imageAlt:
    "Hotel Shakuntala Palace Puri — Symmetrical coastal facade on Gopal Ballabh Road",
  imageWidth: 2560,
  imageHeight: 1440,
  absoluteTitle: true,
});

export default function HomePage() {
  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: SEO_METADATA.title,
        description: SEO_METADATA.description,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#hotel` },
        inLanguage: "en-IN",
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
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />
      <HeroSection />
      <PhilosophySection />
      <SuitesSection />
      <HomeFacilitiesBand />
      <PuriStorySection />
      <HomeGalleryPreview />
      <HomeJournalSection />
      <LocationFaqSection />
      <HotelCtaBanner />
    </>
  );
}
