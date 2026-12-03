"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  FolderGit2,
  GitBranch,
  HelpCircle,
  PlayCircle,
  Sparkles,
  Target,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { LEARNING_RESOURCES_CATALOG } from "@/data/resources";
import { AVAILABLE_TARGET_ROLES, useCareerOS } from "@/lib/context/CareerOSContext";
import { cn } from "@/lib/utils/cn";
import type { RoadmapNode } from "@/types/career";

export function RoadmapWorkspace({
  careerGraphSlot,
}: {
  careerGraphSlot?: React.ReactNode;
}) {
  const {
    state,
    switchTargetRole,
    setRoadmapNodeStatus,
    pushNotification,
  } = useCareerOS();

  const [selectedNodeId, setSelectedNodeId] = React.useState<string>(
    state.roadmapNodes[0]?.id ?? ""
  );

  const selectedNode: RoadmapNode | undefined =
    state.roadmapNodes.find((n) => n.id === selectedNodeId) ??
    state.roadmapNodes[0];

  const completedCount = state.roadmapNodes.filter(
    (n) => n.status === "completed"
  ).length;
  const inProgressCount = state.roadmapNodes.filter(
    (n) => n.status === "in_progress"
  ).length;
  const completionPct =
    state.roadmapNodes.length > 0
      ? Math.round((completedCount / state.roadmapNodes.length) * 100)
      : 0;

  const nodeResources = React.useMemo(() => {
    if (!selectedNode) return [];
    const byId = LEARNING_RESOURCES_CATALOG.filter((r) =>
      selectedNode.resourceIds.includes(r.id)
    );
    if (byId.length > 0) return byId;
    return LEARNING_RESOURCES_CATALOG.slice(0, 2);
  }, [selectedNode]);

  const handleStatusChange = (
    node: RoadmapNode,
    nextStatus: RoadmapNode["status"]
  ) => {
    setRoadmapNodeStatus(node.id, nextStatus);
    if (nextStatus === "completed") {
      pushNotification({
        title: `Roadmap milestone completed: ${node.title}`,
        description: `Your ${state.profile.targetRoleTitle} roadmap progress increased.`,
        priority: "medium",
        category: "roadmap",
        actionLabel: "Open Dashboard",
        actionRoute: "/dashboard",
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Role Switcher */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge>02 • Roadmap</Badge>
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
            Strategic Career Roadmap
          </h1>
          <p className="mt-1 text-sm text-[#A7B0BE]">
            Completed nodes glow Cerulean, active focus is highlighted, and priority skill gaps are flagged in Neon Rose for{" "}
            <span className="font-semibold text-[#00A6D6]">
              {state.profile.targetRoleTitle}
            </span>
            .
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-[#A7B0BE]">Switch role:</span>
          {AVAILABLE_TARGET_ROLES.slice(0, 4).map((role) => (
            <Button
              key={role.id}
              size="sm"
              variant={
                role.title === state.profile.targetRoleTitle ? "primary" : "outline"
              }
              onClick={() => switchTargetRole(role.id)}
            >
              {role.title}
            </Button>
          ))}
        </div>
      </div>

      {/* Visual Progress Banner */}
      <Card>
        <CardContent className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2 flex-1">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#F8FAFC]">
                {state.profile.targetRoleTitle} Path Completion
              </span>
              <span className="font-bold text-[#00A6D6]">
                {completedCount}/{state.roadmapNodes.length} completed ({completionPct}%)
              </span>
            </div>
            <Progress value={completionPct} />
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs shrink-0">
            <Badge variant="cyan">{completedCount} Completed</Badge>
            <Badge variant="default">{inProgressCount} Active</Badge>
            <Badge variant="rose">
              {state.roadmapNodes.filter((n) => n.status === "not_started" && n.currentLevel === "None").length} Important Gap
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Career Graph Slot */}
      {careerGraphSlot}

      {/* Strategic Path + Detail Drawer */}
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Left: Strategic Career Path */}
        <Card className="lg:col-span-5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <GitBranch className="h-4 w-4 text-[#00A6D6]" />
              Strategic Career Path
            </CardTitle>
            <CardDescription>
              YOU → Milestones → {state.profile.targetRoleTitle.toUpperCase()}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {/* Origin Node */}
            <div className="rounded-xl border border-[#007BA7]/60 bg-[#007BA7]/15 px-4 py-2.5 flex items-center justify-between text-xs">
              <span className="font-bold text-white">YOU • {state.profile.name}</span>
              <span className="text-[#00A6D6]">{state.skills.length} verified skills</span>
            </div>

            {state.roadmapNodes.map((node) => {
              const isSelected = selectedNode?.id === node.id;
              const isDone = node.status === "completed";
              const isActive = node.status === "in_progress";
              const isImportantGap =
                node.status === "not_started" && node.currentLevel === "None";

              return (
                <React.Fragment key={node.id}>
                  <div className="flex justify-center">
                    <ArrowDown
                      className={cn(
                        "h-3.5 w-3.5",
                        isDone ? "text-[#00A6D6]" : isImportantGap ? "text-[#FF2D75]" : "text-white/20"
                      )}
                      aria-hidden="true"
                    />
                  </div>
                  <motion.button
                    type="button"
                    aria-pressed={isSelected}
                    whileHover={{ x: 2 }}
                    onClick={() => setSelectedNodeId(node.id)}
                    className={cn(
                      "w-full rounded-2xl border p-3.5 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A6D6]",
                      isDone
                        ? "border-[#007BA7]/60 bg-[#007BA7]/12"
                        : isActive
                        ? "border-[#00A6D6] bg-[#111111] shadow-[0_0_18px_rgba(0,166,214,0.16)]"
                        : isImportantGap
                        ? "border-[#FF2D75]/55 bg-[#FF2D75]/[0.06]"
                        : "border-white/[0.08] bg-[#050505] hover:border-white/25",
                      isSelected && "ring-1 ring-[#00A6D6]"
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] text-[#6B7280]">
                            0{node.order}
                          </span>
                          <span className="text-sm font-semibold text-[#F8FAFC] truncate">
                            {node.title}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[#A7B0BE] truncate">
                          {node.currentLevel} → {node.targetLevel} • {node.category}
                        </p>
                      </div>
                      <Badge
                        variant={
                          isDone
                            ? "cyan"
                            : isActive
                            ? "default"
                            : isImportantGap
                            ? "rose"
                            : "neutral"
                        }
                        className="shrink-0 text-[10px]"
                      >
                        {isDone ? (
                          <CheckCircle2 className="h-3 w-3" />
                        ) : isActive ? (
                          <PlayCircle className="h-3 w-3" />
                        ) : (
                          <Circle className="h-3 w-3" />
                        )}
                        {isDone
                          ? "Completed"
                          : isActive
                          ? "Current"
                          : isImportantGap
                          ? "Important Gap"
                          : "Future"}
                      </Badge>
                    </div>
                  </motion.button>
                </React.Fragment>
              );
            })}

            <div className="flex justify-center">
              <ArrowDown className="h-3.5 w-3.5 text-[#FF2D75]" aria-hidden="true" />
            </div>

            {/* Destination Node */}
            <div className="rounded-xl border border-[#FF2D75]/55 bg-[#111111] px-4 py-3 flex items-center justify-between text-xs">
              <span className="font-bold text-white flex items-center gap-2">
                <Target className="h-4 w-4 text-[#FF2D75]" />
                {state.profile.targetRoleTitle.toUpperCase()}
              </span>
              <span className="text-[#00A6D6] font-semibold">{completionPct}% ready</span>
            </div>
          </CardContent>
        </Card>

        {/* Right: Node Inspector & Actions */}
        {selectedNode && (
          <Card className="lg:col-span-7 border-[#007BA7]/40">
            <CardHeader className="border-b border-white/[0.08] pb-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <Badge variant="default">{selectedNode.category}</Badge>
                    <Badge
                      variant={
                        selectedNode.status === "completed"
                          ? "cyan"
                          : selectedNode.status === "in_progress"
                          ? "default"
                          : "rose"
                      }
                    >
                      {selectedNode.status.replace("_", " ")}
                    </Badge>
                  </div>
                  <CardTitle className="mt-2 text-xl">
                    {selectedNode.title}
                  </CardTitle>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#A7B0BE]">
                  <Clock className="h-3.5 w-3.5 text-[#00A6D6]" />
                  Est. {selectedNode.estimatedHours} hrs
                </div>
              </div>
            </CardHeader>

            <CardContent className="p-6 space-y-5">
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-white/[0.08] bg-[#050505] p-3">
                  <p className="text-[10px] uppercase tracking-wider text-[#6B7280]">
                    Current Level
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {selectedNode.currentLevel}
                  </p>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-[#050505] p-3">
                  <p className="text-[10px] uppercase tracking-wider text-[#6B7280]">
                    Target Level
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#00A6D6]">
                    {selectedNode.targetLevel}
                  </p>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-[#050505] p-3">
                  <p className="text-[10px] uppercase tracking-wider text-[#6B7280]">
                    Prerequisites
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#F8FAFC] truncate">
                    {selectedNode.prerequisites.join(", ")}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#050505] p-4 space-y-1.5 text-xs">
                <p className="font-semibold text-white">Skill Gap &amp; Why It Matters</p>
                <p className="text-[#FF4F8B]">{selectedNode.gapSummary}</p>
                <p className="text-[#A7B0BE] leading-relaxed">{selectedNode.whyItMatters}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                {selectedNode.status !== "completed" ? (
                  <Button
                    size="sm"
                    onClick={() => handleStatusChange(selectedNode, "completed")}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Mark Complete
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleStatusChange(selectedNode, "in_progress")}
                  >
                    Reopen Milestone
                  </Button>
                )}

                {selectedNode.status === "not_started" && (
                  <Button
                    size="sm"
                    variant="cyan"
                    onClick={() => handleStatusChange(selectedNode, "in_progress")}
                  >
                    <PlayCircle className="h-3.5 w-3.5" />
                    Start Learning
                  </Button>
                )}

                <Link href="/learn">
                  <Button size="sm" variant="secondary">
                    <BookOpen className="h-3.5 w-3.5" />
                    View Resources
                  </Button>
                </Link>

                <Link href="/build">
                  <Button size="sm" variant="secondary">
                    <FolderGit2 className="h-3.5 w-3.5" />
                    Build Project
                  </Button>
                </Link>

                <Link href="/interview">
                  <Button size="sm" variant="secondary">
                    <HelpCircle className="h-3.5 w-3.5" />
                    Practice Questions
                  </Button>
                </Link>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                  Recommended Resources
                </p>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {nodeResources.map((res) => (
                    <div
                      key={res.id}
                      className="rounded-xl border border-white/[0.08] bg-[#050505] p-3 text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-white truncate">
                          {res.title}
                        </span>
                        <Badge variant="neutral" className="text-[10px]">
                          {res.durationMinutes}m
                        </Badge>
                      </div>
                      <p className="text-[#A7B0BE]">
                        {res.source} • {res.type}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#007BA7]/40 bg-[#111111] p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="space-y-1">
                  <p className="font-semibold text-[#00A6D6] flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-[#FF2D75]" />
                    Recommended Project Application
                  </p>
                  <p className="text-[#F8FAFC]">{selectedNode.recommendedProjectTitle}</p>
                </div>
                <Link href="/build">
                  <Button size="sm" variant="cyan">
                    Open Build Lab
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </Link>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                  Related Interview Prompts
                </p>
                <ul className="space-y-1.5 text-xs text-[#A7B0BE]">
                  {selectedNode.interviewQuestions.map((q) => (
                    <li
                      key={q}
                      className="rounded-xl border border-white/[0.08] bg-[#050505] px-3.5 py-2.5"
                    >
                      {q}
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
