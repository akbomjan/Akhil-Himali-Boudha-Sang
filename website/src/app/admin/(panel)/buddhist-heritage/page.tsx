import type { Metadata } from "next";
import { ContentModule } from "@/components/admin/content-module";

export const metadata: Metadata = {
  title: "Buddhist Heritage",
  description: "Manage heritage articles and categories for the public website.",
};

export default function AdminBuddhistHeritagePage() {
  return <ContentModule module="heritage" />;
}
