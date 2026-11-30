import type { Metadata } from "next";
import { SERVICES_METADATA, SITE_URL, buildPageMetadata } from "@/lib/seo-config";
import { HOTEL_SERVICES, SERVICES_FAQS } from "@/lib/hotel-data";
import { ServicesHero } from "@/components/services/ServicesHero";
import { HospitalityIntro } from "@/components/services/HospitalityIntro";
import { ServiceCollection } from "@/components/services/ServiceCollection";
import { ExperiencePuriSection } from "@/components/services/ExperiencePuriSection";
import { DistanceLocationGuide } from "@/components/services/DistanceLocationGuide";
import { ServicesConciergeCta } from "@/components/services/ServicesConciergeCta";
import { AnswerFirstFaq } from "@/components/seo/AnswerFirstFaq";

export const metadata: Metadata = buildPageMetadata({
  title: SERVICES_METADATA.title,
  description: SERVICES_METADATA.description,
  path: "/services",
  keywords: SERVICES_METADATA.keywords,
  image: "/images/services/hero-reception-hd.jpg",
  imageAlt:
    "Reception desk and warm hospitality services at Shakuntala Palace Puri",
  imageWidth: 2560,
  imageHeight: 1440,
});

export default function ServicesPage() {
  const servicesSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/services#webpage`,
        url: `${SITE_URL}/services`,
        name: SERVICES_METADATA.title,
        description: SERVICES_METADATA.description,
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
            name: "Hotel Services",
            item: `${SITE_URL}/services`,
          },
        ],
      },
      {
        "@type": "ItemList",
        name: "Guest Services & Pilgrim Concierge at Shakuntala Palace Puri",
        itemListElement: HOTEL_SERVICES.map((svc, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "Service",
            name: svc.title,
            serviceType: svc.category,
            description: svc.summary,
            provider: { "@id": `${SITE_URL}/#hotel` },
            areaServed: { "@type": "City", name: "Puri, Odisha, India" },
          },
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: SERVICES_FAQS.map((faq) => ({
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }}
      />

      <ServicesHero />
      <HospitalityIntro />
      <ServiceCollection />
      <ExperiencePuriSection />
      <DistanceLocationGuide />
      <AnswerFirstFaq
        eyebrow="Arrival & Service Answers"
        title="Concierge & Transfer FAQs"
        subtitle="Direct answers on early Puri train check-in support, airport pickups, darshan guidance, and on-site parking."
        faqs={SERVICES_FAQS}
        background="ivory"
        relatedHref="/contact"
        relatedLabel="Request Pickup or Directions"
      />
      <ServicesConciergeCta />
    </>
  );
}
