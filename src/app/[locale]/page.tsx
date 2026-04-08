import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { StatsSection } from '@/components/sections/StatsSection';
import { FounderSection } from '@/components/sections/FounderSection';
import { TrustSection } from '@/components/sections/TrustSection';
import { RoadmapSection } from '@/components/sections/RoadmapSection';
import { SolutionsSection } from '@/components/sections/SolutionsSection';
import { HowItWorksSection } from '@/components/sections/HowItWorksSection';
import { AppPreviewSection } from '@/components/sections/AppPreviewSection';
import { WhyChooseUsSection } from '@/components/sections/WhyChooseUsSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { NewsSection } from '@/components/sections/NewsSection';
import { PartnershipsSection } from '@/components/sections/PartnershipsSection';
import { ContactSection } from '@/components/sections/ContactSection';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <StatsSection />
        <FounderSection />
        <TrustSection />
        <RoadmapSection />
        <SolutionsSection />
        <HowItWorksSection />
        <AppPreviewSection />
        <WhyChooseUsSection />
        <TestimonialsSection />
        <NewsSection />
        <PartnershipsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
