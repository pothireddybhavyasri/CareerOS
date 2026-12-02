import type { Metadata } from "next";
import { DashboardCommandCenter } from "@/components/dashboard/DashboardCommandCenter";

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "CareerOS Command Center showing your CareerOS Readiness Score, Next Best Actions, and connected Career Graph.",
};

export default function DashboardPage() {
  return <DashboardCommandCenter />;
}
