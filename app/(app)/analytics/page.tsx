import type { Metadata } from "next";
import { AnalyticsClientLoader } from "@/components/analytics/AnalyticsClientLoader";

export const metadata: Metadata = {
  title: "Career Analytics",
  description:
    "Visualize readiness trends, skill growth, roadmap completion, learning hours, project scores, and interview performance.",
};

export default function AnalyticsPage() {
  return <AnalyticsClientLoader />;
}
