import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  AcademyHeritageSection,
  GetInvolvedSection,
  HeroSection,
  ImpactSection,
  IntroductionSection,
  NepalSection,
  NewsSection,
  WorkSection,
} from "@/components/home-sections";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <IntroductionSection />
        <WorkSection />
        <AcademyHeritageSection />
        <NepalSection />
        <ImpactSection />
        <NewsSection />
        <GetInvolvedSection />
      </main>
      <SiteFooter />
    </>
  );
}
