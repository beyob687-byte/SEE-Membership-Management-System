
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ReceiptText,
  ChartNoAxesCombined,
  Wallet
} from "lucide-react";

const navigation = [
  {
    label: "Overview",
    href: "/finance",
    icon: LayoutDashboard
  },
  {
    label: "Transactions",
    href: "/finance/transactions",
    icon: ReceiptText
  },
  {
    label: "Reports",
    href: "/finance/reports",
    icon: ChartNoAxesCombined
  }
];

export default function FinanceSidebar() {
  const pathname = usePathname();

  return (
    <aside className="finance-sidebar">
      <div className="finance-brand">
        <div className="finance-brand-icon">
          <Wallet size={23} />
        </div>

        <div>
          <h2>SEE Finance</h2>
          <span>Financial Management</span>
        </div>
      </div>

      <div className="finance-nav-section">
        <p className="finance-nav-label">MENU</p>

        <nav className="finance-navigation">
          {navigation.map((item) => {
            const Icon = item.icon;

            const isActive =
              item.href === "/finance"
                ? pathname === "/finance"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`finance-nav-link ${
                  isActive ? "active" : ""
                }`}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="finance-sidebar-footer">
        <span className="finance-demo-indicator" />
        Demo Finance Environment
      </div>
    </aside>
  );
}
