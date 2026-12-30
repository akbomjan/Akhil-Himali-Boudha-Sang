import type { Metadata } from "next";
import { BoardMembersPageContent } from "@/components/board-members-page-content";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Our Committee",
  description:
    "Meet the Executive Committee and General Committee members guiding the All Nepal Himalayan Buddhist Association's work preserving Buddhist heritage and serving communities across Nepal.",
};

export default function BoardMembersPage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <BoardMembersPageContent />
      <SiteFooter />
    </>
  );
}
