import HeroSection from "@/components/sections/HeroSection";
import BrandIntro from "@/components/sections/BrandIntro";
import ServicesPreview from "@/components/sections/ServicesPreview";
import SelectedWork from "@/components/sections/SelectedWork";
import CTASection from "@/components/sections/CTASection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BrandIntro />
      <ServicesPreview />
      <SelectedWork />
      <CTASection />
    </>
  );
}
