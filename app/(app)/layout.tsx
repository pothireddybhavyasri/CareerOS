"use client";

import * as React from "react";
import { AppShell } from "@/components/layout/AppShell";
import { NotificationsPanel } from "@/components/layout/NotificationsPanel";
import {
  AVAILABLE_TARGET_ROLES,
  CareerOSProvider,
  useCareerOS,
} from "@/lib/context/CareerOSContext";
import { deriveContextualNotifications } from "@/lib/engine/notifications";
import { computeCareerReadiness } from "@/lib/engine/readiness";

function ConnectedShell({ children }: { children: React.ReactNode }) {
  const { state, switchTargetRole, markNotificationRead } = useCareerOS();

  const quickReadiness = computeCareerReadiness(state).overall;
  const smartNotifications = React.useMemo(
    () => deriveContextualNotifications(state),
    [state]
  );

  const unreadCount = smartNotifications.filter((n) => !n.read).length;

  const notificationSlot = (
    <NotificationsPanel
      notifications={smartNotifications}
      onMarkRead={markNotificationRead}
    />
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
