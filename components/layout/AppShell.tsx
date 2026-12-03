"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  Bot,
  ChevronDown,
  GitBranch,
  LayoutDashboard,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Sparkles,
  Target,
  User,
  X,
} from "lucide-react";
import { CareerosLogo } from "@/components/brand/CareerosLogo";
import { CAREEROS_NAV_ITEMS } from "@/components/layout/nav-items";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

export interface AppShellContextSummary {
  studentName: string;
  targetRoleTitle: string;
  availableRoles: Array<{ id: string; title: string }>;
  onSwitchTargetRole?: (roleId: string) => void;
  readinessScore: number;
  unreadNotifications: number;
  isDemo: boolean;
  notificationSlot?: React.ReactNode;
}

const DEFAULT_SUMMARY: AppShellContextSummary = {
  studentName: "Bhavya Sri",
  targetRoleTitle: "Software Engineer",
  availableRoles: [
    { id: "role-swe", title: "Software Engineer" },
    { id: "role-ai", title: "AI Engineer" },
    { id: "role-fullstack", title: "Full Stack Developer" },
    { id: "role-data-analyst", title: "Data Analyst" },
    { id: "role-cloud", title: "Cloud / DevOps Engineer" },
  ],
  readinessScore: 68,
  unreadNotifications: 3,
  isDemo: true,
};

