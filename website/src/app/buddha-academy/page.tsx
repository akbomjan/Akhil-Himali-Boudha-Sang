import type { Metadata } from "next";
import { BuddhaAcademyPageContent } from "@/components/buddha-academy-page-content";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Buddha Academy",
  description:
    "Buddha Academy Boarding High School is an educational initiative of the All Nepal Himalayan Buddhist Association, offering education with compassion and learning with purpose.",
};

export default function BuddhaAcademyPage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <BuddhaAcademyPageContent />
      <SiteFooter />
    </>
  );
}
