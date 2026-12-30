import type { Metadata } from "next";
import { DashboardView } from "@/components/admin/dashboard-view";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Overview of the All Nepal Himalayan Buddhist Association administration portal.",
};

export default function AdminDashboardPage() {
  return <DashboardView />;
}
