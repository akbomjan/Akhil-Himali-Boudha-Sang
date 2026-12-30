import type { Metadata } from "next";
import { UsersManager } from "@/components/admin/users-manager";

export const metadata: Metadata = {
  title: "User Management",
  description: "Manage administrator accounts, roles and account status.",
};

export default function AdminUsersPage() {
  return <UsersManager />;
}
