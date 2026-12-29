import type { Metadata } from "next";
import { ContactSettingsForm } from "@/components/admin/contact-settings-form";

export const metadata: Metadata = {
  title: "Contact Information",
  description: "Edit official contact details and social media links shown on the public website.",
};

export default function AdminContactSettingsPage() {
  return <ContactSettingsForm />;
}
