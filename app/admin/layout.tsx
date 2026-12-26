import type { ReactNode } from "react";
import RoleGuard from "@/components/RoleGuard";
import AdminShell from "./component/adminShell";
import "./component/sidebar.css";
import "./admin-root.css";

export const instant = false;

export default function AdminLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <RoleGuard allowedRole="admin">
      <AdminShell>{children}</AdminShell>
    </RoleGuard>
  );
}
