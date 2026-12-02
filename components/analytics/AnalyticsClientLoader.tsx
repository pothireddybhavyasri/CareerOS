"use client";

import dynamic from "next/dynamic";
import { ModuleLoadingSkeleton } from "@/components/ui/state-views";

const AnalyticsDashboard = dynamic(
  () =>
    import("@/components/analytics/AnalyticsDashboard").then(
      (m) => m.AnalyticsDashboard
    ),
  {
    ssr: false,
    loading: () => <ModuleLoadingSkeleton cards={6} />,
  }
);

export function AnalyticsClientLoader() {
  return <AnalyticsDashboard />;
}
