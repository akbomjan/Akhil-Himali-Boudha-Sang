import type { Metadata } from "next";
import { SettingsForm } from "@/components/admin/settings-form";

export const metadata: Metadata = {
  title: "Settings",
  description: "Basic website settings, branding, SEO defaults and security preparations.",
};

export default function AdminSettingsPage() {
  return <SettingsForm />;
}
