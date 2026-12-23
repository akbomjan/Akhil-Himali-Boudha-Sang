import type { Metadata } from "next";
import { ContactPageContent } from "@/components/contact-page-content";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact the All Nepal Himalayan Buddhist Association in Boudha, Kathmandu.",
};

export default function ContactPage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <ContactPageContent />
      <SiteFooter />
    </>
  );
}
