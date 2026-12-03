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
import { evaluateRoleMatch, findRoleByIdOrTitle } from "@/lib/engine/skill-matching";

interface GraphNodeMeta {
  id: string;
  label: string;
  metric: string;
  detail: string;
  route: string;
  isHighlight: boolean;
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
    const role = findRoleByIdOrTitle(state.profile.targetRoleId);
    const gapCount = evaluateRoleMatch(state.profile, state.skills, role).gaps.filter(
      (g) => g.status !== "met"
    ).length;

    return [
      {
        id: "target",
        label: "Target Career",
        metric: state.profile.targetRoleTitle,
        detail: `Target companies: ${state.profile.targetCompanies.slice(0, 3).join(", ")}`,
        route: "/discover",
        isHighlight: true,
      },
      {
        id: "skills",
        label: "Skills",
        metric: `${state.skills.length} tracked • ${gapCount} gaps`,
        detail: state.skills
          .slice(0, 4)
          .map((s) => `${s.name} (${s.level})`)
          .join(" • "),
        route: "/learn",
        isHighlight: gapCount > 0,
      },
      {
        id: "roadmap",
        label: "Roadmap",
        metric: `${completedRoadmap}/${state.roadmapNodes.length} done`,
        detail: `Active roadmap aligned to ${state.profile.targetRoleTitle}`,
        route: "/roadmap",
        isHighlight: false,
      },
      {
        id: "learning",
        label: "Learning",
        metric: `${activeLearning} active paths`,
        detail: "Gap-linked courses & documentation with logged hours",
        route: "/learn",
        isHighlight: false,
      },
      {
        id: "projects",
        label: "Projects",
        metric: `${state.projects.length} builds`,
        detail: state.projects.map((p) => p.name).slice(0, 3).join(", "),
        route: "/build",
        isHighlight: false,
      },
      {
        id: "identity",
        label: "Identity",
        metric: `${state.profile.certifications.length + state.profile.achievements.length} credentials`,
        detail: state.profile.headline || "Professional identity studio",
        route: "/identity",
        isHighlight: false,
      },
      {
        id: "opportunities",
        label: "Opportunities",
        metric: `${OPPORTUNITIES_CATALOG.length} demo roles`,
        detail: `${state.bookmarkedOpportunityIds.length} bookmarked matches`,
        route: "/opportunities",
        isHighlight: false,
      },
      {
        id: "applications",
        label: "Applications",
        metric: `${state.applications.length} tracked`,
        detail: `${state.applications.filter((a) => a.status === "Interview").length} in Interview stage`,
        route: "/applications",
        isHighlight: false,
      },
      {
        id: "interviews",
        label: "Interviews",
        metric: avgInterview > 0 ? `${avgInterview}% avg` : "Ready to start",
        detail: `${state.interviewAttempts.length} evaluated practice sessions`,
        route: "/interview",
        isHighlight: false,
      },
    ];
  }, [state]);

  const activeNode = nodes.find((n) => n.id === activeId) ?? nodes[0];

  const cx = 260;
  const cy = 185;
  const rx = 182;
  const ry = 132;

  return (
    <Card className="border-white/[0.08] bg-[#0A0A0A]">
      <CardHeader className="pb-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <CardTitle className="flex items-center gap-2 text-base">
              <Network className="h-4 w-4 text-[#00A6D6]" />
              Career Graph
            </CardTitle>
            <CardDescription>
              Cerulean nodes represent connected systems; Neon Rose marks your active target, gaps, and selection.
            </CardDescription>
          </div>
          <Badge variant="cyan">Live State Sync</Badge>
        </div>
      </CardHeader>

      <CardContent className="grid gap-5 lg:grid-cols-12 items-center">
        <div className={compact ? "lg:col-span-7" : "lg:col-span-8"}>
          <div className="rounded-2xl border border-white/[0.08] bg-[#050505] p-2 overflow-hidden">
            <svg
              viewBox="0 0 520 370"
              className="w-full h-auto max-h-[340px]"
              role="img"
              aria-label="Interactive CareerOS graph connecting YOU to 9 career modules"
            >
              <ellipse
                cx={cx}
                cy={cy}
                rx={rx}
                ry={ry}
                fill="none"
                stroke="rgba(0, 123, 167, 0.22)"
                strokeDasharray="3 5"
              />

              {nodes.map((node, index) => {
                const angle = (index / nodes.length) * Math.PI * 2 - Math.PI / 2;
                const x = cx + Math.cos(angle) * rx;
                const y = cy + Math.sin(angle) * ry;
                const isSelected = node.id === activeNode.id;
                const strokeColor = isSelected
                  ? "#FF2D75"
                  : node.isHighlight
                  ? "#FF4F8B"
                  : "#007BA7";
                const dotColor = isSelected || node.isHighlight ? "#FF2D75" : "#00A6D6";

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
                    aria-pressed={isSelected}
                    aria-label={`Inspect ${node.label}: ${node.metric}`}
                    className="cursor-pointer focus:outline-none"
                  >
                    <line
                      x1={cx}
                      y1={cy}
                      x2={x}
                      y2={y}
                      stroke={isSelected ? "#FF2D75" : "rgba(0, 123, 167, 0.45)"}
                      strokeWidth={isSelected ? 2 : 1.2}
                    />
                    <rect
                      x={x - 56}
                      y={y - 20}
                      width="112"
                      height="40"
                      rx="12"
                      fill={isSelected ? "#111111" : "#0A0A0A"}
                      stroke={strokeColor}
                      strokeWidth={isSelected ? 1.8 : 1}
                    />
                    <circle cx={x - 42} cy={y} r="3.8" fill={dotColor} />
                    <text
                      x={x - 32}
                      y={y - 2}
                      fill="#F8FAFC"
                      fontSize="10"
                      fontWeight="700"
                    >
                      {node.label}
                    </text>
                    <text x={x - 32} y={y + 11} fill="#A7B0BE" fontSize="8.5">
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
                  fill="#0A0A0A"
                  stroke="#00A6D6"
                  strokeWidth="2.5"
                />
                <text
                  x={cx}
                  y={cy - 5}
                  textAnchor="middle"
                  fill="#F8FAFC"
                  fontSize="12"
                  fontWeight="800"
                >
                  YOU
                </text>
                <text
                  x={cx}
                  y={cy + 10}
                  textAnchor="middle"
                  fill="#00A6D6"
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
          <div className="rounded-2xl border border-[#FF2D75]/40 bg-[#050505] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#FF2D75]" />
              <Badge variant="rose">Selected Node</Badge>
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#F8FAFC]">{activeNode.label}</h3>
              <p className="mt-0.5 text-sm font-semibold text-[#00A6D6]">
                {activeNode.metric}
              </p>
            </div>
            <p className="text-xs text-[#A7B0BE] leading-relaxed">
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
