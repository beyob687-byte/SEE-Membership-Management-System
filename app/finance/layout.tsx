
import type { ReactNode } from "react";
import RoleGuard from "@/components/RoleGuard";
import FinanceSidebar from "./components/finance/layout/FinanceSidebar";
import FinanceHeader from "./components/finance/layout/FinanceHeader";
import "./finance.css";

export const instant = false;

export default function FinanceLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <RoleGuard allowedRole={["finance", "admin"]}>
      <div className="finance-shell">
        <FinanceSidebar />

        <main className="finance-main">
          <FinanceHeader />

          <section className="finance-content">{children}</section>
        </main>
      </div>
    </RoleGuard>
  );
}
