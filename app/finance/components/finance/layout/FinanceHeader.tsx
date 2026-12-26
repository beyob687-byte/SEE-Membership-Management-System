
"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { ROUTES } from "@/lib/routes";

interface FinanceHeaderProps {
  title?: string;
  description?: string;
}

export default function FinanceHeader({
  title = "Finance Management",
  description = "Financial overview and reporting"
}: FinanceHeaderProps) {
  const router = useRouter();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    router.push(ROUTES.LOGIN);
  };

  return (
    <header className="finance-header">
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>

      <div className="finance-header-right">
        <span className="finance-currency">ETB</span>
        <button
          type="button"
          onClick={handleLogout}
          className="finance-button finance-signout"
        >
          <LogOut size={16} aria-hidden="true" />
          <span>Sign out</span>
        </button>
      </div>
    </header>
  );
}
