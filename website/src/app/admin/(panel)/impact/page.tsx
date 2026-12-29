import type { Metadata } from "next";
import { ContentModule } from "@/components/admin/content-module";

export const metadata: Metadata = {
  title: "Our Impact",
  description: "Maintain verified achievements and impact stories.",
};

export default function AdminImpactPage() {
  return <ContentModule module="impact" />;
}
