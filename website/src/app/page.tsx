import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  AcademySection,
  GetInvolvedSection,
  HeroSection,
  HeritageSection,
  ImpactSection,
  IntroductionSection,
  NepalSection,
  NewsSection,
  WorkSection,
} from "@/components/home-sections";

export const metadata: Metadata = {
  description:
    "Compassion Beyond Boundaries. The All Nepal Himalayan Buddhist Association preserves Himalayan Buddhist heritage and supports education, healthcare and humanitarian development across Nepal.",
};

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader overlay />
      <main id="main-content">
        <HeroSection />
        <IntroductionSection />
        <WorkSection />
        <HeritageSection />
        <NepalSection />
        <AcademySection />
        <ImpactSection />
        <NewsSection />
        <GetInvolvedSection />
      </main>
      <SiteFooter />
    </>
  );
}