export function AppShell({
  children,
  summary = DEFAULT_SUMMARY,
}: {
  children: React.ReactNode;
  summary?: AppShellContextSummary;
}) {
  const pathname = usePathname();
  const [mobileOpenPath, setMobileOpenPath] = React.useState<string | null>(null);
  const [roleMenuOpenPath, setRoleMenuOpenPath] = React.useState<string | null>(null);
  const [notifOpenPath, setNotifOpenPath] = React.useState<string | null>(null);
  const [collapsed, setCollapsed] = React.useState(false);

  const mobileOpen = mobileOpenPath === pathname;
  const roleMenuOpen = roleMenuOpenPath === pathname;
  const notifOpen = notifOpenPath === pathname;

  const setMobileOpen = (open: boolean) =>
    setMobileOpenPath(open ? pathname : null);
  const setRoleMenuOpen = (updater: boolean | ((prev: boolean) => boolean)) => {
    const next = typeof updater === "function" ? updater(roleMenuOpen) : updater;
    setRoleMenuOpenPath(next ? pathname : null);
  };
  const setNotifOpen = (updater: boolean | ((prev: boolean) => boolean)) => {
    const next = typeof updater === "function" ? updater(notifOpen) : updater;
    setNotifOpenPath(next ? pathname : null);
  };

  React.useEffect(() => {
    if (!roleMenuOpen && !notifOpen && !mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setRoleMenuOpenPath(null);
        setNotifOpenPath(null);
        setMobileOpenPath(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [roleMenuOpen, notifOpen, mobileOpen]);

  const mainGroups: Array<"Primary" | "Career System"> = [
    "Primary",
    "Career System",
  ];

  const renderNavContent = (isCompact: boolean) => (
    <div className="flex h-full flex-col justify-between p-3.5">
      <div className="space-y-5">
        <div className={cn("flex items-center px-1", isCompact ? "justify-center" : "justify-between")}>
          <Link
            href="/"
            className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A6D6]"
          >
            {isCompact ? (
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#007BA7]/60 bg-[#050505]">
                <span className="text-xs font-extrabold text-[#00A6D6]">OS</span>
              </div>
            ) : (
              <CareerosLogo showSubtitle size="sm" />
            )}
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
            className="md:hidden rounded-lg p-1.5 text-[#A7B0BE] hover:bg-[#111111] hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
          {!isCompact && (
            <button
              type="button"
              onClick={() => setCollapsed(true)}
              aria-label="Collapse sidebar"
              className="hidden lg:inline-flex rounded-lg p-1.5 text-[#6B7280] hover:bg-[#111111] hover:text-[#F8FAFC] cursor-pointer"
            >
              <PanelLeftClose className="h-4 w-4" />
            </button>
          )}
        </div>

        {isCompact && (
          <div className="hidden lg:flex justify-center">
            <button
              type="button"
              onClick={() => setCollapsed(false)}
              aria-label="Expand sidebar"
              className="rounded-lg p-1.5 text-[#A7B0BE] hover:bg-[#111111] hover:text-white cursor-pointer"
            >
              <PanelLeftOpen className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Readiness pill in sidebar */}
        {!isCompact && (
          <div className="rounded-2xl border border-white/[0.08] bg-[#050505] p-3.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-[#A7B0BE]">Readiness</span>
              <span className="font-bold text-[#00A6D6]">{summary.readinessScore}/100</span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#007BA7] to-[#00A6D6] transition-all duration-500"
                style={{ width: `${Math.max(0, Math.min(100, summary.readinessScore))}%` }}
              />
            </div>
            <p className="mt-2 text-[10px] text-[#6B7280]">
              AI-assisted readiness indicator
            </p>
          </div>
        )}

        <nav aria-label="CareerOS workspace navigation" className="space-y-4">
          {mainGroups.map((group) => {
            const items = CAREEROS_NAV_ITEMS.filter((item) => item.group === group);
            return (
              <div key={group} className="space-y-1">
                {!isCompact && (
                  <p className="px-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
                    {group}
                  </p>
                )}
                {items.map((item) => {
                  const active =
                    pathname === item.href ||
                    (item.href !== "/dashboard" && pathname?.startsWith(`${item.href}/`));
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      title={isCompact ? item.label : undefined}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative flex items-center rounded-xl py-2 text-xs sm:text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A6D6]",
                        isCompact ? "justify-center px-2" : "justify-between px-2.5",
                        active
                          ? "bg-[#007BA7]/18 text-white border border-[#007BA7]/50"
                          : "text-[#A7B0BE] hover:bg-[#111111] hover:text-white border border-transparent"
                      )}
                    >
                      {active && !isCompact && (
                        <span
                          aria-hidden="true"
                          className="absolute left-0 top-2 bottom-2 w-0.5 rounded-full bg-[#00A6D6]"
                        />
                      )}
                      <span className="flex items-center gap-2.5 truncate">
                        <item.icon
                          className={cn(
                            "h-4 w-4 shrink-0",
                            active
                              ? "text-[#00A6D6]"
                              : item.isIntelligence
                              ? "text-[#FF4F8B]"
                              : "text-[#A7B0BE]"
                          )}
                          aria-hidden="true"
                        />
                        {!isCompact && <span className="truncate">{item.label}</span>}
                      </span>
                      {!isCompact && item.isIntelligence && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#FF2D75]/45 bg-[#FF2D75]/15 px-2 py-0.5 text-[10px] font-semibold text-[#FF4F8B]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#FF2D75]" />
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            );
          })}
        </nav>
      </div>

      {/* Bottom: Settings & Profile */}
      <div className="mt-6 space-y-2 border-t border-white/[0.08] pt-3">
        <Link
          href="/onboarding"
          title={isCompact ? "Onboarding" : undefined}
          aria-current={pathname === "/onboarding" ? "page" : undefined}
          className={cn(
            "flex items-center rounded-xl py-2 text-xs font-medium transition-colors text-[#A7B0BE] hover:bg-[#111111] hover:text-white",
            isCompact ? "justify-center px-2" : "gap-2.5 px-2.5",
            pathname === "/onboarding" && "bg-[#007BA7]/18 text-white"
          )}
        >
          <Sparkles className="h-4 w-4 text-[#00A6D6]" aria-hidden="true" />
          {!isCompact && <span>Onboarding</span>}
        </Link>

        <Link
          href="/settings"
          title={isCompact ? "Settings" : undefined}
          aria-current={pathname === "/settings" ? "page" : undefined}
          className={cn(
            "flex items-center rounded-xl py-2 text-xs font-medium transition-colors",
            isCompact ? "justify-center px-2" : "gap-2.5 px-2.5",
            pathname === "/settings"
              ? "bg-[#007BA7]/18 text-white border border-[#007BA7]/50"
              : "text-[#A7B0BE] hover:bg-[#111111] hover:text-white border border-transparent"
          )}
        >
          <Settings className="h-4 w-4 shrink-0" aria-hidden="true" />
          {!isCompact && <span>Settings</span>}
        </Link>

        <Link
          href="/settings"
          className={cn(
            "flex items-center rounded-2xl border border-white/[0.08] bg-[#050505] p-2.5 text-xs hover:border-[#007BA7]/50 transition-colors",
            isCompact ? "justify-center" : "justify-between gap-2"
          )}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#007BA7]/20 text-[#00A6D6]">
              <User className="h-3.5 w-3.5" aria-hidden="true" />
            </div>
            {!isCompact && (
              <div className="min-w-0">
                <p className="font-semibold text-[#F8FAFC] truncate">
                  {summary.studentName}
                </p>
                <p className="text-[10px] text-[#A7B0BE] truncate">
                  {summary.targetRoleTitle}
                </p>
              </div>
            )}
          </div>
          {!isCompact && summary.isDemo && (
            <Badge variant="neutral" className="text-[9px] shrink-0">
              Demo
            </Badge>
          )}
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#050505] text-[#F8FAFC] flex pb-16 md:pb-0">
      {/* Tablet Compact / Desktop Collapsible Sidebar */}
      <aside
        className={cn(
          "hidden md:block shrink-0 border-r border-white/[0.08] bg-[#0A0A0A] sticky top-0 h-screen overflow-y-auto no-print transition-all duration-200",
          collapsed ? "w-20" : "md:w-20 lg:w-64"
        )}
      >
        <div className={cn("h-full", collapsed ? "block" : "lg:hidden")}>
          {renderNavContent(true)}
        </div>
        {!collapsed && (
          <div className="hidden lg:block h-full">{renderNavContent(false)}</div>
        )}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden flex no-print"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full overflow-y-auto border-r border-white/10 bg-[#0A0A0A]">
            {renderNavContent(false)}
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#050505]/95 backdrop-blur-md no-print">
          <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 min-w-0">
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
              >
                <Menu className="h-5 w-5" />
              </Button>
              <div className="md:hidden">
                <CareerosLogo size="sm" />
              </div>

              {/* Target Role Live Switcher */}
              <div className="relative hidden sm:block">
                <button
                  type="button"
                  onClick={() => setRoleMenuOpen((v) => !v)}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#0A0A0A] px-3 py-1.5 text-xs font-medium text-[#F8FAFC] hover:border-[#007BA7] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A6D6]"
                  aria-expanded={roleMenuOpen}
                  aria-haspopup="listbox"
                >
                  <Target className="h-3.5 w-3.5 text-[#00A6D6]" aria-hidden="true" />
                  <span className="text-[#A7B0BE]">Target:</span>
                  <span className="font-semibold text-white">{summary.targetRoleTitle}</span>
                  <ChevronDown className="h-3.5 w-3.5 text-[#A7B0BE]" aria-hidden="true" />
                </button>

                {roleMenuOpen && (
                  <div
                    role="listbox"
                    aria-label="Switch target career role"
                    className="absolute left-0 mt-2 w-64 rounded-2xl border border-white/15 bg-[#0A0A0A] p-1.5 shadow-2xl z-40"
                  >
                    <p className="px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#A7B0BE]">
                      Switch Target Role (Adapts Entire OS)
                    </p>
                    {summary.availableRoles.map((role) => (
                      <button
                        key={role.id}
                        type="button"
                        role="option"
                        aria-selected={role.title === summary.targetRoleTitle}
                        onClick={() => {
                          summary.onSwitchTargetRole?.(role.id);
                          setRoleMenuOpen(false);
                        }}
                        className={cn(
                          "flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs font-medium transition-colors cursor-pointer",
                          role.title === summary.targetRoleTitle
                            ? "bg-[#007BA7]/25 text-[#00A6D6]"
                            : "text-[#A7B0BE] hover:bg-[#111111] hover:text-white"
                        )}
                      >
                        <span>{role.title}</span>
                        {role.title === summary.targetRoleTitle && (
                          <span className="text-[10px] text-[#FF4F8B]">Active</span>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              {summary.isDemo && (
                <Badge variant="neutral" className="hidden md:inline-flex">
                  Sample Profile: {summary.studentName}
                </Badge>
              )}

              <Link href="/career-agent">
                <Button size="sm" variant="rose" className="hidden sm:inline-flex">
                  <Sparkles className="h-3.5 w-3.5" />
                  AI Career Agent
                </Button>
              </Link>

              {/* Notifications Button */}
              <div className="relative">
                <Button
                  variant="secondary"
                  size="icon"
                  onClick={() => setNotifOpen((v) => !v)}
                  aria-label="Toggle career notifications"
                  aria-expanded={notifOpen}
                >
                  <Bell className="h-4 w-4" />
                  {summary.unreadNotifications > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#FF2D75] px-1 text-[10px] font-bold text-white">
                      {summary.unreadNotifications}
                    </span>
                  )}
                </Button>

                {notifOpen && (
                  <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl border border-white/15 bg-[#0A0A0A] p-4 shadow-2xl z-40">
                    {summary.notificationSlot ?? (
                      <div className="space-y-2 text-xs text-[#A7B0BE]">
                        <p className="font-semibold text-white">Career Notifications</p>
                        <p>
                          Smart alerts appear here as your roadmap, interviews, and deadlines evolve.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 max-w-7xl w-full mx-auto min-w-0">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Quick Bar */}
      <nav
        aria-label="Mobile quick navigation"
        className="fixed bottom-0 inset-x-0 z-30 flex md:hidden items-center justify-around border-t border-white/[0.08] bg-[#0A0A0A]/95 backdrop-blur-md py-2 px-2 no-print"
      >
        {[
          { label: "Home", href: "/dashboard", icon: LayoutDashboard },
          { label: "Roadmap", href: "/roadmap", icon: GitBranch },
          { label: "Agent", href: "/career-agent", icon: Bot, accent: true },
          { label: "Roles", href: "/opportunities", icon: Target },
        ].map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-0.5 rounded-lg px-3 py-1 text-[10px] font-medium",
                active
                  ? "text-[#00A6D6]"
                  : item.accent
                  ? "text-[#FF4F8B]"
                  : "text-[#A7B0BE]"
              )}
            >
              <item.icon className="h-4 w-4" aria-hidden="true" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
