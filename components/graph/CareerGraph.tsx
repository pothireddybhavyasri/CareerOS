"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Network } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { OPPORTUNITIES_CATALOG } from "@/data/opportunities";
import { useCareerOS } from "@/lib/context/CareerOSContext";

interface GraphNodeMeta {
  id: string;
  label: string;
  metric: string;
  detail: string;
  route: string;
  color: string;
}

export function CareerGraph({ compact = false }: { compact?: boolean }) {
  const { state } = useCareerOS();
  const [activeId, setActiveId] = React.useState<string>("target");

  const nodes: GraphNodeMeta[] = React.useMemo(() => {
    const completedRoadmap = state.roadmapNodes.filter(
      (n) => n.status === "completed"
    ).length;
    const activeLearning = state.learningProgress.filter(
      (l) => l.status !== "not_started"
    ).length;
    const avgInterview =
      state.interviewAttempts.length > 0
        ? Math.round(
            state.interviewAttempts.reduce(
              (acc, a) => acc + a.evaluation.score,
              0
            ) / state.interviewAttempts.length
          )
        : 0;

    return [
      {
        id: "target",
        label: "Target Career",
        metric: state.profile.targetRoleTitle,
        detail: `Target companies: ${state.profile.targetCompanies.slice(0, 3).join(", ")}`,
        route: "/discover",
        color: "#22d3ee",
      },
      {
        id: "skills",
        label: "Skills",
        metric: `${state.skills.length} tracked`,
        detail: state.skills
          .slice(0, 4)
          .map((s) => `${s.name} (${s.level})`)
          .join(" • "),
        route: "/learn",
        color: "#6366f1",
      },
      {
        id: "roadmap",
        label: "Roadmap",
        metric: `${completedRoadmap}/${state.roadmapNodes.length} done`,
        detail: `Active roadmap aligned to ${state.profile.targetRoleTitle}`,
        route: "/roadmap",
        color: "#8b5cf6",
      },
      {
        id: "learning",
        label: "Learning",
        metric: `${activeLearning} active paths`,
        detail: "Gap-linked courses & documentation with logged hours",
        route: "/learn",
        color: "#38bdf8",
      },
      {
        id: "projects",
        label: "Projects",
        metric: `${state.projects.length} builds`,
        detail: state.projects.map((p) => p.name).slice(0, 3).join(", "),
        route: "/build",
        color: "#a78bfa",
      },
      {
        id: "certs",
        label: "Certifications",
        metric: `${state.profile.certifications.length + state.profile.achievements.length} credentials`,
        detail: state.profile.certifications[0] ?? "Add credentials in Identity",
        route: "/identity",
        color: "#34d399",
      },
      {
        id: "opportunities",
        label: "Opportunities",
        metric: `${OPPORTUNITIES_CATALOG.length} demo roles`,
        detail: `${state.bookmarkedOpportunityIds.length} bookmarked matches`,
        route: "/opportunities",
        color: "#10b981",
      },
      {
        id: "applications",
        label: "Applications",
        metric: `${state.applications.length} tracked`,
        detail: `${state.applications.filter((a) => a.status === "Interview").length} in Interview stage`,
        route: "/applications",
        color: "#f59e0b",
      },
      {
        id: "interviews",
        label: "Interviews",
        metric: avgInterview > 0 ? `${avgInterview}% avg` : "Ready to start",
        detail: `${state.interviewAttempts.length} evaluated practice sessions`,
        route: "/interview",
        color: "#f472b6",
      },
    ];
  }, [state]);

  const activeNode = nodes.find((n) => n.id === activeId) ?? nodes[0];

  const cx = 260;
  const cy = 185;
  const rx = 182;
  const ry = 132;

  return (
    <Card className="border-indigo-500/25 bg-[#080d1f]">
      <CardHeader className="pb-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <CardTitle className="flex items-center gap-2 text-base">
              <Network className="h-4 w-4 text-cyan-300" />
              Live Career Graph
            </CardTitle>
            <CardDescription>
              Click any node to inspect how your central Career Profile connects all modules in real time.
            </CardDescription>
          </div>
          <Badge variant="cyan">Live State Sync</Badge>
        </div>
      </CardHeader>

      <CardContent className="grid gap-5 lg:grid-cols-12 items-center">
        <div className={compact ? "lg:col-span-7" : "lg:col-span-8"}>
          <div className="rounded-2xl border border-slate-800/80 bg-[#050814] p-2 overflow-hidden">
            <svg
              viewBox="0 0 520 370"
              className="w-full h-auto max-h-[340px]"
              role="img"
              aria-label="Interactive CareerOS graph connecting YOU to 9 career modules"
            >
              {/* Connection rings */}
              <ellipse
                cx={cx}
                cy={cy}
                rx={rx}
                ry={ry}
                fill="none"
                stroke="rgba(99, 102, 241, 0.14)"
                strokeDasharray="3 5"
              />

              {/* Spokes & Outer Nodes */}
              {nodes.map((node, index) => {
                const angle = ((index / nodes.length) * Math.PI * 2) - Math.PI / 2;
                const x = cx + Math.cos(angle) * rx;
                const y = cy + Math.sin(angle) * ry;
                const isActive = node.id === activeNode.id;

                return (
                  <g
                    key={node.id}
                    onClick={() => setActiveId(node.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveId(node.id);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`Inspect ${node.label}: ${node.metric}`}
                    className="cursor-pointer focus:outline-none"
                  >
                    <line
                      x1={cx}
                      y1={cy}
                      x2={x}
                      y2={y}
                      stroke={isActive ? node.color : "rgba(148, 163, 184, 0.25)"}
                      strokeWidth={isActive ? 2.2 : 1.2}
                    />
                    <rect
                      x={x - 56}
                      y={y - 20}
                      width="112"
                      height="40"
                      rx="12"
                      fill={isActive ? "#131c3a" : "#0b1020"}
                      stroke={isActive ? node.color : "rgba(148, 163, 184, 0.28)"}
                      strokeWidth={isActive ? 1.8 : 1}
                    />
                    <circle cx={x - 42} cy={y} r="4" fill={node.color} />
                    <text
                      x={x - 32}
                      y={y - 2}
                      fill="#f8fafc"
                      fontSize="10"
                      fontWeight="700"
                    >
                      {node.label}
                    </text>
                    <text
                      x={x - 32}
                      y={y + 11}
                      fill="#94a3b8"
                      fontSize="8.5"
                    >
                      {node.metric.length > 16
                        ? `${node.metric.slice(0, 15)}…`
                        : node.metric}
                    </text>
                  </g>
                );
              })}

              {/* Center YOU Node */}
              <motion.g
                initial={{ scale: 0.96 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                <circle
                  cx={cx}
                  cy={cy}
                  r="42"
                  fill="#17153b"
                  stroke="#6366f1"
                  strokeWidth="2.5"
                />
                <text
                  x={cx}
                  y={cy - 5}
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="12"
                  fontWeight="800"
                >
                  YOU
                </text>
                <text
                  x={cx}
                  y={cy + 10}
                  textAnchor="middle"
                  fill="#22d3ee"
                  fontSize="8.5"
                  fontWeight="600"
                >
                  {state.profile.name.split(" ")[0]}
                </text>
              </motion.g>
            </svg>
          </div>
        </div>

        {/* Selected Node Details */}
        <div className={compact ? "lg:col-span-5" : "lg:col-span-4"}>
          <div className="rounded-2xl border border-slate-800 bg-[#070b18] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span
                className="inline-block h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: activeNode.color }}
              />
              <Badge variant="neutral">Connected Node</Badge>
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">{activeNode.label}</h3>
              <p className="mt-0.5 text-sm font-semibold text-cyan-300">
                {activeNode.metric}
              </p>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {activeNode.detail}
            </p>
            <div className="pt-2">
              <Link href={activeNode.route}>
                <Button size="sm" className="w-full">
                  Open {activeNode.label}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
