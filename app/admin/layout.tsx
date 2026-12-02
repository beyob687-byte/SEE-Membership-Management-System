import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { findMockUserById } from "@/data/mock-members";
import {
  MOCK_ROLE_DASHBOARD_ROUTES,
  MOCK_USER_SESSION_COOKIE,
} from "@/lib/mock-user-session";
import { ROUTES } from "@/lib/routes";
import AdminShell from "./component/adminShell";
import "./component/sidebar.css";
import "./admin-root.css";

export const instant = false;

export default async function AdminLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const userId = (await cookies()).get(MOCK_USER_SESSION_COOKIE)?.value;
  const user = userId ? findMockUserById(userId) : undefined;

  if (!user) redirect(ROUTES.LOGIN);
  if (user.role !== "admin") {
    redirect(MOCK_ROLE_DASHBOARD_ROUTES[user.role]);
  }

  return <AdminShell>{children}</AdminShell>;
}
