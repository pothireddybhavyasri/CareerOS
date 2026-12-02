"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  ChevronDown,
  Menu,
  Sparkles,
  Target,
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

  const groups: Array<"Core" | "Growth" | "Career Execution" | "System"> = [
    "Core",
    "Growth",
    "Career Execution",
    "System",
  ];

  const renderNavContent = () => (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="space-y-6">
        <div className="flex items-center justify-between px-2">
          <Link
            href="/"
            className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <CareerosLogo showSubtitle size="sm" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
            className="lg:hidden rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Readiness pill in sidebar */}
        <div className="rounded-2xl border border-indigo-500/25 bg-[#0a1126] p-3.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-slate-300">Readiness</span>
            <span className="font-bold text-cyan-300">{summary.readinessScore}%</span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-500"
              style={{ width: `${Math.max(0, Math.min(100, summary.readinessScore))}%` }}
            />
          </div>
          <p className="mt-2 text-[10px] text-slate-400">
            AI-assisted progress indicator
          </p>
        </div>

        <nav aria-label="CareerOS workspace navigation" className="space-y-5">
          {groups.map((group) => {
            const items = CAREEROS_NAV_ITEMS.filter((item) => item.group === group);
            return (
              <div key={group} className="space-y-1">
                <p className="px-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                  {group}
                </p>
                {items.map((item) => {
                  const active =
                    pathname === item.href ||
                    (item.href !== "/dashboard" && pathname?.startsWith(`${item.href}/`));
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-2.5 py-2 text-xs sm:text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70",
                        active
                          ? "bg-indigo-500/20 text-white border border-indigo-500/35"
                          : "text-slate-300 hover:bg-slate-800/55 hover:text-white border border-transparent"
                      )}
                    >
                      <span className="flex items-center gap-2.5 truncate">
                        <item.icon
                          className={cn(
                            "h-4 w-4 shrink-0",
                            active ? "text-cyan-300" : "text-slate-400"
                          )}
                          aria-hidden="true"
                        />
                        <span className="truncate">{item.label}</span>
                      </span>
                      {item.badge && (
                        <Badge variant="cyan" className="text-[10px] px-1.5 py-0">
                          {item.badge}
                        </Badge>
                      )}
                    </Link>
                  );
                })}
              </div>
            );
          })}
        </nav>
      </div>

      <div className="mt-6 rounded-2xl border border-slate-800/80 bg-[#070b18] p-3 text-xs">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-white truncate">{summary.studentName}</span>
          {summary.isDemo && (
            <Badge variant="violet" className="text-[10px]">
              Demo Mode
            </Badge>
          )}
        </div>
        <p className="mt-1 text-[11px] text-slate-400 truncate">
          Target: {summary.targetRoleTitle}
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#050814] text-slate-100 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-slate-800/80 bg-[#070b18]/95 sticky top-0 h-screen overflow-y-auto no-print">
        {renderNavContent()}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex no-print" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full overflow-y-auto border-r border-slate-800 bg-[#070b18]">
            {renderNavContent()}
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#050814]/90 backdrop-blur-md no-print">
          <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 min-w-0">
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
              >
                <Menu className="h-5 w-5" />
              </Button>
              <div className="lg:hidden">
                <CareerosLogo size="sm" />
              </div>

              {/* Target Role Live Switcher */}
              <div className="relative hidden sm:block">
                <button
                  type="button"
                  onClick={() => setRoleMenuOpen((v) => !v)}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0b1020] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-indigo-500/40 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  aria-expanded={roleMenuOpen}
                  aria-haspopup="listbox"
                >
                  <Target className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                  <span className="text-slate-400">Target:</span>
                  <span className="font-semibold text-white">{summary.targetRoleTitle}</span>
                  <ChevronDown className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                </button>

                {roleMenuOpen && (
                  <div
                    role="listbox"
                    aria-label="Switch target career role"
                    className="absolute left-0 mt-2 w-64 rounded-2xl border border-slate-700/80 bg-[#0b1020] p-1.5 shadow-2xl z-40"
                  >
                    <p className="px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      Switch Target Role (Adapts Entire OS)
                    </p>
                    {summary.availableRoles.map((role) => (
                      <button
                        key={role.id}
                        type="button"
                        onClick={() => {
                          summary.onSwitchTargetRole?.(role.id);
                          setRoleMenuOpen(false);
                        }}
                        className={cn(
                          "flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs font-medium transition-colors cursor-pointer",
                          role.title === summary.targetRoleTitle
                            ? "bg-indigo-500/20 text-cyan-300"
                            : "text-slate-300 hover:bg-slate-800/70 hover:text-white"
                        )}
                      >
                        <span>{role.title}</span>
                        {role.title === summary.targetRoleTitle && (
                          <span className="text-[10px] text-cyan-300">Active</span>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              {summary.isDemo && (
                <Badge variant="violet" className="hidden md:inline-flex">
                  Demo Profile: {summary.studentName}
                </Badge>
              )}

              <Link href="/career-agent">
                <Button size="sm" variant="cyan" className="hidden sm:inline-flex">
                  <Sparkles className="h-3.5 w-3.5" />
                  Ask AI Agent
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
                    <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-cyan-400 px-1 text-[10px] font-bold text-[#050814]">
                      {summary.unreadNotifications}
                    </span>
                  )}
                </Button>

                {notifOpen && (
                  <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl border border-slate-700/80 bg-[#0b1020] p-4 shadow-2xl z-40">
                    {summary.notificationSlot ?? (
                      <div className="space-y-2 text-xs text-slate-300">
                        <p className="font-semibold text-white">Career Notifications</p>
                        <p className="text-slate-400">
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
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
