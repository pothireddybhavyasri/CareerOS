"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Briefcase,
  CheckCircle2,
  Compass,
  FolderGit2,
  GitBranch,
  GraduationCap,
  Layers,
  MessageSquareCode,
  Sparkles,
  Target,
  UserCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils/cn";

const ROLE_PREVIEW_DATA = {
  swe: {
    label: "Software Engineer",
    readiness: 68,
    match: 92,
    gap: "System Design & Binary Trees",
    nextAction: "Complete Binary Trees — 75 min",
    projectHint: "Add Redis caching & tests to CloudCost Guardian",
    opportunity: "Software Engineer Intern (87% match)",
  },
  ai: {
    label: "AI Engineer",
    readiness: 61,
    match: 84,
    gap: "PyTorch, Vector DBs & LLM Evals",
    nextAction: "Build RAG Evaluation Pipeline — 90 min",
    projectHint: "Add LLM cost-anomaly detection to CloudCost Guardian",
    opportunity: "Applied AI Engineering Intern (82% match)",
  },
} as const;

export function HeroSystemPreview() {
  const [selectedRole, setSelectedRole] = React.useState<"swe" | "ai">("swe");
  const data = ROLE_PREVIEW_DATA[selectedRole];

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="relative rounded-3xl border border-slate-800/90 bg-[#090e1f]/95 p-5 sm:p-6 shadow-2xl shadow-indigo-950/30"
    >
      {/* Top command bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/20 text-cyan-300">
            <Layers className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold text-white">Connected Career State</p>
            <p className="text-[11px] text-slate-400">
              Switch target role to see the entire OS adapt
            </p>
          </div>
        </div>
        <div
          className="inline-flex rounded-xl border border-slate-800 bg-[#050814] p-1"
          role="group"
          aria-label="Target role preview toggle"
        >
          <button
            type="button"
            onClick={() => setSelectedRole("swe")}
            className={cn(
              "rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer",
              selectedRole === "swe"
                ? "bg-indigo-500/25 text-white border border-indigo-500/40"
                : "text-slate-400 hover:text-slate-200"
            )}
          >
            Software Engineer
          </button>
          <button
            type="button"
            onClick={() => setSelectedRole("ai")}
            className={cn(
              "rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer",
              selectedRole === "ai"
                ? "bg-violet-500/25 text-white border border-violet-500/40"
                : "text-slate-400 hover:text-slate-200"
            )}
          >
            AI Engineer
          </button>
        </div>
      </div>

      {/* Connected node visualization */}
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-800/80 bg-[#060a17] p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">CAREEROS READINESS</span>
            <Badge variant="cyan" className="text-[10px]">
              AI-assisted progress indicator
            </Badge>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold tracking-tight text-white">
              {data.readiness}%
            </span>
            <span className="text-xs text-slate-400">for {data.label}</span>
          </div>
          <Progress value={data.readiness} />
          <p className="text-xs text-slate-400">
            Role match: <span className="text-cyan-300 font-medium">{data.match}%</span> • Priority gap:{" "}
            <span className="text-slate-200">{data.gap}</span>
          </p>
        </div>

        <div className="rounded-2xl border border-indigo-500/25 bg-[#0b1228] p-4 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-indigo-300">NEXT BEST ACTION</span>
            <Sparkles className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
          </div>
          <p className="text-sm font-semibold text-white">{data.nextAction}</p>
          <p className="text-xs text-slate-400">{data.projectHint}</p>
          <div className="pt-1 flex items-center justify-between text-xs">
            <span className="text-emerald-300 font-medium">{data.opportunity}</span>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1 text-cyan-300 hover:text-cyan-200 font-medium"
            >
              Open OS <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>

      {/* Connected module strip */}
      <div className="mt-4 grid grid-cols-4 gap-2 text-center">
        {[
          { label: "Profile", icon: UserCheck },
          { label: "Roadmap", icon: GitBranch },
          { label: "Projects", icon: FolderGit2 },
          { label: "Agent", icon: Bot },
        ].map((item) => (
          <div
            key={item.label}
            className="flex flex-col items-center gap-1 rounded-xl border border-slate-800/70 bg-[#060a17]/80 py-2.5 px-2"
          >
            <item.icon className="h-4 w-4 text-indigo-300" aria-hidden="true" />
            <span className="text-[11px] font-medium text-slate-300">{item.label}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export function BuildingBlocksSection() {
  const blocks = [
    {
      num: "01",
      title: "Discover",
      question: "Where should I start?",
      desc: "Analyze interests, strengths, and current skills to surface realistic role fits and exact skill gaps.",
      icon: Compass,
      href: "/discover",
    },
    {
      num: "02",
      title: "Roadmap",
      question: "What's next?",
      desc: "An interactive dependency roadmap that adapts automatically whenever your target role changes.",
      icon: GitBranch,
      href: "/roadmap",
    },
    {
      num: "03",
      title: "Learn & Upskill",
      question: "What should I learn?",
      desc: "Targeted learning paths where every resource answers why you are learning it right now.",
      icon: GraduationCap,
      href: "/learn",
    },
    {
      num: "04",
      title: "Build & Showcase",
      question: "What can I create?",
      desc: "Project intelligence that scores technical depth, suggests high-impact upgrades, and writes READMEs.",
      icon: FolderGit2,
      href: "/build",
    },
    {
      num: "05",
      title: "Opportunities",
      question: "Where can I participate?",
      desc: "Internships, hackathons, and roles matched transparently by skill overlap with prep checklists.",
      icon: Target,
      href: "/opportunities",
    },
    {
      num: "06",
      title: "Professional Identity",
      question: "How do I present myself?",
      desc: "Unified resume, LinkedIn, GitHub, and portfolio narrative scored for Identity Strength.",
      icon: UserCheck,
      href: "/identity",
    },
    {
      num: "07",
      title: "Internships & Jobs",
      question: "How do I get selected?",
      desc: "Kanban application tracker connected to tailored interview practice and project deep-dives.",
      icon: Briefcase,
      href: "/applications",
    },
    {
      num: "08",
      title: "AI Career Agent",
      question: "Make everything connected.",
      desc: "Reads your entire live career context and returns executable action cards — not generic chat.",
      icon: Bot,
      href: "/career-agent",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {blocks.map((block) => (
        <Link key={block.num} href={block.href} className="group block">
          <Card className="h-full transition-all duration-200 hover:border-indigo-500/50 hover:bg-[#0f1630]">
            <CardContent className="p-5 flex flex-col h-full">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-cyan-400">
                  {block.num}
                </span>
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-300 group-hover:text-cyan-300 transition-colors">
                  <block.icon className="h-4 w-4" aria-hidden="true" />
                </div>
              </div>
              <h3 className="mt-4 text-base font-semibold text-white">
                {block.title}
              </h3>
              <p className="mt-0.5 text-xs font-medium text-indigo-300">
                {block.question}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-400 flex-1">
                {block.desc}
              </p>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}

export function LandingInteractiveGraph() {
  const nodes = [
    { label: "Skills", angle: -90, detail: "9 verified skills" },
    { label: "Roadmap", angle: -45, detail: "7 milestone stages" },
    { label: "Learning", angle: 0, detail: "Gap-linked paths" },
    { label: "Projects", angle: 45, detail: "3 flagship builds" },
    { label: "Opportunities", angle: 90, detail: "Skill-matched roles" },
    { label: "Applications", angle: 135, detail: "Pipeline & deadlines" },
    { label: "Interviews", angle: 180, detail: "Role & project prep" },
    { label: "Target Career", angle: -135, detail: "Software Engineer" },
  ];

  return (
    <div className="relative mx-auto flex h-[340px] w-full max-w-[460px] items-center justify-center rounded-3xl border border-slate-800/80 bg-[#070b18] p-4">
      <svg
        viewBox="0 0 400 320"
        className="h-full w-full"
        role="img"
        aria-label="CareerOS connected career graph diagram"
      >
        {nodes.map((node) => {
          const rad = (node.angle * Math.PI) / 180;
          const x = 200 + Math.cos(rad) * 125;
          const y = 160 + Math.sin(rad) * 105;
          return (
            <g key={node.label}>
              <line
                x1={200}
                y1={160}
                x2={x}
                y2={y}
                stroke="rgba(99, 102, 241, 0.35)"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              <circle cx={x} cy={y} r="5" fill="#22d3ee" />
              <rect
                x={x - 48}
                y={y - 16}
                width="96"
                height="32"
                rx="10"
                fill="#0f172a"
                stroke="rgba(148, 163, 184, 0.3)"
              />
              <text
                x={x}
                y={y + 4}
                textAnchor="middle"
                fill="#e2e8f0"
                fontSize="10"
                fontWeight="600"
              >
                {node.label}
              </text>
            </g>
          );
        })}
        <circle
          cx={200}
          cy={160}
          r="34"
          fill="#1e1b4b"
          stroke="#6366f1"
          strokeWidth="2"
        />
        <text
          x={200}
          y={157}
          textAnchor="middle"
          fill="#ffffff"
          fontSize="11"
          fontWeight="700"
        >
          YOU
        </text>
        <text
          x={200}
          y={171}
          textAnchor="middle"
          fill="#22d3ee"
          fontSize="8.5"
          fontWeight="600"
        >
          Career Profile
        </text>
      </svg>
    </div>
  );
}

export function LandingAgentCardPreview() {
  return (
    <Card className="border-indigo-500/30 bg-[#090f24]">
      <CardContent className="p-5 sm:p-6 space-y-4">
        <div className="flex items-start gap-3 rounded-xl border border-slate-800 bg-[#050814] p-3.5">
          <MessageSquareCode className="h-4 w-4 text-cyan-300 mt-0.5 shrink-0" />
          <p className="text-sm text-slate-200">
            &ldquo;I have three hours today. What should I do?&rdquo;
          </p>
        </div>
        <div className="space-y-2.5">
          {[
            {
              step: "1. Complete Binary Trees",
              time: "75 minutes",
              why: "High-priority DSA roadmap milestone",
              btn: "START TASK",
            },
            {
              step: "2. Build REST API endpoint",
              time: "60 minutes",
              why: "Strengthens backend depth on Student Task Manager",
              btn: "BUILD PROJECT",
            },
            {
              step: "3. Improve resume project bullets",
              time: "30 minutes",
              why: "Boosts Identity Strength before internship applications",
              btn: "IMPROVE",
            },
            {
              step: "4. Apply to two matching internships",
              time: "15 minutes",
              why: "2 demo roles above 80% skill match have upcoming deadlines",
              btn: "APPLY",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800/80 bg-[#0d142a] px-4 py-3"
            >
              <div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-indigo-400" aria-hidden="true" />
                  <p className="text-sm font-medium text-white">{item.step}</p>
                  <Badge variant="neutral" className="text-[10px]">
                    {item.time}
                  </Badge>
                </div>
                <p className="mt-0.5 pl-6 text-xs text-slate-400">{item.why}</p>
              </div>
              <Link href="/career-agent">
                <Button size="sm" variant="cyan">
                  {item.btn}
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
