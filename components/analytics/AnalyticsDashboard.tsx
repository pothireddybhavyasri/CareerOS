"use client";

import * as React from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { BarChart3 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useCareerOS } from "@/lib/context/CareerOSContext";
import { matchAllOpportunities } from "@/lib/engine/opportunity-matcher";
import { computeCareerReadiness } from "@/lib/engine/readiness";

const LEVEL_NUMERIC: Record<string, number> = {
  Beginner: 35,
  Intermediate: 68,
  Advanced: 95,
};

export function AnalyticsDashboard() {
  const { state } = useCareerOS();
  const readiness = React.useMemo(() => computeCareerReadiness(state), [state]);
  const oppMatches = React.useMemo(
    () => matchAllOpportunities(state.profile, state.skills).slice(0, 6),
    [state.profile, state.skills]
  );

  const readinessTrendData = React.useMemo(() => {
    const base = state.lastReadinessTrend.slice(0, -1);
    return [...base, { label: "Live Now", score: readiness.overall, isDemo: false }];
  }, [state.lastReadinessTrend, readiness.overall]);

  const skillChartData = React.useMemo(() => {
    return state.skills.slice(0, 9).map((s) => ({
      name: s.name,
      proficiency: LEVEL_NUMERIC[s.level] ?? 50,
    }));
  }, [state.skills]);

  const projectScoreData = React.useMemo(() => {
    return state.projects.map((p) => ({
      name: p.name.length > 16 ? `${p.name.slice(0, 15)}…` : p.name,
      tech: p.analysis?.technicalDepth ?? 72,
      resume: p.analysis?.resumeValue ?? 74,
      interview: p.analysis?.interviewValue ?? 75,
    }));
  }, [state.projects]);

  const applicationFunnelData = React.useMemo(() => {
    const stages = ["Saved", "Applied", "Assessment", "Interview", "Final Round", "Offer"];
    return stages.map((stage) => ({
      stage,
      count: state.applications.filter((a) => a.status === stage).length,
    }));
  }, [state.applications]);

  const interviewScoreData = React.useMemo(() => {
    return state.interviewAttempts
      .slice()
      .reverse()
      .map((att, idx) => ({
        label: `#${idx + 1} ${att.company}`,
        score: att.evaluation.score,
      }));
  }, [state.interviewAttempts]);

  const opportunityMatchData = React.useMemo(() => {
    return oppMatches.map((m) => ({
      name: m.opportunity.organization,
      match: m.matchPercentage,
    }));
  }, [oppMatches]);

  const totalLearningHours = (
    state.learningProgress.reduce((acc, item) => acc + item.minutesLogged, 0) / 60
  ).toFixed(1);

  const completedRoadmap = state.roadmapNodes.filter(
    (n) => n.status === "completed"
  ).length;
  const roadmapPct =
    state.roadmapNodes.length > 0
      ? Math.round((completedRoadmap / state.roadmapNodes.length) * 100)
      : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge variant="cyan">Analytics</Badge>
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
            Career Analytics &amp; Progression
          </h1>
          <p className="mt-1 text-sm text-[#A7B0BE]">
            Live metrics across your skills, roadmap, learning hours, projects, applications, interviews, and opportunity alignment.
          </p>
        </div>
        <Badge variant="rose">
          AI-assisted readiness indicator • Historical baseline labeled Demo Data
        </Badge>
      </div>

      {/* KPI Strip */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Live Readiness", value: `${readiness.overall}/100`, sub: readiness.indicatorNote },
          { label: "Roadmap Completion", value: `${roadmapPct}%`, sub: `${completedRoadmap}/${state.roadmapNodes.length} milestones` },
          { label: "Logged Learning", value: `${totalLearningHours} hrs`, sub: `${state.learningProgress.filter((l) => l.status === "completed").length} resources completed` },
          { label: "Tracked Applications", value: `${state.applications.length}`, sub: `${state.applications.filter((a) => a.status === "Interview").length} in Interview stage` },
        ].map((kpi) => (
          <Card key={kpi.label}>
            <CardContent className="p-5">
              <p className="text-xs text-[#A7B0BE]">{kpi.label}</p>
              <p className="mt-1 text-2xl font-extrabold text-[#F8FAFC]">{kpi.value}</p>
              <p className="mt-1 text-[11px] text-[#00A6D6]">{kpi.sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Readiness Trend */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="text-base flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-[#00A6D6]" />
                Readiness Trend
              </CardTitle>
              <Badge variant="neutral">Includes Demo Baseline</Badge>
            </div>
            <CardDescription>
              Historical demo snapshots compared with your live CareerOS Readiness score.
            </CardDescription>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={readinessTrendData}>
                <defs>
                  <linearGradient id="readinessFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#007BA7" stopOpacity={0.45} />
                    <stop offset="95%" stopColor="#007BA7" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="label" stroke="#A7B0BE" fontSize={11} />
                <YAxis domain={[0, 100]} stroke="#A7B0BE" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0A0A0A",
                    borderColor: "rgba(255,255,255,0.14)",
                    borderRadius: "12px",
                    fontSize: "12px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="score"
                  stroke="#00A6D6"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#readinessFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Skill Proficiency */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Skill Proficiency Coverage</CardTitle>
            <CardDescription>
              Current tracked skills mapped across Beginner (35), Intermediate (68), and Advanced (95).
            </CardDescription>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={skillChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="name" stroke="#A7B0BE" fontSize={11} />
                <YAxis domain={[0, 100]} stroke="#A7B0BE" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0A0A0A",
                    borderColor: "rgba(255,255,255,0.14)",
                    borderRadius: "12px",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="proficiency" fill="#007BA7" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Project Intelligence Scores */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Project Depth &amp; Value Scores</CardTitle>
            <CardDescription>
              Technical Depth, Resume Value, and Interview Value across your active builds.
            </CardDescription>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={projectScoreData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="name" stroke="#A7B0BE" fontSize={11} />
                <YAxis domain={[0, 100]} stroke="#A7B0BE" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0A0A0A",
                    borderColor: "rgba(255,255,255,0.14)",
                    borderRadius: "12px",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="tech" name="Technical" fill="#007BA7" radius={[4, 4, 0, 0]} />
                <Bar dataKey="resume" name="Resume" fill="#00A6D6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="interview" name="Interview" fill="#FF2D75" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Applications Funnel */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Application Pipeline Funnel</CardTitle>
            <CardDescription>
              Live distribution across Saved, Applied, Assessment, Interview, and Offer stages.
            </CardDescription>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={applicationFunnelData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="stage" stroke="#A7B0BE" fontSize={11} />
                <YAxis allowDecimals={false} stroke="#A7B0BE" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0A0A0A",
                    borderColor: "rgba(255,255,255,0.14)",
                    borderRadius: "12px",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="count" fill="#00A6D6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Interview Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Interview Evaluation Scores</CardTitle>
            <CardDescription>
              Recorded mock interview rubric scores across your attempts.
            </CardDescription>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={interviewScoreData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="label" stroke="#A7B0BE" fontSize={11} />
                <YAxis domain={[0, 100]} stroke="#A7B0BE" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0A0A0A",
                    borderColor: "rgba(255,255,255,0.14)",
                    borderRadius: "12px",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="score" fill="#FF2D75" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Top Opportunity Match Distribution */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="text-base">Top Opportunity Matches</CardTitle>
              <Badge variant="neutral">Demo Opportunities</Badge>
            </div>
            <CardDescription>
              Skill overlap percentages for your top 6 matched opportunities.
            </CardDescription>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={opportunityMatchData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="name" stroke="#A7B0BE" fontSize={11} />
                <YAxis domain={[0, 100]} stroke="#A7B0BE" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0A0A0A",
                    borderColor: "rgba(255,255,255,0.14)",
                    borderRadius: "12px",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="match" fill="#007BA7" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
