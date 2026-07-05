import { LandingHero } from "@/components/LandingHero";
import { FeatureGrid } from "@/components/FeatureGrid";
import { HowItWorks } from "@/components/HowItWorks";

export default function HomePage() {
  return (
    <>
      <LandingHero />
      <FeatureGrid />
      <HowItWorks />
    </>
  );
}
