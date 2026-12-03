"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ModalDialog } from "@/components/ui/dialog";
import { AIAnalysisState, ModuleErrorState } from "@/components/ui/state-views";
import { OpportunitiesWorkspace } from "@/components/opportunities/OpportunitiesWorkspace";
import { isAbortError, postApiJson } from "@/lib/api/client";
import { useCareerOS } from "@/lib/context/CareerOSContext";
import type { OpportunityMatch } from "@/types/career";

interface OpportunityPrepPlan {
  fitVerdict: string;
  projectPitchAngle: string;
  prepChecklist: Array<{
    step: string;
    timeEstimate: string;
    priority: "High" | "Medium";
  }>;
  likelyScreenTopics: string[];
}

export function OpportunitiesWithAI() {
  const { state } = useCareerOS();
  const [activeMatch, setActiveMatch] = React.useState<OpportunityMatch | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [prep, setPrep] = React.useState<OpportunityPrepPlan | null>(null);
  const [source, setSource] = React.useState<"gemini" | "deterministic">("deterministic");
  const abortRef = React.useRef<AbortController | null>(null);

  React.useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  const runPrep = React.useCallback(
    async (match: OpportunityMatch) => {
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setActiveMatch(match);
      setLoading(true);
      setError(null);
      setPrep(null);
      try {
        const json = await postApiJson<{
          prep: OpportunityPrepPlan;
          source: "gemini" | "deterministic";
        }>(
          "/api/ai/opportunities",
          {
            studentName: state.profile.name,
            targetRoleTitle: state.profile.targetRoleTitle,
            opportunityTitle: match.opportunity.title,
            organization: match.opportunity.organization,
            category: match.opportunity.category,
            matchPercentage: match.matchPercentage,
            matchedSkills: match.matchedSkills,
            missingSkills: match.missingSkills,
            projectNames: state.projects.map((p) => p.name),
          },
          { signal: controller.signal }
        );
        if (controller.signal.aborted) return;
        setPrep(json.prep);
        setSource(json.source);
      } catch (err) {
        if (controller.signal.aborted || isAbortError(err)) return;
        setError(
          err instanceof Error && err.message
            ? err.message
            : "Could not load opportunity prep plan."
        );
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    },
    [state.profile.name, state.profile.targetRoleTitle, state.projects]
  );

  return (
    <OpportunitiesWorkspace
      onPrepareOpportunity={(match) => void runPrep(match)}
      prepModalSlot={
        <ModalDialog
          open={Boolean(activeMatch)}
          onClose={() => {
            abortRef.current?.abort();
            setActiveMatch(null);
          }}
          title={
            activeMatch
              ? `Prepare: ${activeMatch.opportunity.title}`
              : "Prepare for Opportunity"
          }
          description={
            activeMatch
              ? `${activeMatch.opportunity.organization} • ${activeMatch.matchPercentage}% match (Demo Opportunity)`
              : undefined
          }
        >
          {loading && (
            <AIAnalysisState
              message="Building tailored opportunity prep plan..."
              subtext="Aligning your projects, skill gaps, and likely interview screen topics."
            />
          )}

          {error && activeMatch && (
            <ModuleErrorState
              message={error}
              onRetry={() => void runPrep(activeMatch)}
            />
          )}

          {prep && !loading && (
            <div className="space-y-4 text-xs">
              <div className="flex items-center justify-between">
                <Badge variant={source === "gemini" ? "cyan" : "neutral"}>
                  {source === "gemini" ? "AI-Generated (Gemini)" : "Structured Match Plan"}
                </Badge>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#050505] p-4 space-y-1.5">
                <p className="font-semibold text-white">Fit Verdict</p>
                <p className="text-[#A7B0BE] leading-relaxed">{prep.fitVerdict}</p>
              </div>

              <div className="rounded-xl border border-[#007BA7]/35 bg-[#111111] p-4 space-y-1.5">
                <p className="font-semibold text-[#00A6D6]">Project Pitch Angle</p>
                <p className="text-[#F8FAFC] leading-relaxed">{prep.projectPitchAngle}</p>
              </div>

              <div className="space-y-2">
                <p className="font-semibold text-white">Preparation Checklist</p>
                {prep.prepChecklist.map((item) => (
                  <div
                    key={item.step}
                    className="flex items-start justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#050505] p-3"
                  >
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#00A6D6] mt-0.5 shrink-0" />
                      <span className="text-[#F8FAFC]">{item.step}</span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <Badge variant={item.priority === "High" ? "danger" : "neutral"} className="text-[10px]">
                        {item.priority}
                      </Badge>
                      <span className="inline-flex items-center gap-1 text-[#A7B0BE]">
                        <Clock className="h-3 w-3" /> {item.timeEstimate}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5">
                <span className="text-[#A7B0BE] mr-1">Likely topics:</span>
                {prep.likelyScreenTopics.map((topic) => (
                  <Badge key={topic} variant="violet">
                    {topic}
                  </Badge>
                ))}
              </div>

              <div className="flex flex-wrap justify-end gap-2 border-t border-white/[0.08] pt-3">
                <Link href="/learn">
                  <Button size="sm" variant="secondary">
                    Close Skill Gaps
                  </Button>
                </Link>
                <Link href="/interview">
                  <Button size="sm">
                    Practice Interview
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </ModalDialog>
      }
    />
  );
}
