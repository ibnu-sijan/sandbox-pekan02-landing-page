import { FeatureSection } from "@/components/feature-section";
import FinalCTA from "@/components/final-cta";
import HeroSection from "@/components/hero-section";
import { TestimonialSection } from "@/components/testimonial-section";



export default function SmartWatchPage()
{
  return(
    <div className="container mx-auto px-4 py-12">

      <HeroSection />

      <FeatureSection />

      <TestimonialSection />

      <FinalCTA />

    </div>
  );
}