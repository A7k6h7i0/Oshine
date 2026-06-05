import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { DemosSection } from "@/components/sections/DemosSection";
import { ExponentSection } from "@/components/sections/ExponentSection";
import { TatsuSection } from "@/components/sections/TatsuSection";
import {
  PortfolioFeature,
  PhotographyFeature,
  WooCommerceFeature,
  HeaderStylesFeature,
} from "@/components/sections/FeatureSections";
import { MoreFeaturesSection } from "@/components/sections/MoreFeaturesSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { ShowcaseSection } from "@/components/sections/ShowcaseSection";
import { CtaSection } from "@/components/sections/CtaSection";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <TrustSection />
        <DemosSection />
        <ExponentSection />
        <TatsuSection />
        <PortfolioFeature />
        <PhotographyFeature />
        <WooCommerceFeature />
        <HeaderStylesFeature />
        <MoreFeaturesSection />
        <ReviewsSection />
        <ShowcaseSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
