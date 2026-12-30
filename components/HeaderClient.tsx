"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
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

function getDashboardLabel(role: UserRole): string {
  if (role === "admin") return "Admin Dashboard";
  if (role === "finance") return "Finance Dashboard";
  return "Member Profile";
}

function UserIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      className={`${className} shrink-0`}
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
  );
}

/**
 * Brand lock-up: mirrors the main SEE site (emblem + organisation name) and
 * adds a "Membership Portal" descriptor so visitors know this is the SEE
 * membership extension rather than the main website.
 */
function BrandLockup() {
  return (
    <Link
      href="/"
      className="flex min-w-0 items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      aria-label="Social Enterprise Ethiopia Membership Portal — home"
    >
      <Image
        src="/images/logo.webp"
        alt=""
        width={44}
        height={44}
        priority
        className="h-10 w-10 shrink-0 object-contain sm:h-11 sm:w-11"
      />
      <span className="flex min-w-0 flex-col">
        <span className="truncate text-sm font-semibold leading-snug text-primary sm:text-base">
          Social Enterprise Ethiopia
        </span>
        <span className="truncate text-xs font-medium leading-snug text-foreground/65">
          Membership Portal
        </span>
      </span>
    </Link>
  );
}

function DesktopNavLinks({ pathname }: { pathname: string | null }) {
  return (
    <nav
      className="hidden items-center gap-1 lg:flex"
      aria-label="Main navigation"
    >
      {HEADER_NAV_LINKS.map((link) => {
        const active = isPathActive(pathname, link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className="nav-link"
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}

function DashboardButton({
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
      className="nav-link inline-flex items-center gap-2"
    >
      <UserIcon />
      <span className="hidden max-w-[120px] truncate lg:inline">
        {role === "admin"
          ? "Admin"
          : role === "finance"
            ? "Finance"
            : userName?.split(" ")[0] || "Profile"}
      </span>
    </Link>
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
    <nav className="site-container space-y-1 py-3" aria-label="Mobile navigation">
      {HEADER_NAV_LINKS.map((link) => {
        const active = isPathActive(pathname, link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className="nav-link block text-base"
          >
            {link.label}
          </Link>
        );
      })}

      <div className="mt-2 space-y-2 border-t border-line pt-3">
        {role && dashboardHref && (
          <Link
            href={dashboardHref}
            onClick={onNavigate}
            aria-current={dashboardActive ? "page" : undefined}
            className="nav-link flex w-full items-center gap-2"
          >
            <UserIcon className="h-4 w-4" />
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
            className="btn-outline w-full"
          >
            Logout
          </button>
        ) : (
          <Link
            href={ROUTES.LOGIN}
            onClick={onNavigate}
            className="btn-outline w-full"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}

export default function HeaderClient() {
  const router = useRouter();
  const pathname = usePathname();
  const { user, isAuthenticated, logout } = useAuth();
  const [mounted, setMounted] = useState(false);
  const role: UserRole | null =
    mounted && isAuthenticated && user ? user.role : null;

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = () => {
    logout();
    router.push(ROUTES.LOGIN);
  };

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
    <header className="sticky top-0 z-50 w-full">
      <div className="border-b border-line bg-white/95 backdrop-blur-md">
        <div className="site-container">
          <div className="flex items-center justify-between gap-4 py-3.5">
            <BrandLockup />

            <DesktopNavLinks pathname={mounted ? pathname : null} />

            <div className="flex shrink-0 items-center gap-2">
              <div className="hidden items-center gap-2 lg:flex">
                {role ? (
                  <>
                    <DashboardButton
                      pathname={pathname}
                      role={role}
                      userName={user?.full_name}
                    />
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="btn-outline py-2.5"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link href={ROUTES.LOGIN} className="btn-outline py-2.5">
                      Login
                    </Link>
                    <Link
                      href={ROUTES.MEMBERSHIP}
                      className="btn-primary whitespace-nowrap py-2.5"
                    >
                      Register Now
                    </Link>
                  </>
                )}
              </div>

              <div className="flex items-center gap-2 lg:hidden">
                {role ? (
                  <Link
                    href={getDashboardRouteForRole(role)}
                    aria-label={getDashboardLabel(role)}
                    className="inline-flex items-center justify-center rounded-lg border border-line p-2.5 text-primary transition-colors hover:bg-muted"
                  >
                    <UserIcon />
                  </Link>
                ) : (
                  <Link
                    href={ROUTES.MEMBERSHIP}
                    className="btn-primary whitespace-nowrap px-3.5 py-2.5 text-xs"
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
                  className="inline-flex items-center justify-center rounded-lg border border-line p-2.5 text-primary transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <svg
                    className="h-5 w-5"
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
      </div>

      <div
        id="mobile-navigation"
        className={`overflow-hidden bg-white transition-all duration-200 ease-out lg:hidden ${
          mobileMenuOpen
            ? "max-h-[28rem] border-b border-line opacity-100"
            : "pointer-events-none max-h-0 opacity-0"
        }`}
      >
        <MobileNavLinks
          pathname={mounted ? pathname : null}
          role={role}
          userName={user?.full_name}
          onNavigate={() => setMobileMenuOpen(false)}
          onLogout={handleLogout}
        />
      </div>
    </header>
  );
}
