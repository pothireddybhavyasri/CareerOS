"use client";

import * as React from "react";
import { Clock, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AIAnalysisState, ModuleErrorState } from "@/components/ui/state-views";
import { LearningWorkspace } from "@/components/learning/LearningWorkspace";
import { isAbortError, postApiJson } from "@/lib/api/client";
import { useCareerOS } from "@/lib/context/CareerOSContext";
import { evaluateRoleMatch, findRoleByIdOrTitle } from "@/lib/engine/skill-matching";

interface LearningPlan {
  focusHeadline: string;
  whyThisSequence: string;
  sessions: Array<{
    title: string;
    skill: string;
    durationMinutes: number;
    reason: string;
    deliverable: string;
  }>;
}

function AILearningCoachBox() {
  const { state } = useCareerOS();
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [plan, setPlan] = React.useState<LearningPlan | null>(null);
  const [source, setSource] = React.useState<"gemini" | "deterministic">("deterministic");
  const [refreshTick, setRefreshTick] = React.useState(0);

  const activeRole = React.useMemo(
    () => findRoleByIdOrTitle(state.profile.targetRoleId),
    [state.profile.targetRoleId]
  );

  const gaps = React.useMemo(
    () =>
      evaluateRoleMatch(state.profile, state.skills, activeRole)
        .gaps.filter((g) => g.status !== "met")
        .map((g) => `${g.skillName} (${g.currentLevel} -> ${g.requiredLevel})`),
    [state.profile, state.skills, activeRole]
  );

  const generatePlan = React.useCallback(() => {
    setLoading(true);
    setError(null);
    setRefreshTick((t) => t + 1);
  }, []);

  React.useEffect(() => {
    const controller = new AbortController();
    postApiJson<{
      plan: LearningPlan;
      source: "gemini" | "deterministic";
    }>(
      "/api/ai/learning",
      {
        studentName: state.profile.name,
        targetRoleTitle: activeRole.title,
        topGaps: gaps.slice(0, 6),
        upcomingCompanies: state.profile.targetCompanies,
        weeklyHours: 8,
      },
      { signal: controller.signal }
    )
      .then((json) => {
        if (controller.signal.aborted) return;
        setPlan(json.plan);
        setSource(json.source);
        setError(null);
      })
      .catch((err) => {
        if (controller.signal.aborted || isAbortError(err)) return;
        setError(
          err instanceof Error && err.message
            ? err.message
            : "Could not generate personalized study plan."
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => {
      controller.abort();
    };
  }, [state.profile.name, state.profile.targetCompanies, activeRole.title, gaps, refreshTick]);

  if (loading) {
    return (
      <AIAnalysisState
        message="Finding your highest-impact skill gaps..."
        subtext={`Sequencing personalized study blocks for ${activeRole.title}.`}
      />
    );
  }

  if (error) {
    return <ModuleErrorState message={error} onRetry={() => void generatePlan()} />;
  }

  if (!plan) return null;

  return (
    <Card className="border-[#007BA7]/40 bg-[#111111]">
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="flex items-center gap-2 text-base">
            <Sparkles className="h-4 w-4 text-[#00A6D6]" />
            {plan.focusHeadline}
          </CardTitle>
          <div className="flex items-center gap-2">
            <Badge variant={source === "gemini" ? "cyan" : "neutral"}>
              {source === "gemini" ? "AI-Generated (Gemini)" : "Adaptive Plan Fallback"}
            </Badge>
            <Button size="sm" variant="ghost" onClick={() => void generatePlan()}>
              Regenerate
            </Button>
          </div>
        </div>
        <p className="text-xs text-[#A7B0BE]">{plan.whyThisSequence}</p>
      </CardHeader>
      <CardContent className="grid gap-3 md:grid-cols-3">
        {plan.sessions.map((s, idx) => (
          <div
            key={`${s.title}-${idx}`}
            className="rounded-xl border border-white/[0.08] bg-[#050505] p-4 space-y-2 text-xs"
          >
            <div className="flex items-center justify-between gap-2">
              <Badge variant="violet">{s.skill}</Badge>
              <span className="inline-flex items-center gap-1 text-[#A7B0BE]">
                <Clock className="h-3 w-3" /> {s.durationMinutes}m
              </span>
            </div>
            <p className="text-sm font-semibold text-white">{s.title}</p>
            <p className="text-[#A7B0BE]">{s.reason}</p>
            <p className="text-[11px] text-[#00A6D6] pt-1">
              Deliverable: {s.deliverable}
            </p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export function LearnWithAI() {
  return <LearningWorkspace aiLearningSlot={<AILearningCoachBox />} />;
}
