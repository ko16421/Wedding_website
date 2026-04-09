import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ScheduleSection from "@/components/ScheduleSection";
import VenueSection from "@/components/VenueSection";
import RsvpSection from "@/components/RsvpSection";
import GiftSection from "@/components/GiftSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <ScheduleSection />
      <VenueSection />
      <RsvpSection />
      <GiftSection />
      <Footer />
    </div>
  );
};

export default Index;
