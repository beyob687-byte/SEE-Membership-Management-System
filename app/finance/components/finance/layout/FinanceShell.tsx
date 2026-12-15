"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { ROUTES } from "@/lib/routes";
import FinanceSidebar from "./FinanceSidebar";
import FinanceHeader from "./FinanceHeader";

export default function FinanceShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuth();

  const isAllowed =
    isAuthenticated &&
    user &&
    (user.role === "finance" || user.role === "admin");

  useEffect(() => {
    if (isLoading) return;
    if (!isAuthenticated || !user) {
      router.replace(ROUTES.LOGIN);
      return;
    }
    if (user.role !== "finance" && user.role !== "admin") {
      router.replace(ROUTES.PROFILE);
    }
  }, [isLoading, isAuthenticated, user, router]);

  if (isLoading || !isAllowed) {
    return (
      <div
        className="finance-shell"
        style={{
          minHeight: "80vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
            color: "#475569",
            fontSize: 14,
          }}
        >
          <Loader2 size={28} className="animate-spin" color="#187F72" />
          <span>Verifying finance access...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="finance-shell">
      <FinanceSidebar />

      <main className="finance-main">
        <FinanceHeader />

        <section className="finance-content">{children}</section>
      </main>
    </div>
  );
}
