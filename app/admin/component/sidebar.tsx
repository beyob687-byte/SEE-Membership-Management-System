"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";
import { ROUTES } from "@/lib/routes";
import {
  LayoutGrid,
  Users,
  CalendarDays,
  Bell,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import "./sidebar.css";

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_ITEMS = [
  {
    label: "Dashboard",
    href: "/admin",
    icon: LayoutGrid,
  },
  {
    label: "Members",
    href: "/admin/members",
    icon: Users,
  },
  {
    label: "Events",
    href: "/admin/events",
    icon: CalendarDays,
  },
  {
    label: "Notifications",
    href: "/admin/notifications",
    icon: Bell,
  },
];

export default function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuth();

  const handleLogout = () => {
    onCloseMobile();
    logout();
    router.push(ROUTES.LOGIN);
  };

  return (
    <>
      {mobileOpen && (
        <div className="mobile-backdrop" onClick={onCloseMobile} />
      )}

      <aside
        className={`see-sidebar ${collapsed ? "collapsed" : ""} ${
          mobileOpen ? "mobile-open" : ""
        }`}
      >
        <div>
          <div className="sidebar-header">
            <div className="brand-wrapper">
              <div className="brand-badge">SEE</div>
              <div className="brand-text">
                <span className="brand-title">SEE Registry</span>
                <span className="brand-subtitle">Membership Portal</span>
              </div>
            </div>

            <button
              type="button"
              className="collapse-btn"
              onClick={onToggleCollapse}
              title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              aria-label="Toggle sidebar"
            >
              {collapsed ? (
                <PanelLeftOpen size={17} />
              ) : (
                <PanelLeftClose size={17} />
              )}
            </button>
          </div>

          <div className="sidebar-section-label">Menu</div>

          <nav className="sidebar-nav" aria-label="Admin Navigation">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-item ${isActive ? "active" : ""}`}
                  title={collapsed ? item.label : undefined}
                  onClick={onCloseMobile}
                >
                  <div className="nav-item-left">
                    <Icon size={18} strokeWidth={isActive ? 2.2 : 1.8} />
                    <span className="nav-label">{item.label}</span>
                  </div>
                </Link>
              );
            })}
          </nav>
        </div>

        {pathname !== "/admin" && (
          <div className="sidebar-footer">
            <button
              type="button"
              className="logout-btn"
              onClick={handleLogout}
              title={collapsed ? "Sign out" : undefined}
            >
              <LogOut size={18} strokeWidth={1.9} />
              <span className="nav-label">Sign out</span>
            </button>
          </div>
        )}
      </aside>
    </>
  );
}