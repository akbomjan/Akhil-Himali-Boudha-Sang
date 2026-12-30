import type { Metadata } from "next";
import { AcademyEditor } from "@/components/admin/academy-editor";

export const metadata: Metadata = {
  title: "Buddha Academy",
  description: "Manage the Buddha Academy introduction, school information, photographs and external website link.",
};

export default function AdminBuddhaAcademyPage() {
  return <AcademyEditor />;
}
