import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { ProblemSolutionSection } from '@/components/ProblemSolutionSection';
import { FeaturesSection } from '@/components/FeaturesSection';
import { ForDriversSection } from '@/components/ForDriversSection';
import { ForCarriersSection } from '@/components/ForCarriersSection';
import { DashboardPreviewSection } from '@/components/DashboardPreviewSection';
import { PricingSection } from '@/components/PricingSection';
import { FAQSection } from '@/components/FAQSection';
import { ContactSection } from '@/components/ContactSection';
import { DownloadSection } from '@/components/DownloadSection';
import { Footer } from '@/components/Footer';

const Index = () => {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ProblemSolutionSection />
        <FeaturesSection />
        <ForDriversSection />
        <ForCarriersSection />
        <DashboardPreviewSection />
        <PricingSection />
        <FAQSection />
        <ContactSection />
        <DownloadSection />
      </main>
      <Footer />
    </>
  );
};

export default Index;
