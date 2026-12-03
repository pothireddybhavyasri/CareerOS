"use client";

import * as React from "react";
import { Check, Copy, Sparkles, Wrench } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { AIAnalysisState, ModuleErrorState } from "@/components/ui/state-views";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BuildShowcaseWorkspace } from "@/components/projects/BuildShowcaseWorkspace";
import { isAbortError, postApiJson } from "@/lib/api/client";
import { useCareerOS } from "@/lib/context/CareerOSContext";
import type { ProjectAnalysis, StudentProject } from "@/types/career";

function ProjectIntelligenceBox({ project }: { project: StudentProject }) {
  const { state, addOrUpdateProject } = useCareerOS();
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [tab, setTab] = React.useState<"improvements" | "bullets" | "readme" | "interview">("improvements");
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null);
  const [refreshTick, setRefreshTick] = React.useState(0);

  const runProjectAnalysis = React.useCallback(() => {
    setLoading(true);
    setError(null);
    setRefreshTick((t) => t + 1);
  }, []);

  React.useEffect(() => {
    if (project.analysis && refreshTick === 0) return;
    const controller = new AbortController();
    postApiJson<{ analysis: ProjectAnalysis }>(
      "/api/ai/projects",
      {
        projectName: project.name,
        description: project.description,
        technologies: project.technologies,
        role: project.role,
        features: project.features,
        challenges: project.challenges,
        outcomes: project.outcomes,
        targetRoleTitle: state.profile.targetRoleTitle,
      },
      { signal: controller.signal }
    )
      .then((json) => {
        if (controller.signal.aborted) return;
        addOrUpdateProject({
          ...project,
          analysis: json.analysis,
          updatedAt: new Date().toISOString(),
        });
        setError(null);
      })
      .catch((err) => {
        if (controller.signal.aborted || isAbortError(err)) return;
        setError(
          err instanceof Error && err.message
            ? err.message
            : "Could not run AI Project Intelligence right now."
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => {
      controller.abort();
    };
  }, [project, state.profile.targetRoleTitle, addOrUpdateProject, refreshTick]);

  const copyText = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1600);
  };

  if (loading) {
    return (
      <AIAnalysisState
        message={`Running Project Intelligence on ${project.name}...`}
        subtext={`Scoring Technical Depth, Resume Value, Portfolio Value & Interview Value for ${state.profile.targetRoleTitle}.`}
      />
    );
  }

  if (error) {
    return <ModuleErrorState message={error} onRetry={() => void runProjectAnalysis()} />;
  }

  const analysis = project.analysis;
  if (!analysis) return null;

  return (
    <Card className="border-[#007BA7]/40 bg-[#0A0A0A]">
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="flex items-center gap-2 text-base">
            <Sparkles className="h-4 w-4 text-[#00A6D6]" />
            AI Project Intelligence — {project.name}
          </CardTitle>
          <div className="flex items-center gap-2">
            <Badge variant={analysis.source === "gemini" ? "cyan" : "neutral"}>
              {analysis.source === "gemini" ? "AI-Generated (Gemini)" : "Structured Analysis"}
            </Badge>
            <Button size="sm" variant="secondary" onClick={() => void runProjectAnalysis()}>
              Re-Analyze
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-5">
        {/* 4 Score Cards */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Technical Depth", score: analysis.technicalDepth },
            { label: "Resume Value", score: analysis.resumeValue },
            { label: "Portfolio Value", score: analysis.portfolioValue },
            { label: "Interview Value", score: analysis.interviewValue },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-white/[0.08] bg-[#050505] p-3 space-y-2"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#A7B0BE]">{item.label}</span>
                <span className="font-bold text-white">{item.score}/100</span>
              </div>
              <Progress value={item.score} />
            </div>
          ))}
        </div>

        {/* Sub-tabs */}
        <Tabs value={tab} onValueChange={(v) => setTab(v as typeof tab)}>
          <TabsList>
            <TabsTrigger value="improvements">How to Make It Stronger</TabsTrigger>
            <TabsTrigger value="bullets">Resume &amp; Portfolio</TabsTrigger>
            <TabsTrigger value="readme">GitHub README</TabsTrigger>
            <TabsTrigger value="interview">Interview Defense</TabsTrigger>
          </TabsList>

          <TabsContent value="improvements" className="space-y-3 text-xs">
            <p className="font-semibold text-white flex items-center gap-1.5">
              <Wrench className="h-3.5 w-3.5 text-[#00A6D6]" />
              High-Impact Upgrade Recommendations
            </p>
            <div className="grid gap-2.5">
              {analysis.improvements.map((imp, idx) => (
                <div
                  key={`${imp.area}-${idx}`}
                  className="rounded-xl border border-white/[0.08] bg-[#050505] p-3.5 flex flex-wrap items-start justify-between gap-2"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge variant="violet" className="uppercase text-[10px]">
                        {imp.area}
                      </Badge>
                      <Badge
                        variant={
                          imp.priority === "High"
                            ? "danger"
                            : imp.priority === "Medium"
                            ? "warning"
                            : "neutral"
                        }
                        className="text-[10px]"
                      >
                        {imp.priority} Priority
                      </Badge>
                    </div>
                    <p className="text-[#F8FAFC]">{imp.recommendation}</p>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="bullets" className="space-y-4 text-xs">
            <div className="rounded-xl border border-white/[0.08] bg-[#050505] p-4 space-y-2">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-white">Generated Resume Bullets</p>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => copyText("bullets", analysis.resumeBullets.join("\n"))}
                >
                  {copiedKey === "bullets" ? <Check className="h-3.5 w-3.5 text-[#00A6D6]" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedKey === "bullets" ? "Copied" : "Copy Bullets"}
                </Button>
              </div>
              <ul className="space-y-1.5 text-[#A7B0BE]">
                {analysis.resumeBullets.map((b) => (
                  <li key={b}>• {b}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#050505] p-4 space-y-1.5">
              <p className="font-semibold text-white">Portfolio Description</p>
              <p className="text-[#A7B0BE] leading-relaxed">{analysis.portfolioDescription}</p>
            </div>
          </TabsContent>

          <TabsContent value="readme" className="space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <p className="font-semibold text-white">Generated README.md Draft</p>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => copyText("readme", analysis.githubReadmeDraft)}
              >
                {copiedKey === "readme" ? <Check className="h-3.5 w-3.5 text-[#00A6D6]" /> : <Copy className="h-3.5 w-3.5" />}
                {copiedKey === "readme" ? "Copied" : "Copy README"}
              </Button>
            </div>
            <pre className="whitespace-pre-wrap rounded-xl border border-white/[0.08] bg-[#050505] p-4 font-mono text-[11px] text-[#A7B0BE]">
              {analysis.githubReadmeDraft}
            </pre>
          </TabsContent>

          <TabsContent value="interview" className="space-y-3 text-xs">
            <div className="rounded-xl border border-white/[0.08] bg-[#050505] p-4 space-y-2">
              <p className="font-semibold text-white">2-Sentence Project Explanation</p>
              <p className="text-[#A7B0BE]">{analysis.projectExplanation}</p>
              <p className="font-semibold text-[#00A6D6] pt-2">Technology Rationale</p>
              <p className="text-[#A7B0BE]">{analysis.technologyExplanation}</p>
            </div>
            <div className="rounded-xl border border-white/[0.08] bg-[#050505] p-4 space-y-2">
              <p className="font-semibold text-white">Likely Project Interview Questions</p>
              <ul className="space-y-1.5 text-[#A7B0BE]">
                {analysis.interviewQuestions.map((q) => (
                  <li key={q}>• {q}</li>
                ))}
              </ul>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

export function BuildWithAI() {
  return (
    <BuildShowcaseWorkspace
      analysisPanelSlot={(project) => <ProjectIntelligenceBox project={project} />}
    />
  );
}
