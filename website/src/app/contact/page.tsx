import type { Metadata } from "next";
import "flag-icons/css/flag-icons.min.css";
import { ContactPageContent } from "@/components/contact-page-content";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "We welcome your questions, ideas and conversations. Contact the All Nepal Himalayan Buddhist Association in Boudha, Kathmandu, for general enquiries, partnerships, education, Buddhist heritage and humanitarian support.",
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
