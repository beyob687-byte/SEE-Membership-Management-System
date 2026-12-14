"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { HEADER_NAV_LINKS } from "@/data/content";
import { useAuth } from "@/components/AuthProvider";
import { getDashboardRouteForRole, type UserRole } from "@/lib/auth";
import { ROUTES } from "@/lib/routes";

function isPathActive(pathname: string | null, href: string): boolean {
  if (!pathname) return false;
  return href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(`${href}/`);
}

function DesktopNavLinks({ pathname }: { pathname: string | null }) {
  return (
    <nav
      className="hidden md:flex items-center space-x-4 lg:space-x-8"
      aria-label="Main Navigation"
    >
      {HEADER_NAV_LINKS.map((link) => {
        const active = isPathActive(pathname, link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={`relative py-1.5 text-[15px] transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007a6e] focus-visible:ring-offset-2 rounded-md px-1 ${
              active
                ? "text-[#007a6e] font-semibold"
                : "text-slate-700 hover:text-[#007a6e] font-medium"
            }`}
          >
            {link.label}
            {active && (
              <span
                aria-hidden="true"
                className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#007a6e]"
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}

function DesktopNavWithPathname() {
  const pathname = usePathname();
  return <DesktopNavLinks pathname={pathname} />;
}

function getDashboardLabel(role: UserRole): string {
  if (role === "admin") return "Admin Dashboard";
  if (role === "finance") return "Finance Dashboard";
  return "Member Profile";
}

function DashboardIconButton({
  pathname,
  role,
  userName,
}: {
  pathname: string | null;
  role: UserRole;
  userName?: string;
}) {
  const href = getDashboardRouteForRole(role);
  const label = getDashboardLabel(role);
  const active = isPathActive(pathname, href);
  const titleText = userName ? `${userName} — ${label}` : label;

  return (
    <Link
      href={href}
      aria-label={label}
      title={titleText}
      aria-current={active ? "page" : undefined}
      className={`hidden md:inline-flex items-center gap-2 h-10 px-3 rounded-xl border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007a6e] focus-visible:ring-offset-2 ${
        active
          ? "border-[#007a6e]/40 bg-[#f0f8f7] text-[#007a6e]"
          : "border-slate-200 bg-white text-slate-700 hover:text-[#007a6e] hover:border-[#007a6e]/35 hover:bg-[#f0f8f7]/70"
      }`}
    >
      <svg
        className="w-5 h-5 shrink-0"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="1.8"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
      <span className="hidden lg:inline text-xs font-semibold max-w-[120px] truncate">
        {role === "admin"
          ? "Admin"
          : role === "finance"
            ? "Finance"
            : userName?.split(" ")[0] || "Profile"}
      </span>
    </Link>
  );
}

function DashboardIconWithPathname({
  role,
  userName,
}: {
  role: UserRole;
  userName?: string;
}) {
  const pathname = usePathname();
  return (
    <DashboardIconButton
      pathname={pathname}
      role={role}
      userName={userName}
    />
  );
}

function MobileNavLinks({
  pathname,
  role,
  userName,
  onNavigate,
  onLogout,
}: {
  pathname: string | null;
  role: UserRole | null;
  userName?: string;
  onNavigate: () => void;
  onLogout: () => void;
}) {
  const isAuthenticated = role !== null;
  const dashboardHref = role ? getDashboardRouteForRole(role) : null;
  const dashboardLabel = role ? getDashboardLabel(role) : null;
  const dashboardActive = dashboardHref
    ? isPathActive(pathname, dashboardHref)
    : false;

  return (
    <nav className="px-4 space-y-1" aria-label="Mobile Navigation">
      {HEADER_NAV_LINKS.map((link) => {
        const active = isPathActive(pathname, link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={`block px-3.5 py-2.5 rounded-xl text-base transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007a6e] ${
              active
                ? "bg-[#f0f8f7] text-[#007a6e] font-semibold"
                : "text-slate-800 font-medium hover:text-[#007a6e] hover:bg-[#007a6e]/5"
            }`}
          >
            {link.label}
          </Link>
        );
      })}

      <div className="pt-2 mt-2 border-t border-slate-100 space-y-2">
        {role && dashboardHref && (
          <Link
            href={dashboardHref}
            onClick={onNavigate}
            aria-current={dashboardActive ? "page" : undefined}
            className={`flex w-full items-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-medium border transition-colors ${
              dashboardActive
                ? "border-[#007a6e]/40 bg-[#f0f8f7] text-[#007a6e]"
                : "border-slate-200 text-slate-700 hover:text-[#007a6e]"
            }`}
          >
            <svg
              className="w-4 h-4 shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.8"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <span className="truncate">
              {userName ? `${dashboardLabel} (${userName})` : dashboardLabel}
            </span>
          </Link>
        )}

        {isAuthenticated ? (
          <button
            type="button"
            onClick={() => {
              onNavigate();
              onLogout();
            }}
            className="btn-outline w-full text-left text-sm py-2.5 px-3.5 rounded-xl cursor-pointer"
          >
            Sign out
          </button>
        ) : (
          <Link
            href={ROUTES.LOGIN}
            onClick={onNavigate}
            className="btn-outline block w-full text-left text-sm py-2.5 px-3.5 rounded-xl"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}

function MobileNavWithPathname({
  role,
  userName,
  onNavigate,
  onLogout,
}: {
  role: UserRole | null;
  userName?: string;
  onNavigate: () => void;
  onLogout: () => void;
}) {
  const pathname = usePathname();
  return (
    <MobileNavLinks
      pathname={pathname}
      role={role}
      userName={userName}
      onNavigate={onNavigate}
      onLogout={onLogout}
    />
  );
}

export default function HeaderClient() {
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuth();
  const role: UserRole | null = isAuthenticated && user ? user.role : null;

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    router.push(ROUTES.LOGIN);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md transition-all duration-200 ease-out ${
        isScrolled
          ? "border-b border-slate-200 shadow-sm"
          : "border-b border-slate-200/70 shadow-none"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-3 sm:gap-4">
          <div className="flex-shrink-0 flex items-center">
            <Link
              href="/"
              className="group inline-flex items-center gap-1.5 sm:gap-2.5 rounded-xl p-1 -m-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007a6e] focus-visible:ring-offset-2 transition-transform duration-150 active:scale-[0.98]"
              aria-label="Social Enterprise Ethiopia home"
            >
              <Image
                src="/images/logo.webp"
                alt="Social Enterprise Ethiopia Emblem"
                width={44}
                height={44}
                priority
                className="h-7 w-7 sm:h-10 sm:w-10 object-contain flex-shrink-0 transition-transform duration-200 ease-out group-hover:scale-105"
              />
              <div className="flex flex-col leading-none">
                <span className="text-[13px] sm:text-[17px] font-extrabold tracking-[0.005em] text-[#16324f] whitespace-nowrap">
                  Social Enterprise
                </span>
                <span className="text-[10px] sm:text-[11.5px] font-bold tracking-[0.22em] text-[#007a6e] uppercase mt-0.5 whitespace-nowrap">
                  Ethiopia
                </span>
              </div>
            </Link>
          </div>

          <Suspense fallback={<DesktopNavLinks pathname={null} />}>
            <DesktopNavWithPathname />
          </Suspense>

          <div className="flex flex-shrink-0 items-center gap-1.5 sm:gap-2.5">
            <div className="hidden md:flex items-center gap-2.5">
              {role && (
                <Suspense
                  fallback={
                    <DashboardIconButton
                      pathname={null}
                      role={role}
                      userName={user?.full_name}
                    />
                  }
                >
                  <DashboardIconWithPathname
                    role={role}
                    userName={user?.full_name}
                  />
                </Suspense>
              )}

              {role ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="btn-outline text-xs sm:text-sm px-3 sm:px-3.5 lg:px-4 py-2 rounded-[10px] cursor-pointer"
                >
                  Sign out
                </button>
              ) : (
                <Link
                  href={ROUTES.LOGIN}
                  className="btn-outline text-xs sm:text-sm px-3 sm:px-3.5 lg:px-4 py-2 rounded-[10px] cursor-pointer"
                >
                  Login
                </Link>
              )}

              {(role === null || role === "member") && (
                <Link
                  href={ROUTES.MEMBERSHIP}
                  className="btn-primary text-xs sm:text-sm px-3.5 lg:px-5 py-2.5 rounded-[10px] shadow-sm whitespace-nowrap"
                >
                  Register Now
                </Link>
              )}
            </div>

            <div className="flex md:hidden items-center gap-1.5">
              {(role === null || role === "member") && (
                <Link
                  href={ROUTES.MEMBERSHIP}
                  className="btn-primary px-2.5 py-2 text-xs rounded-[10px] whitespace-nowrap"
                >
                  Register
                </Link>
              )}

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation"
                aria-label={
                  mobileMenuOpen
                    ? "Close navigation menu"
                    : "Open navigation menu"
                }
                className="md:hidden inline-flex items-center justify-center p-2 rounded-xl text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007a6e] focus-visible:ring-offset-2"
              >
                <span className="sr-only">Toggle navigation menu</span>
                <svg
                  className="w-6 h-6 transition-transform duration-200"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  {mobileMenuOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={`md:hidden overflow-hidden transition-all duration-200 ease-out border-b border-slate-100 bg-white ${
          mobileMenuOpen
            ? "max-h-96 opacity-100 py-3"
            : "max-h-0 opacity-0 py-0 pointer-events-none"
        }`}
      >
        <Suspense
          fallback={
            <MobileNavLinks
              pathname={null}
              role={role}
              userName={user?.full_name}
              onNavigate={() => setMobileMenuOpen(false)}
              onLogout={handleLogout}
            />
          }
        >
          <MobileNavWithPathname
            role={role}
            userName={user?.full_name}
            onNavigate={() => setMobileMenuOpen(false)}
            onLogout={handleLogout}
          />
        </Suspense>
      </div>
    </header>
  );
}
