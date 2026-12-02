"use client";

import * as React from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import {
  AVAILABLE_TARGET_ROLES,
  CareerOSProvider,
  useCareerOS,
} from "@/lib/context/CareerOSContext";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

function ConnectedShell({ children }: { children: React.ReactNode }) {
  const { state, switchTargetRole, markNotificationRead } = useCareerOS();

  const completedNodes = state.roadmapNodes.filter(
    (n) => n.status === "completed"
  ).length;
  const roadmapRatio =
    state.roadmapNodes.length > 0
      ? completedNodes / state.roadmapNodes.length
      : 0.4;
  const quickReadiness = Math.min(
    96,
    Math.round(
      30 +
        Math.min(25, state.skills.length * 2.2) +
        roadmapRatio * 20 +
        Math.min(15, state.projects.length * 4) +
        Math.min(10, state.applications.length * 2)
    )
  );

  const unreadCount = state.notifications.filter((n) => !n.read).length;

  const notificationSlot = (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-white">Career Notifications</p>
        <span className="text-[11px] text-slate-400">
          {unreadCount} unread
        </span>
      </div>
      {state.notifications.length === 0 ? (
        <p className="text-xs text-slate-400">All caught up.</p>
      ) : (
        <div className="max-h-80 space-y-2 overflow-y-auto pr-1">
          {state.notifications.slice(0, 6).map((n) => (
            <div
              key={n.id}
              className={cn(
                "rounded-xl border p-3 text-xs space-y-1.5",
                n.read
                  ? "border-slate-800 bg-[#070b18]/60 text-slate-400"
                  : "border-indigo-500/35 bg-[#0d142a] text-slate-200"
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <p className="font-semibold text-white">{n.title}</p>
                {!n.read && (
                  <button
                    type="button"
                    onClick={() => markNotificationRead(n.id)}
                    className="text-[10px] text-cyan-300 hover:underline shrink-0 cursor-pointer"
                  >
                    Mark read
                  </button>
                )}
              </div>
              <p className="text-slate-400">{n.description}</p>
              <Link href={n.actionRoute} className="inline-block pt-1">
                <Button size="sm" variant="cyan">
                  {n.actionLabel}
                </Button>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <AppShell
      summary={{
        studentName: state.profile.name,
        targetRoleTitle: state.profile.targetRoleTitle,
        availableRoles: AVAILABLE_TARGET_ROLES,
        onSwitchTargetRole: switchTargetRole,
        readinessScore: quickReadiness,
        unreadNotifications: unreadCount,
        isDemo: state.profile.isDemo,
        notificationSlot,
      }}
    >
      {children}
    </AppShell>
  );
}

export default function WorkspaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CareerOSProvider>
      <ConnectedShell>{children}</ConnectedShell>
    </CareerOSProvider>
  );
}
