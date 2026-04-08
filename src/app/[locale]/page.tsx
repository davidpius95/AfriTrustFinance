import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { FounderSection } from '@/components/sections/FounderSection';
import { RoadmapSection } from '@/components/sections/RoadmapSection';
import { PartnershipsSection } from '@/components/sections/PartnershipsSection';
import { SolutionsSection } from '@/components/sections/SolutionsSection';
import { WhyChooseUsSection } from '@/components/sections/WhyChooseUsSection';
import { ContactSection } from '@/components/sections/ContactSection';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <FounderSection />
        <RoadmapSection />
        <SolutionsSection />
        <WhyChooseUsSection />
        <PartnershipsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
