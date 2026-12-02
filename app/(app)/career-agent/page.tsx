import type { Metadata } from "next";
import { CareerAgentWorkspace } from "@/components/agent/CareerAgentWorkspace";

export const metadata: Metadata = {
  title: "AI Career Agent",
  description:
    "Your context-aware AI Career Agent that reads your entire CareerOS state and executes next actions.",
};

export default function CareerAgentPage() {
  return <CareerAgentWorkspace />;
}
