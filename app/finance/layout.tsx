
import type { ReactNode } from "react";

import FinanceSidebar from "../../components/finance/layout/FinanceSidebar";
import FinanceHeader from "../../components/finance/layout/FinanceHeader";

import "./finance.css";

export default function FinanceLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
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
