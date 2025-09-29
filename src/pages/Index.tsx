import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import TouristPlaces from "@/components/TouristPlaces";
import FeaturesGrid from "@/components/FeaturesGrid";
import AIShowcase from "@/components/AIShowcase";
import MarketplacePreview from "@/components/MarketplacePreview";
import TechStack from "@/components/TechStack";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <TouristPlaces />
      <FeaturesGrid />
      <AIShowcase />
      <MarketplacePreview />
      <TechStack />
      <Footer />
    </div>
  );
};

export default Index;
