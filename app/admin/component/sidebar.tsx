"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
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
import { ADMIN_SESSION_STORAGE_KEY } from "../lib/session";

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onLogout?: () => void;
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
  onLogout,
}: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogoutClick = () => {
    onCloseMobile();
    if (onLogout) {
      onLogout();
      return;
    }
    try {
      window.localStorage.removeItem(ADMIN_SESSION_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    router.replace("/admin/login");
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

        <div className="sidebar-footer">
          <button
            type="button"
            className="logout-btn"
            onClick={handleLogoutClick}
            title={collapsed ? "Logout" : undefined}
          >
            <LogOut size={18} strokeWidth={1.9} />
            <span className="nav-label">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}