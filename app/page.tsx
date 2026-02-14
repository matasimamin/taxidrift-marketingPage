import { ClientProviders } from "@/components/providers/ClientProviders";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ProblemSolutionSection } from "@/components/ProblemSolutionSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { ForDriversSection } from "@/components/ForDriversSection";
import { ForCarriersSection } from "@/components/ForCarriersSection";
import { DashboardPreviewSection } from "@/components/DashboardPreviewSection";
import { FAQSection } from "@/components/FAQSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <ClientProviders>
      <Header />
      <main>
        <HeroSection />
        <ProblemSolutionSection />
        <FeaturesSection />
        <ForDriversSection />
        <ForCarriersSection />
        <DashboardPreviewSection />
        {/* <PricingSection /> */}
        <FAQSection />
        <ContactSection />
        {/* <DownloadSection /> */}
      </main>
      <Footer />
    </ClientProviders>
  );
}
