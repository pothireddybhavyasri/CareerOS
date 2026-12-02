"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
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

  React.useEffect(() => {
    if (
      state.roadmapNodes.length > 0 &&
      !state.roadmapNodes.some((n) => n.id === selectedNodeId)
    ) {
      setSelectedNodeId(state.roadmapNodes[0].id);
    }
  }, [state.roadmapNodes, selectedNodeId]);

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
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
            Personalized Career Roadmap
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            What&apos;s next? Click any milestone node to inspect gaps, resources, projects, and interview prep for{" "}
            <span className="font-semibold text-cyan-300">
              {state.profile.targetRoleTitle}
            </span>
            .
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-400">Try switching role:</span>
          {AVAILABLE_TARGET_ROLES.slice(0, 4).map((role) => (
            <Button
              key={role.id}
              size="sm"
              variant={
                role.title === state.profile.targetRoleTitle ? "cyan" : "outline"
              }
              onClick={() => switchTargetRole(role.id)}
            >
              {role.title}
            </Button>
          ))}
        </div>
      </div>

      {/* Visual Progress Banner */}
      <Card className="border-indigo-500/25 bg-[#0a1024]">
        <CardContent className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2 flex-1">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-white">
                {state.profile.targetRoleTitle} Milestone Completion
              </span>
              <span className="font-bold text-cyan-300">
                {completedCount}/{state.roadmapNodes.length} completed ({completionPct}%)
              </span>
            </div>
            <Progress value={completionPct} />
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-300 shrink-0">
            <Badge variant="success">{completedCount} Completed</Badge>
            <Badge variant="cyan">{inProgressCount} Active</Badge>
            <Badge variant="neutral">
              {state.roadmapNodes.length - completedCount - inProgressCount} Queued
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Optional Career Graph Slot */}
      {careerGraphSlot}

      {/* Interactive Tree + Detail Drawer */}
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Left: Visual Interactive Tree */}
        <Card className="lg:col-span-5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <GitBranch className="h-4 w-4 text-indigo-400" />
              Interactive Milestone Tree
            </CardTitle>
            <CardDescription>
              YOU → Skill &amp; Engineering Milestones → {state.profile.targetRoleTitle.toUpperCase()}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {/* Origin Node */}
            <div className="rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-4 py-2.5 flex items-center justify-between text-xs">
              <span className="font-bold text-cyan-200">YOU • {state.profile.name}</span>
              <span className="text-cyan-300">{state.skills.length} current skills</span>
            </div>

            <div className="relative pl-6 space-y-3 before:absolute before:left-2.5 before:top-0 before:bottom-0 before:w-px before:bg-slate-700/80">
              {state.roadmapNodes.map((node) => {
                const isSelected = selectedNode?.id === node.id;
                const isDone = node.status === "completed";
                const isActive = node.status === "in_progress";

                return (
                  <motion.button
                    key={node.id}
                    type="button"
                    whileHover={{ x: 2 }}
                    onClick={() => setSelectedNodeId(node.id)}
                    className={cn(
                      "relative w-full rounded-2xl border p-3.5 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400",
                      isSelected
                        ? "border-indigo-400 bg-indigo-500/15 shadow-md shadow-indigo-500/10"
                        : "border-slate-800 bg-[#070b18] hover:border-slate-700"
                    )}
                  >
                    {/* Branch connector dot */}
                    <span
                      className={cn(
                        "absolute -left-[19px] top-5 h-3 w-3 rounded-full border-2 border-[#050814]",
                        isDone
                          ? "bg-emerald-400"
                          : isActive
                          ? "bg-cyan-400"
                          : "bg-slate-600"
                      )}
                      aria-hidden="true"
                    />

                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] text-slate-400">
                            0{node.order}
                          </span>
                          <span className="text-sm font-semibold text-white truncate">
                            {node.title}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-400 truncate">
                          {node.currentLevel} → {node.targetLevel} • {node.category}
                        </p>
                      </div>
                      <Badge
                        variant={
                          isDone ? "success" : isActive ? "cyan" : "neutral"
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
                        {isDone ? "Done" : isActive ? "Active" : "Queued"}
                      </Badge>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Destination Node */}
            <div className="rounded-xl border border-indigo-500/40 bg-indigo-500/15 px-4 py-3 flex items-center justify-between text-xs">
              <span className="font-bold text-white flex items-center gap-2">
                <Target className="h-4 w-4 text-cyan-300" />
                {state.profile.targetRoleTitle.toUpperCase()}
              </span>
              <span className="text-indigo-200">{completionPct}% ready</span>
            </div>
          </CardContent>
        </Card>

        {/* Right: Node Inspector & Actions */}
        {selectedNode && (
          <Card className="lg:col-span-7 border-indigo-500/25">
            <CardHeader className="border-b border-slate-800/80 pb-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <Badge variant="violet">{selectedNode.category}</Badge>
                    <Badge
                      variant={
                        selectedNode.status === "completed"
                          ? "success"
                          : selectedNode.status === "in_progress"
                          ? "cyan"
                          : "neutral"
                      }
                    >
                      {selectedNode.status.replace("_", " ")}
                    </Badge>
                  </div>
                  <CardTitle className="mt-2 text-xl">
                    {selectedNode.title}
                  </CardTitle>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <Clock className="h-3.5 w-3.5 text-cyan-300" />
                  Est. {selectedNode.estimatedHours} hrs
                </div>
              </div>
            </CardHeader>

            <CardContent className="p-6 space-y-5">
              {/* Proficiency Gap Summary */}
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-800 bg-[#070b18] p-3">
                  <p className="text-[10px] uppercase tracking-wider text-slate-400">
                    Current Level
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {selectedNode.currentLevel}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-[#070b18] p-3">
                  <p className="text-[10px] uppercase tracking-wider text-slate-400">
                    Target Level
                  </p>
                  <p className="mt-1 text-sm font-semibold text-cyan-300">
                    {selectedNode.targetLevel}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-[#070b18] p-3">
                  <p className="text-[10px] uppercase tracking-wider text-slate-400">
                    Prerequisites
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-200 truncate">
                    {selectedNode.prerequisites.join(", ")}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-800/80 bg-[#070b18] p-4 space-y-1.5 text-xs">
                <p className="font-semibold text-white">Skill Gap &amp; Why It Matters</p>
                <p className="text-amber-300">{selectedNode.gapSummary}</p>
                <p className="text-slate-300 leading-relaxed">{selectedNode.whyItMatters}</p>
              </div>

              {/* Action Buttons */}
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

              {/* Resources */}
              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Recommended Resources
                </p>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {nodeResources.map((res) => (
                    <div
                      key={res.id}
                      className="rounded-xl border border-slate-800 bg-[#070b18] p-3 text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-white truncate">
                          {res.title}
                        </span>
                        <Badge variant="neutral" className="text-[10px]">
                          {res.durationMinutes}m
                        </Badge>
                      </div>
                      <p className="text-slate-400">
                        {res.source} • {res.type}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Project Recommendation */}
              <div className="rounded-xl border border-indigo-500/25 bg-[#0b1228] p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="space-y-1">
                  <p className="font-semibold text-indigo-200 flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
                    Recommended Project Application
                  </p>
                  <p className="text-slate-200">{selectedNode.recommendedProjectTitle}</p>
                </div>
                <Link href="/build">
                  <Button size="sm" variant="cyan">
                    Open Build Lab
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </Link>
              </div>

              {/* Interview Questions */}
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Related Interview Prompts
                </p>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {selectedNode.interviewQuestions.map((q) => (
                    <li
                      key={q}
                      className="rounded-xl border border-slate-800/80 bg-[#070b18] px-3.5 py-2.5"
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
