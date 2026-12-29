import type { Metadata } from "next";
import { CommitteeManager } from "@/components/admin/committee-manager";

export const metadata: Metadata = {
  title: "Our Committee",
  description: "Manage executive committee members and general members shown on the public website.",
};

export default function AdminCommitteePage() {
  return <CommitteeManager />;
}
