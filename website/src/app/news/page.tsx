import type { Metadata } from "next";
import { NewsPageContent } from "@/components/news-page-content";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "News & Activities",
  description:
    "Stories, updates and activities from the All Nepal Himalayan Buddhist Association, including announcements, cultural activities, educational initiatives and community programmes.",
};

export default function NewsPage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <NewsPageContent />
      <SiteFooter />
    </>
  );
}
