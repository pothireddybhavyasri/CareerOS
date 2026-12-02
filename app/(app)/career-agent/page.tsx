import type { Metadata } from "next";
import { ConnectedCareerAgent } from "@/components/agent/ConnectedCareerAgent";

export const metadata: Metadata = {
  title: "AI Career Agent",
  description:
    "Execute high-impact career actions grounded in your live CareerOS profile, roadmap, projects, and deadlines.",
};

export default function CareerAgentPage() {
  return <ConnectedCareerAgent />;
}
