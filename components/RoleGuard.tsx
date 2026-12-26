"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";
import { getDashboardRouteForRole, type UserRole } from "@/lib/auth";
import { ROUTES } from "@/lib/routes";

interface RoleGuardProps {
  allowedRole: UserRole;
  children: ReactNode;
}

export default function RoleGuard({ allowedRole, children }: RoleGuardProps) {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (isLoading) return;
    if (!isAuthenticated || !user) {
      router.replace(ROUTES.LOGIN);
      return;
    }
    if (user.role !== allowedRole) {
      router.replace(getDashboardRouteForRole(user.role));
    }
  }, [isLoading, isAuthenticated, user, allowedRole, router]);

  if (isLoading || !isAuthenticated || !user || user.role !== allowedRole) {
    return (
      <div
        role="status"
        aria-label="Verifying access"
        className="min-h-[60vh] flex items-center justify-center p-8"
      >
        <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-[#007a6e]/20 border-t-[#007a6e]" />
      </div>
    );
  }

  return <>{children}</>;
}
