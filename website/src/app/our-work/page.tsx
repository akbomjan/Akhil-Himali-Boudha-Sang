import type { Metadata } from "next";
import { OurWorkPageContent } from "@/components/our-work-page-content";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Explore the All Nepal Himalayan Buddhist Association's work in education and child welfare, healthcare and medical support, Buddhist heritage and culture, and humanitarian community development.",
};

export default function OurWorkPage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <OurWorkPageContent />
      <SiteFooter />
    </>
  );
}
