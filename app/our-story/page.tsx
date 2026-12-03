import OurStoryHero from "@/components/OurStoryComponents/OurStoryHero";
import OurStoryAtelierSection from "@/components/OurStoryComponents/OurStoryAtelierSection";
import OurStoryCraftSection from "@/components/OurStoryComponents/OurStoryCraftSection";
import OurStoryBenefitsSection from "@/components/OurStoryComponents/OurStoryBenefitsSection";

export default function OurStoryPage() {
  return (
    <>
      <OurStoryHero />
      <OurStoryAtelierSection />
      <OurStoryCraftSection />
      <OurStoryBenefitsSection />
    </>
  );
}
