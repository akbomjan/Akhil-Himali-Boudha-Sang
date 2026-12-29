import type { ReactNode } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminStoreProvider } from "@/components/admin/admin-store";

export default function AdminPanelLayout({ children }: { children: ReactNode }) {
  return (
    <AdminStoreProvider>
      <AdminShell>{children}</AdminShell>
    </AdminStoreProvider>
  );
}
