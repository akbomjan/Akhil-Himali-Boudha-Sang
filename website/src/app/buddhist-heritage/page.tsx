import type { Metadata } from "next";
import { BuddhistHeritagePageContent } from "@/components/buddhist-heritage-page-content";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Buddhist Heritage",
  description:
    "Preserving Our Heritage, Inspiring Future Generations. Explore the living heritage of Himalayan Buddhism and the Association's commitment to Buddhist heritage and culture.",
};

export default function BuddhistHeritagePage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <BuddhistHeritagePageContent />
      <SiteFooter />
    </>
  );
}
