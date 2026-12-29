import type { Metadata } from "next";
import { ActivityLogsView } from "@/components/admin/activity-logs-view";

export const metadata: Metadata = {
  title: "Activity Logs",
  description: "Audit trail of sign-ins, content changes, deletions and administrative changes.",
};

export default function AdminActivityLogsPage() {
  return <ActivityLogsView />;
}
