"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import Sidebar from "./sidebar";

export default function AdminShell({
  children,
}: {
  children: ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="see-admin-root">
      <div className={`admin-shell ${collapsed ? "sidebar-collapsed" : ""}`}>
        <Sidebar
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed((prev) => !prev)}
          mobileOpen={mobileOpen}
          onCloseMobile={() => setMobileOpen(false)}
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
