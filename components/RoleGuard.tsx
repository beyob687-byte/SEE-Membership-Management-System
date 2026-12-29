"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";
import { getDashboardRouteForRole, type UserRole } from "@/lib/auth";
import { ROUTES } from "@/lib/routes";

interface RoleGuardProps {
  allowedRole: UserRole | UserRole[];
  children: ReactNode;
}

export default function RoleGuard({ allowedRole, children }: RoleGuardProps) {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuth();
  const allowedRoles = Array.isArray(allowedRole) ? allowedRole : [allowedRole];
  const isAllowed = Boolean(user && allowedRoles.includes(user.role));

  useEffect(() => {
    if (isLoading) return;
    if (!isAuthenticated || !user) {
      router.replace(ROUTES.LOGIN);
      return;
    }
    if (!allowedRoles.includes(user.role)) {
      router.replace(getDashboardRouteForRole(user.role));
    }
  }, [isLoading, isAuthenticated, user, allowedRoles, router]);

  if (isLoading || !isAuthenticated || !user || !isAllowed) {
    return (
      <div
        role="status"
        aria-label="Verifying access"
        className="min-h-[60vh] flex items-center justify-center p-8"
      >
        <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-[#163149]/20 border-t-[#163149]" />
      </div>
    );
  }

  return <>{children}</>;
}
