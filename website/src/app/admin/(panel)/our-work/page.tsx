import type { Metadata } from "next";
import { ContentModule } from "@/components/admin/content-module";

export const metadata: Metadata = {
  title: "Our Work",
  description: "Manage the programmes and projects shown on the public website.",
};

export default function AdminOurWorkPage() {
  return <ContentModule module="work" />;
}
