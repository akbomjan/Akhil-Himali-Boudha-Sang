import type { Metadata } from "next";
import { OurImpactPageContent } from "@/components/our-impact-page-content";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Our Impact",
  description:
    "The All Nepal Himalayan Buddhist Association's approach to meaningful impact in education, healthcare, cultural preservation and humanitarian commitment across Nepal.",
};

export default function OurImpactPage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <OurImpactPageContent />
      <SiteFooter />
    </>
  );
}
