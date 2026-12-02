"use client";

import React, { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import Sidebar from "./component/sidebar";
import { ADMIN_SESSION_STORAGE_KEY } from "./lib/session";
import "./component/sidebar.css";
import "./admin-root.css";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const isLoginRoute = pathname === "/admin/login";

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (isLoginRoute) return;

    try {
      const session = window.localStorage.getItem(ADMIN_SESSION_STORAGE_KEY);
      if (!session) {
        router.replace("/admin/login");
      }
    } catch {
      router.replace("/admin/login");
    }
  }, [isLoginRoute, router]);

  const handleLogout = () => {
    try {
      window.localStorage.removeItem(ADMIN_SESSION_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    router.replace("/admin/login");
  };

  if (isLoginRoute) {
    return <>{children}</>;
  }

  return (
    <div className="see-admin-root">
    <div className={`admin-shell ${collapsed ? "sidebar-collapsed" : ""}`}>
      <Sidebar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((prev) => !prev)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
        onLogout={handleLogout}
      />

      <main
        className="admin-main"
        style={{
          marginLeft: collapsed ? "76px" : "250px",
          minHeight: "100vh",
          backgroundColor: "#f8fafc",
          color: "#0f172a",
          padding: "24px 32px",
          transition: "margin-left 0.2s ease",
        }}
      >
        {children}
      </main>
    </div>
    </div>
  );
}