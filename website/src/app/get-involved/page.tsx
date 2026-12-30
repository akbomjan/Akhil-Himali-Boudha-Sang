import type { Metadata } from "next";
import { GetInvolvedPageContent } from "@/components/get-involved-page-content";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Get Involved",
  description:
    "Together, we can make a meaningful difference. Explore partnership, knowledge sharing, community support and cultural preservation opportunities with the All Nepal Himalayan Buddhist Association.",
};

export default function GetInvolvedPage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <GetInvolvedPageContent />
      <SiteFooter />
    </>
  );
}
