"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { CheckCircle2, Clock, Play, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCareerOS } from "@/lib/context/CareerOSContext";
import type { AgentActionCard as AgentActionCardType } from "@/types/career";

export function AgentActionCard({ card }: { card: AgentActionCardType }) {
  const router = useRouter();
  const {
    state,
    setRoadmapNodeStatus,
    addApplication,
    pushNotification,
  } = useCareerOS();
  const [executedLabel, setExecutedLabel] = React.useState<string | null>(null);

  const handleAction = (
    action: AgentActionCardType["actions"][number]
  ) => {
    const fallbackNode =
      state.roadmapNodes.find((n) => n.status !== "completed") ??
      state.roadmapNodes[0];

    if (action.type === "START_TASK" || action.type === "ADD_TO_ROADMAP") {
      const nodeId = action.targetId ?? fallbackNode?.id;
      if (nodeId) {
        setRoadmapNodeStatus(nodeId, "in_progress");
      }
      pushNotification({
        title: `Started task: ${card.title}`,
        description: "Roadmap updated to In Progress.",
        priority: "medium",
        category: "agent",
        actionLabel: "View Roadmap",
        actionRoute: action.route ?? "/roadmap",
      });
      setExecutedLabel("Started & synced to Roadmap");
      if (action.route) {
        router.push(action.route);
      }
      return;
    }

    if (action.type === "MARK_COMPLETE") {
      const nodeId = action.targetId ?? fallbackNode?.id;
      if (nodeId) {
        setRoadmapNodeStatus(nodeId, "completed");
      }
      pushNotification({
        title: `Completed milestone: ${card.title}`,
        description: "CareerOS Readiness Score and Roadmap progress updated.",
        priority: "medium",
        category: "roadmap",
        actionLabel: "Open Dashboard",
        actionRoute: "/dashboard",
      });
      setExecutedLabel("Marked Complete!");
      return;
    }

    if (action.type === "CREATE_APPLICATION") {
      const company = action.payload?.company ?? "Target Organization";
      const role = action.payload?.role ?? state.profile.targetRoleTitle;
      const alreadyTracked = state.applications.some(
        (a) =>
          (action.payload?.opportunityId &&
            a.opportunityId === action.payload.opportunityId) ||
          (a.company === company && a.role === role)
      );
      if (!alreadyTracked) {
        addApplication({
          company,
          role,
          appliedDate: new Date().toISOString().slice(0, 10),
          deadline: "2026-12-24",
          resumeVersion: state.resumeVersions[0]?.name ?? "SWE-v2.1",
          atsScore: 84,
          notes: "Added directly from AI Career Agent recommendation.",
          status: "Saved",
          nextAction: card.reason,
          opportunityId: action.payload?.opportunityId ?? action.targetId,
        });
      }
      pushNotification({
        title: `Saved application: ${company}`,
        description: `${role} added to Application Tracker.`,
        priority: "low",
        category: "opportunity",
        actionLabel: "View Tracker",
        actionRoute: "/applications",
      });
      setExecutedLabel("Saved to Applications");
      if (action.route) {
        router.push(action.route);
      }
      return;
    }

    // Navigation-backed platform actions (OPEN_RESOURCE, IMPROVE_PROJECT, PREPARE_INTERVIEW, IMPROVE_IDENTITY, etc.)
    setExecutedLabel("Opening module...");
    router.push(action.route ?? "/dashboard");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="rounded-xl border border-indigo-500/35 bg-[#0b1228] p-4 space-y-2.5 text-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Badge variant="cyan" className="text-[10px]">
            <Sparkles className="h-3 w-3" />
            {card.category}
          </Badge>
          <Badge
            variant={
              card.impact === "High"
                ? "success"
                : card.impact === "Medium"
                ? "violet"
                : "neutral"
            }
            className="text-[10px]"
          >
            {card.impact} Impact
          </Badge>
        </div>
        <span className="inline-flex items-center gap-1 text-slate-400">
          <Clock className="h-3 w-3" /> {card.estimatedTime}
        </span>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-white">{card.title}</h4>
        <p className="mt-1 text-slate-300 leading-relaxed">{card.reason}</p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <div className="flex flex-wrap gap-2">
          {card.actions.map((act) => (
            <Button
              key={`${card.id}-${act.label}`}
              size="sm"
              variant={act.type === "MARK_COMPLETE" ? "secondary" : "primary"}
              onClick={() => handleAction(act)}
            >
              {act.type === "MARK_COMPLETE" ? (
                <CheckCircle2 className="h-3.5 w-3.5" />
              ) : (
                <Play className="h-3.5 w-3.5" />
              )}
              {act.label}
            </Button>
          ))}
        </div>

        {executedLabel && (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-300">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {executedLabel}
          </span>
        )}
      </div>
    </motion.div>
  );
}
