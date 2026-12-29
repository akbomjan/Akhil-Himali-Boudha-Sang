import type { Metadata } from "next";
import { ContentModule } from "@/components/admin/content-module";

export const metadata: Metadata = {
  title: "News & Activities",
  description: "Create, edit, schedule and publish news, events and activity updates.",
};

export default function AdminNewsPage() {
  return <ContentModule module="news" />;
}
