import type { Metadata } from "next";
import { AboutPageContent } from "@/components/about-page-content";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about the All Nepal Himalayan Buddhist Association, its vision, mission, guiding principle, and core objectives.",
};

export default function AboutPage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <AboutPageContent />
      <SiteFooter />
    </>
  );
}
