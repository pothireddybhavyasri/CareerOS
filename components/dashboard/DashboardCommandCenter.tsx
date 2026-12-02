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
      {/* Greeting + Core 3 Questions */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28 }}
        className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 rounded-3xl border border-indigo-500/25 bg-gradient-to-r from-[#0a1024] via-[#0d1430] to-[#090e1f] p-6"
      >
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="cyan">CareerOS Command Center</Badge>
            <Badge variant="neutral">{readiness.stageLabel}</Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            Good morning, {firstName} 👋
          </h1>
          <p className="text-sm text-slate-300">
            Your career journey is moving forward.
          </p>
        </div>

        {/* Instant Target Role Switcher */}
        <div className="space-y-2 lg:text-right">
          <p className="text-xs font-medium text-slate-400">
            Where am I going? (Switch role to adapt entire OS)
          </p>
          <div className="flex flex-wrap lg:justify-end gap-1.5">
            {AVAILABLE_TARGET_ROLES.slice(0, 4).map((role) => (
              <button
                key={role.id}
                type="button"
                onClick={() => switchTargetRole(role.id)}
                className={cn(
                  "rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                  role.title === state.profile.targetRoleTitle
                    ? "border-cyan-400 bg-cyan-500/20 text-white"
                    : "border-slate-700/80 bg-[#070b18] text-slate-300 hover:border-indigo-400 hover:text-white"
                )}
              >
                {role.title}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Top Grid: Where am I? (Readiness) + Where am I going? (Destination) */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Readiness Score Card */}
        <Card className="lg:col-span-5 border-indigo-500/30 bg-[#0a1126]">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-indigo-300">
                CAREEROS READINESS
              </span>
              <Badge variant="cyan">{readiness.indicatorNote}</Badge>
            </div>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="text-5xl font-extrabold tracking-tight text-white">
                {readiness.overall}%
              </span>
              <span className="text-xs text-slate-400">
                for {state.profile.targetRoleTitle}
              </span>
            </div>
            <Progress value={readiness.overall} className="mt-3 h-2.5" />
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
                className="rounded-xl border border-slate-800/90 bg-[#070b18] p-3 hover:border-indigo-500/45 transition-colors space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <item.icon className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                  <span className="font-bold text-white">{item.val}%</span>
                </div>
                <p className="text-[11px] text-slate-400 truncate">{item.label}</p>
                <Progress value={item.val} className="h-1" />
              </Link>
            ))}
          </CardContent>
        </Card>

        {/* Where am I going + Target Overview */}
        <Card className="lg:col-span-7">
          <CardHeader className="pb-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-4 w-4 text-cyan-300" />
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
              <div className="rounded-xl border border-slate-800 bg-[#070b18] p-3.5">
                <p className="text-slate-400">Target Role</p>
                <p className="mt-1 text-sm font-bold text-cyan-300">
                  {state.profile.targetRoleTitle}
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-[#070b18] p-3.5">
                <p className="text-slate-400">Current Stage</p>
                <p className="mt-1 text-sm font-semibold text-white">
                  {readiness.stageLabel}
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-[#070b18] p-3.5">
                <p className="text-slate-400">Target Companies</p>
                <p className="mt-1 text-xs font-medium text-slate-200">
                  {state.profile.targetCompanies.join(", ")}
                </p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-800 bg-[#070b18] p-3.5 space-y-2">
                <p className="font-semibold text-white">Verified Skills ({state.skills.length})</p>
                <div className="flex flex-wrap gap-1">
                  {state.skills.slice(0, 9).map((s) => (
                    <Badge key={s.skillId} variant="neutral" className="text-[10px]">
                      {s.name} • {s.level}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="rounded-xl border border-slate-800 bg-[#070b18] p-3.5 space-y-2">
                <p className="font-semibold text-white">Active Projects ({state.projects.length})</p>
                <ul className="space-y-1 text-slate-300">
                  {state.projects.slice(0, 3).map((p) => (
                    <li key={p.id} className="flex items-center justify-between">
                      <span className="truncate">{p.name}</span>
                      <Badge variant="violet" className="text-[10px]">
                        {p.status}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-indigo-500/25 bg-[#0b1228] px-4 py-3">
              <div className="flex items-center gap-2 text-slate-200">
                <Bot className="h-4 w-4 text-cyan-300 shrink-0" />
                <span>
                  Need a custom plan for today or this week? Ask your AI Career Agent.
                </span>
              </div>
              <Link href="/career-agent">
                <Button size="sm" variant="cyan">
                  Open Career Agent
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Prominent Section: Next Best Actions */}
      <Card className="border-indigo-500/30">
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-cyan-300" />
                What Should I Do Next? — Next Best Actions
              </CardTitle>
              <CardDescription>
                Derived dynamically from your current gaps, active projects, identity score, and pipeline deadlines.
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
          {nextActions.map((action) => (
            <div
              key={action.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800 bg-[#070b18] p-4 hover:border-indigo-500/45 transition-colors"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge
                    variant={action.priority === "High" ? "danger" : "warning"}
                    className="text-[10px]"
                  >
                    Priority: {action.priority}
                  </Badge>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="inline-flex items-center gap-1 text-slate-400">
                      <Clock className="h-3 w-3" /> {action.estimatedMinutes} min
                    </span>
                    <Badge variant="success" className="text-[10px]">
                      {action.expectedImpact}
                    </Badge>
                  </div>
                </div>
                <h3 className="text-base font-semibold text-white">
                  {action.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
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
          ))}
        </CardContent>
      </Card>

      {/* Live Connected Career Graph */}
      <CareerGraph compact />
    </div>
  );
}
