import type { Metadata } from "next";
import { AboutEditor } from "@/components/admin/about-editor";

export const metadata: Metadata = {
  title: "About Us",
  description: "Edit the introduction, history, vision, mission and objectives shown on the About Us page.",
};

export default function AdminAboutPage() {
  return <AboutEditor />;
}
