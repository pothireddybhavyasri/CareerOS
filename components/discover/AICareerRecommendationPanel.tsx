"use client";

import * as React from "react";
import { Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AIAnalysisState, ModuleErrorState } from "@/components/ui/state-views";
import { DiscoverWorkspace } from "@/components/discover/DiscoverWorkspace";
import { isAbortError, postApiJson } from "@/lib/api/client";
import { useCareerOS } from "@/lib/context/CareerOSContext";
import type { CareerMatchResult } from "@/lib/engine/skill-matching";

interface DiscoverInsight {
  strategicSummary: string;
  whyTargetFits: string;
  pivotComparison: string;
  thirtyDayPlan: string[];
}

function AICareerRecommendationBox({
  selectedRole,
}: {
  selectedRole: CareerMatchResult;
}) {
  const { state } = useCareerOS();
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [insight, setInsight] = React.useState<DiscoverInsight | null>(null);
  const [source, setSource] = React.useState<"gemini" | "deterministic">("deterministic");
  const [refreshTick, setRefreshTick] = React.useState(0);

  const runAnalysis = React.useCallback(() => {
    setLoading(true);
    setError(null);
    setRefreshTick((t) => t + 1);
  }, []);

  React.useEffect(() => {
    const controller = new AbortController();
    postApiJson<{
      insight: DiscoverInsight;
      source: "gemini" | "deterministic";
    }>(
      "/api/ai/discover",
      {
        studentName: state.profile.name,
        degree: state.profile.degree,
        targetRoleTitle: selectedRole.role.title,
        matchPercentage: selectedRole.matchPercentage,
        interests: state.profile.interests,
        matchingSkills: selectedRole.matchingSkills,
        missingSkills: selectedRole.missingSkills,
        goals: state.profile.goals,
      },
      { signal: controller.signal }
    )
      .then((json) => {
        if (controller.signal.aborted) return;
        setInsight(json.insight);
        setSource(json.source);
        setError(null);
      })
      .catch((err) => {
        if (controller.signal.aborted || isAbortError(err)) return;
        setError(
          err instanceof Error && err.message
            ? err.message
            : "Could not reach the AI recommendation service."
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => {
      controller.abort();
    };
  }, [selectedRole, state.profile, refreshTick]);

  if (loading) {
    return (
      <AIAnalysisState
        message={`Analyzing career fit for ${selectedRole.role.title}...`}
        subtext="Evaluating matching skills, gap weights, and 30-day clarity plan."
      />
    );
  }

  if (error) {
    return <ModuleErrorState message={error} onRetry={() => void runAnalysis()} />;
  }

  if (!insight) return null;

  return (
    <Card className="border-[#007BA7]/40 bg-[#111111]">
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="flex items-center gap-2 text-base">
            <Sparkles className="h-4 w-4 text-[#00A6D6]" />
            Career Strategy Brief — {selectedRole.role.title}
          </CardTitle>
          <div className="flex items-center gap-2">
            <Badge variant={source === "gemini" ? "cyan" : "neutral"}>
              {source === "gemini" ? "AI-Generated (Gemini)" : "Deterministic Strategy Fallback"}
            </Badge>
            <Button size="sm" variant="ghost" onClick={() => void runAnalysis()}>
              Refresh
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="grid gap-4 lg:grid-cols-3 text-xs">
        <div className="rounded-xl border border-white/[0.08] bg-[#050505] p-3.5 space-y-1.5">
          <p className="font-semibold text-white">Strategic Fit</p>
          <p className="text-[#A7B0BE] leading-relaxed">{insight.strategicSummary}</p>
          <p className="text-[#A7B0BE] leading-relaxed pt-1">{insight.whyTargetFits}</p>
        </div>
        <div className="rounded-xl border border-white/[0.08] bg-[#050505] p-3.5 space-y-1.5">
          <p className="font-semibold text-white">Connected System Impact</p>
          <p className="text-[#A7B0BE] leading-relaxed">{insight.pivotComparison}</p>
        </div>
        <div className="rounded-xl border border-white/[0.08] bg-[#050505] p-3.5 space-y-1.5">
          <p className="font-semibold text-white">30-Day Execution Plan</p>
          <ul className="space-y-1.5 text-[#A7B0BE]">
            {insight.thirtyDayPlan.map((step) => (
              <li key={step} className="leading-relaxed">
                • {step}
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}

export function DiscoverWithAI() {
  return (
    <DiscoverWorkspace
      aiSlot={(selectedRole) => (
        <AICareerRecommendationBox selectedRole={selectedRole} />
      )}
    />
  );
}
