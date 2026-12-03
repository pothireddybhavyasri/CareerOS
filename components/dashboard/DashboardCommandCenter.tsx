"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Briefcase,
  CheckCircle2,
  Clock,
  FolderGit2,
  GitBranch,
  GraduationCap,
  MessageSquareCheck,
  Sparkles,
  Target,
  UserCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress, Skeleton } from "@/components/ui/progress";
import { AVAILABLE_TARGET_ROLES, useCareerOS } from "@/lib/context/CareerOSContext";
import { deriveNextBestActions } from "@/lib/engine/next-actions";
import { computeCareerReadiness } from "@/lib/engine/readiness";
import { cn } from "@/lib/utils/cn";

const CareerGraph = dynamic(
  () => import("@/components/graph/CareerGraph").then((m) => m.CareerGraph),
  {
    ssr: false,
    loading: () => <Skeleton className="h-[340px] w-full rounded-2xl" />,
  }
);

export function DashboardCommandCenter() {
  const router = useRouter();
  const { state, switchTargetRole, setRoadmapNodeStatus, pushNotification } =
    useCareerOS();

  const readiness = React.useMemo(() => computeCareerReadiness(state), [state]);
  const nextActions = React.useMemo(() => deriveNextBestActions(state), [state]);

  const firstName = state.profile.name.trim().split(/\s+/)[0] || "Student";
  const completedRoadmap = state.roadmapNodes.filter(
    (n) => n.status === "completed"
  ).length;
  const roadmapPct =
    state.roadmapNodes.length > 0
      ? Math.round((completedRoadmap / state.roadmapNodes.length) * 100)
      : 0;

  const handleExecuteAction = (action: (typeof nextActions)[number]) => {
    if (action.actionType === "START_TASK" && action.targetId) {
      setRoadmapNodeStatus(action.targetId, "in_progress");
      pushNotification({
        title: `Started: ${action.title}`,
        description: "Synced active milestone to your Career Roadmap.",
        priority: "medium",
        category: "roadmap",
        actionLabel: "Open Roadmap",
        actionRoute: "/roadmap",
      });
    }
    router.push(action.targetRoute);
  };

  return (
    <div className="space-y-6">
      {/* Greeting + Target Career Switcher */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 rounded-3xl border border-white/[0.08] bg-[#0A0A0A] p-6"
      >
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="cyan">CareerOS Command Center</Badge>
            <Badge variant="neutral">{readiness.stageLabel}</Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#F8FAFC]">
            Good morning, {firstName}
          </h1>
          <p className="text-sm text-[#A7B0BE]">
            Here&apos;s what matters most for your career today.
          </p>
        </div>

        {/* Target Career Switcher */}
        <div className="space-y-2 lg:text-right">
          <p className="text-xs font-medium uppercase tracking-wider text-[#A7B0BE]">
            Target Career
          </p>
          <p className="text-lg font-bold text-[#00A6D6]">
            {state.profile.targetRoleTitle}
          </p>
          <div className="flex flex-wrap lg:justify-end gap-1.5 pt-1">
            {AVAILABLE_TARGET_ROLES.slice(0, 4).map((role) => (
              <button
                key={role.id}
                type="button"
                aria-pressed={role.title === state.profile.targetRoleTitle}
                onClick={() => switchTargetRole(role.id)}
                className={cn(
                  "rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A6D6]",
                  role.title === state.profile.targetRoleTitle
                    ? "border-[#00A6D6] bg-[#007BA7] text-white"
                    : "border-white/10 bg-[#050505] text-[#A7B0BE] hover:border-[#007BA7] hover:text-white"
                )}
              >
                {role.title}
              </button>
            ))}
          </div>
          <p className="text-[11px] text-[#6B7280]">
            Switching updates your roadmap, skill gaps, learning queue, opportunities, and AI agent together.
          </p>
        </div>
      </motion.div>

      {/* Top Grid: CareerOS Readiness + Destination & Current Snapshot */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Readiness Score Card */}
        <Card className="lg:col-span-5 border-[#007BA7]/40 bg-[#0A0A0A]">
          <CardHeader className="pb-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#00A6D6]">
                CareerOS Readiness
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF2D75]/40 bg-[#FF2D75]/12 px-2.5 py-0.5 text-[10px] font-semibold text-[#FF4F8B]">
                Live System Signal
              </span>
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-5xl font-extrabold tracking-tight text-[#F8FAFC]">
                {readiness.overall}
              </span>
              <span className="text-lg font-semibold text-[#A7B0BE]">/100</span>
            </div>
            <Progress value={readiness.overall} className="mt-3 h-2.5" />
            <p className="mt-2 text-[11px] text-[#A7B0BE]">
              AI-assisted progress indicator derived from your connected skills, roadmap, projects, identity, applications, and interview prep.
            </p>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3 text-xs pt-2">
            {[
              { label: "Skill Progress (25%)", val: readiness.skillsScore, icon: GraduationCap, href: "/learn" },
              { label: "Roadmap Progress (15%)", val: roadmapPct, icon: GitBranch, href: "/roadmap" },
              { label: "Project Progress (20%)", val: readiness.projectsScore, icon: FolderGit2, href: "/build" },
              { label: "Identity Strength (10%)", val: readiness.identityScore, icon: UserCheck, href: "/identity" },
              { label: "Application Progress (15%)", val: readiness.applicationsScore, icon: Briefcase, href: "/applications" },
              { label: "Interview Readiness (15%)", val: readiness.interviewScore, icon: MessageSquareCheck, href: "/interview" },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-xl border border-white/[0.08] bg-[#050505] p-3 hover:border-[#007BA7]/70 transition-colors space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <item.icon className="h-3.5 w-3.5 text-[#00A6D6]" aria-hidden="true" />
                  <span className="font-bold text-[#F8FAFC]">{item.val}%</span>
                </div>
                <p className="text-[11px] text-[#A7B0BE] truncate">{item.label}</p>
                <Progress value={item.val} className="h-1" />
              </Link>
            ))}
          </CardContent>
        </Card>

        {/* Where am I + Where am I going */}
        <Card className="lg:col-span-7">
          <CardHeader className="pb-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-4 w-4 text-[#00A6D6]" />
                  Where Am I &amp; Where Am I Going?
                </CardTitle>
                <CardDescription>
                  Unified snapshot from your central Career Profile ({state.profile.degree}, {state.profile.year}).
                </CardDescription>
              </div>
              <Link href="/settings">
                <Button size="sm" variant="outline">
                  Edit Profile
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent className="space-y-4 text-xs">
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-white/[0.08] bg-[#050505] p-3.5">
                <p className="text-[#6B7280]">TARGET CAREER</p>
                <p className="mt-1 text-sm font-bold text-[#00A6D6]">
                  {state.profile.targetRoleTitle}
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-[#050505] p-3.5">
                <p className="text-[#6B7280]">CURRENT STAGE</p>
                <p className="mt-1 text-sm font-semibold text-[#F8FAFC]">
                  {readiness.stageLabel}
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-[#050505] p-3.5">
                <p className="text-[#6B7280]">TARGET COMPANIES</p>
                <p className="mt-1 text-xs font-medium text-[#A7B0BE]">
                  {state.profile.targetCompanies.join(", ")}
                </p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-white/[0.08] bg-[#050505] p-3.5 space-y-2">
                <p className="font-semibold text-[#F8FAFC]">
                  Verified Skills ({state.skills.length})
                </p>
                <div className="flex flex-wrap gap-1">
                  {state.skills.slice(0, 9).map((s) => (
                    <Badge key={s.skillId} variant="neutral" className="text-[10px]">
                      {s.name} • {s.level}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-[#050505] p-3.5 space-y-2">
                <p className="font-semibold text-[#F8FAFC]">
                  Active Projects ({state.projects.length})
                </p>
                <ul className="space-y-1 text-[#A7B0BE]">
                  {state.projects.slice(0, 3).map((p) => (
                    <li key={p.id} className="flex items-center justify-between gap-2">
                      <span className="truncate text-[#F8FAFC]">{p.name}</span>
                      <Badge variant="default" className="text-[10px] shrink-0">
                        {p.status}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#FF2D75]/35 bg-[#111111] px-4 py-3">
              <div className="flex items-center gap-2 text-[#F8FAFC]">
                <Bot className="h-4 w-4 text-[#FF4F8B] shrink-0" />
                <span>
                  Need a custom action plan for today? Connect with your AI Career Agent.
                </span>
              </div>
              <Link href="/career-agent">
                <Button size="sm" variant="rose">
                  Open Career Agent
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* NEXT BEST ACTIONS */}
      <Card className="border-white/[0.08]">
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#FF2D75]" />
                NEXT BEST ACTIONS
              </CardTitle>
              <CardDescription>
                What should I do next? Derived dynamically from your active gaps, projects, identity, and deadlines.
              </CardDescription>
            </div>
            <Link href="/career-agent">
              <Button size="sm" variant="ghost">
                Ask Agent for More
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          {nextActions.map((action) => {
            const isHigh = action.priority === "High";
            return (
              <div
                key={action.id}
                className={cn(
                  "flex flex-col justify-between gap-4 rounded-2xl border bg-[#050505] p-4 transition-colors hover:border-[#007BA7]/70",
                  isHigh ? "border-[#FF2D75]/35" : "border-white/[0.08]"
                )}
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge
                      variant={isHigh ? "rose" : "neutral"}
                      className="text-[10px]"
                    >
                      {action.priority} Priority
                    </Badge>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="inline-flex items-center gap-1 text-[#A7B0BE]">
                        <Clock className="h-3 w-3" /> {action.estimatedMinutes} min
                      </span>
                      <Badge variant="cyan" className="text-[10px]">
                        {action.expectedImpact}
                      </Badge>
                    </div>
                  </div>
                  <h3 className="text-base font-semibold text-[#F8FAFC]">
                    {action.title}
                  </h3>
                  <p className="text-xs text-[#A7B0BE] leading-relaxed">
                    <span className="text-[#F8FAFC] font-medium">Why it matters: </span>
                    {action.description}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <Button size="sm" onClick={() => handleExecuteAction(action)}>
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {action.actionLabel}
                  </Button>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Live Connected Career Graph */}
      <CareerGraph compact />
    </div>
  );
}
