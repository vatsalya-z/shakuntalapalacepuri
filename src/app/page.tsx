import { HeroSection } from "@/components/home/HeroSection";
import { PhilosophySection } from "@/components/home/PhilosophySection";
import { SuitesSection } from "@/components/home/SuitesSection";
import { HomeFacilitiesBand } from "@/components/home/HomeFacilitiesBand";
import { PuriStorySection } from "@/components/home/PuriStorySection";
import { HomeGalleryPreview } from "@/components/home/HomeGalleryPreview";
import { HomeJournalSection } from "@/components/home/HomeJournalSection";
import { LocationFaqSection } from "@/components/home/LocationFaqSection";
import { HotelCtaBanner } from "@/components/layout/HotelCtaBanner";

export default function HomePage() {
  return (
    <>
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
