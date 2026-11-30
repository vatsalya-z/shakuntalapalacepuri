import type { Metadata } from "next";
import { SERVICES_METADATA, SITE_URL } from "@/lib/seo-config";
import { ServicesHero } from "@/components/services/ServicesHero";
import { HospitalityIntro } from "@/components/services/HospitalityIntro";
import { ServiceCollection } from "@/components/services/ServiceCollection";
import { ExperiencePuriSection } from "@/components/services/ExperiencePuriSection";
import { DistanceLocationGuide } from "@/components/services/DistanceLocationGuide";
import { ServicesConciergeCta } from "@/components/services/ServicesConciergeCta";

export const metadata: Metadata = {
  title: SERVICES_METADATA.title,
  description: SERVICES_METADATA.description,
  keywords: SERVICES_METADATA.keywords,
  alternates: {
    canonical: `${SITE_URL}/services`,
  },
  openGraph: {
    title: `${SERVICES_METADATA.title} | Shakuntala Palace Puri`,
    description: SERVICES_METADATA.description,
    url: `${SITE_URL}/services`,
    images: [
      {
        url: "/images/services/hero-reception-hd.jpg",
        width: 2145,
        height: 1287,
        alt: "Reception desk and warm hospitality services at Shakuntala Palace Puri",
      },
    ],
  },
};

export default function ServicesPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Hotel Services",
        item: `${SITE_URL}/services`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <ServicesHero />
      <HospitalityIntro />
      <ServiceCollection />
      <ExperiencePuriSection />
      <DistanceLocationGuide />
      <ServicesConciergeCta />
    </>
  );
}
