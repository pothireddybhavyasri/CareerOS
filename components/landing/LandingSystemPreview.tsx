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
    readiness: 82,
    match: 92,
    gap: "Binary Trees & System Design",
    nextAction: "Complete Binary Trees — 75 min",
    projectHint: "Add Redis caching & tests to CloudCost Guardian",
    opportunity: "Software Engineer Intern (87% match)",
  },
  ai: {
    label: "AI Engineer",
    readiness: 71,
    match: 84,
    gap: "PyTorch, Vector DBs & LLM Evals",
    nextAction: "Build RAG Evaluation Pipeline — 90 min",
    projectHint: "Add LLM cost-anomaly explainer to CloudCost Guardian",
    opportunity: "Applied AI Engineering Intern (82% match)",
  },
} as const;

export function HeroSystemPreview() {
  const [selectedRole, setSelectedRole] = React.useState<"swe" | "ai">("swe");
  const data = ROLE_PREVIEW_DATA[selectedRole];

  const middleNodes = [
    { label: "Skills", important: false },
    { label: "Learning", important: false },
    { label: "Projects", important: true },
    { label: "Opportunities", important: false },
    { label: "Applications", important: false },
    { label: "Interviews", important: true },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative rounded-3xl border border-white/10 bg-[#0A0A0A] p-5 sm:p-6 shadow-2xl"
    >
      {/* Top command bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
        <div>
          <p className="text-xs font-semibold text-[#F8FAFC]">
            Connected Career Intelligence
          </p>
          <p className="text-[11px] text-[#A7B0BE]">
            Switch target role to watch every layer adapt
          </p>
        </div>
        <div
          className="inline-flex rounded-xl border border-white/10 bg-[#050505] p-1"
          role="group"
          aria-label="Target role preview toggle"
        >
          <button
            type="button"
            onClick={() => setSelectedRole("swe")}
            className={cn(
              "rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer",
              selectedRole === "swe"
                ? "bg-[#007BA7] text-white"
                : "text-[#A7B0BE] hover:text-white"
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
                ? "bg-[#007BA7] text-white"
                : "text-[#A7B0BE] hover:text-white"
            )}
          >
            AI Engineer
          </button>
        </div>
      </div>

      {/* Abstract Hero Career Flow: YOU -> 6 Modules -> TARGET CAREER */}
      <div className="mt-5 rounded-2xl border border-white/[0.08] bg-[#050505] p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#007BA7]/60 bg-[#007BA7]/15 px-3 py-1 text-xs font-semibold text-white">
            <span className="h-2 w-2 rounded-full bg-[#00A6D6]" />
            YOU • Student Profile
          </div>
          <span className="text-[11px] text-[#A7B0BE]">Everything connected</span>
        </div>

        <div className="flex justify-center">
          <div className="h-4 w-px bg-[#007BA7]/60" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {middleNodes.map((n) => (
            <div
              key={n.label}
              className={cn(
                "rounded-xl border px-2.5 py-2 text-center text-xs font-medium",
                n.important
                  ? "border-[#FF2D75]/45 bg-[#FF2D75]/10 text-[#F8FAFC]"
                  : "border-[#007BA7]/35 bg-[#0A0A0A] text-[#A7B0BE]"
              )}
            >
              {n.label}
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <div className="h-4 w-px bg-[#007BA7]/60" />
        </div>

        <div className="flex items-center justify-between rounded-xl border border-[#FF2D75]/45 bg-[#111111] px-3.5 py-2.5">
          <span className="text-xs font-bold tracking-wide text-white uppercase">
            TARGET CAREER: {data.label}
          </span>
          <Badge variant="rose" className="text-[10px]">
            {data.match}% match
          </Badge>
        </div>
      </div>

      {/* Live Output Strip */}
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/[0.08] bg-[#050505] p-3.5 space-y-2">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-[#A7B0BE] font-medium">READINESS (DEMO)</span>
            <span className="font-bold text-[#00A6D6]">{data.readiness}/100</span>
          </div>
          <Progress value={data.readiness} />
          <p className="text-[11px] text-[#6B7280]">
            AI-assisted readiness indicator
          </p>
        </div>

        <div className="rounded-2xl border border-[#007BA7]/35 bg-[#111111] p-3.5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#FF4F8B]">
              Next Best Action
            </span>
            <Sparkles className="h-3.5 w-3.5 text-[#FF2D75]" aria-hidden="true" />
          </div>
          <p className="text-xs font-semibold text-white">{data.nextAction}</p>
          <p className="text-[11px] text-[#A7B0BE] truncate">{data.projectHint}</p>
        </div>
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
      highlight: false,
    },
    {
      num: "02",
      title: "Roadmap",
      question: "What's next?",
      desc: "An interactive strategic career path that adapts automatically whenever your target role changes.",
      icon: GitBranch,
      href: "/roadmap",
      highlight: false,
    },
    {
      num: "03",
      title: "Learn & Upskill",
      question: "What should I learn?",
      desc: "Targeted learning paths where every resource answers why you are learning it right now.",
      icon: GraduationCap,
      href: "/learn",
      highlight: false,
    },
    {
      num: "04",
      title: "Build & Showcase",
      question: "What can I create?",
      desc: "Project intelligence that scores technical depth, suggests high-impact upgrades, and writes READMEs.",
      icon: FolderGit2,
      href: "/build",
      highlight: false,
    },
    {
      num: "05",
      title: "Opportunities",
      question: "Where can I participate?",
      desc: "Internships, hackathons, and roles matched transparently by skill overlap with prep checklists.",
      icon: Target,
      href: "/opportunities",
      highlight: false,
    },
    {
      num: "06",
      title: "Professional Identity",
      question: "How do I present myself?",
      desc: "Unified resume, LinkedIn, GitHub, and portfolio narrative scored for Identity Strength.",
      icon: UserCheck,
      href: "/identity",
      highlight: false,
    },
    {
      num: "07",
      title: "Internships & Jobs",
      question: "How do I get selected?",
      desc: "Kanban application tracker connected to tailored interview practice and project deep-dives.",
      icon: Briefcase,
      href: "/applications",
      highlight: false,
    },
    {
      num: "08",
      title: "AI Career Agent",
      question: "Make everything connected.",
      desc: "Reads your entire live career context and returns executable action cards — not generic chat.",
      icon: Bot,
      href: "/career-agent",
      highlight: true,
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {blocks.map((block) => (
        <Link key={block.num} href={block.href} className="group block">
          <Card
            className={cn(
              "h-full transition-all duration-200 hover:border-[#007BA7]/70 hover:bg-[#111111]",
              block.highlight && "border-[#FF2D75]/35"
            )}
          >
            <CardContent className="p-5 flex flex-col h-full">
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    "font-mono text-xs font-semibold",
                    block.highlight ? "text-[#FF4F8B]" : "text-[#00A6D6]"
                  )}
                >
                  {block.num}
                </span>
                <div
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-lg border",
                    block.highlight
                      ? "border-[#FF2D75]/40 bg-[#FF2D75]/12 text-[#FF4F8B]"
                      : "border-white/10 bg-[#111111] text-[#00A6D6]"
                  )}
                >
                  <block.icon className="h-4 w-4" aria-hidden="true" />
                </div>
              </div>
              <h3 className="mt-4 text-base font-semibold text-[#F8FAFC]">
                {block.title}
              </h3>
              <p className="mt-0.5 text-xs font-medium text-[#00A6D6]">
                {block.question}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-[#A7B0BE] flex-1">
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
    { label: "Skills", angle: -90, highlight: false },
    { label: "Roadmap", angle: -45, highlight: false },
    { label: "Learning", angle: 0, highlight: false },
    { label: "Projects", angle: 45, highlight: false },
    { label: "Opportunities", angle: 90, highlight: false },
    { label: "Applications", angle: 135, highlight: false },
    { label: "Interviews", angle: 180, highlight: true },
    { label: "Target Career", angle: -135, highlight: true },
  ];

  return (
    <div className="relative mx-auto flex h-[340px] w-full max-w-[460px] items-center justify-center rounded-3xl border border-white/[0.08] bg-[#050505] p-4">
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
                stroke={node.highlight ? "rgba(255, 45, 117, 0.55)" : "rgba(0, 123, 167, 0.45)"}
                strokeWidth="1.5"
              />
              <rect
                x={x - 48}
                y={y - 16}
                width="96"
                height="32"
                rx="10"
                fill="#0A0A0A"
                stroke={node.highlight ? "#FF2D75" : "#007BA7"}
                strokeWidth="1.2"
              />
              <text
                x={x}
                y={y + 4}
                textAnchor="middle"
                fill="#F8FAFC"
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
          fill="#0A0A0A"
          stroke="#00A6D6"
          strokeWidth="2"
        />
        <text
          x={200}
          y={157}
          textAnchor="middle"
          fill="#F8FAFC"
          fontSize="11"
          fontWeight="700"
        >
          YOU
        </text>
        <text
          x={200}
          y={171}
          textAnchor="middle"
          fill="#FF4F8B"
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
    <Card className="border-white/[0.08] bg-[#0A0A0A]">
      <CardContent className="p-5 sm:p-6 space-y-4">
        <div className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-[#050505] p-3.5">
          <MessageSquareCode className="h-4 w-4 text-[#FF4F8B] mt-0.5 shrink-0" />
          <p className="text-sm text-[#F8FAFC]">
            &ldquo;I have three hours today. What should I do?&rdquo;
          </p>
        </div>
        <div className="space-y-2.5">
          {[
            {
              step: "1. Complete Binary Trees",
              time: "75 min",
              why: "High-priority DSA milestone on your Software Engineer roadmap",
              btn: "Start Task",
              high: true,
            },
            {
              step: "2. Build REST API endpoint",
              time: "60 min",
              why: "Strengthens backend depth on Student Task Manager",
              btn: "Build Project",
              high: false,
            },
            {
              step: "3. Improve resume project bullets",
              time: "30 min",
              why: "Boosts Identity Strength before internship applications",
              btn: "Improve",
              high: false,
            },
            {
              step: "4. Apply to two matching internships",
              time: "15 min",
              why: "2 demo roles above 80% skill match have upcoming deadlines",
              btn: "Apply",
              high: false,
            },
          ].map((item) => (
            <div
              key={item.step}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#111111] px-4 py-3"
            >
              <div>
                <div className="flex items-center gap-2">
                  <CheckCircle2
                    className={cn(
                      "h-4 w-4",
                      item.high ? "text-[#FF2D75]" : "text-[#00A6D6]"
                    )}
                    aria-hidden="true"
                  />
                  <p className="text-sm font-medium text-[#F8FAFC]">{item.step}</p>
                  <Badge variant={item.high ? "rose" : "neutral"} className="text-[10px]">
                    {item.time}
                  </Badge>
                </div>
                <p className="mt-0.5 pl-6 text-xs text-[#A7B0BE]">{item.why}</p>
              </div>
              <Link href="/career-agent">
                <Button size="sm" variant={item.high ? "primary" : "secondary"}>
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
