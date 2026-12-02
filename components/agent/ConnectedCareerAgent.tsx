"use client";

import { AgentActionCard } from "@/components/agent/AgentActionCard";
import { CareerAgentWorkspace } from "@/components/agent/CareerAgentWorkspace";

export function ConnectedCareerAgent() {
  return (
    <CareerAgentWorkspace
      renderActionCard={(card) => <AgentActionCard card={card} />}
    />
  );
}
