
import type { ReactNode } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { findMockUserById } from "@/data/mock-members";
import {
  MOCK_ROLE_DASHBOARD_ROUTES,
  MOCK_USER_SESSION_COOKIE,
} from "@/lib/mock-user-session";
import { ROUTES } from "@/lib/routes";

import FinanceSidebar from "./components/finance/layout/FinanceSidebar";
import FinanceHeader from "./components/finance/layout/FinanceHeader";

import "./finance.css";

export const instant = false;

export default async function FinanceLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  const userId = (await cookies()).get(MOCK_USER_SESSION_COOKIE)?.value;
  const user = userId ? findMockUserById(userId) : undefined;

  if (!user) redirect(ROUTES.LOGIN);
  if (user.role !== "finance") {
    redirect(MOCK_ROLE_DASHBOARD_ROUTES[user.role]);
  }

  return (
    <div className="finance-shell">
      <FinanceSidebar />

      <main className="finance-main">
        <FinanceHeader />

        <section className="finance-content">
          {children}
        </section>
      </main>
    </div>
  );
}
