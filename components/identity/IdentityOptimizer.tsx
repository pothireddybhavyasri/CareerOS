"use client";

import * as React from "react";
import { Check, CheckCircle2, Copy, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AIAnalysisState, ModuleErrorState } from "@/components/ui/state-views";
import { IdentityWorkspace } from "@/components/identity/IdentityWorkspace";
import { useCareerOS } from "@/lib/context/CareerOSContext";
import { computeIdentityStrength } from "@/lib/engine/identity-score";
import type { IdentityOptimizationResult } from "@/app/api/ai/identity/route";

function IdentityOptimizerPanel() {
  const { state, updateProfile, addResumeVersion } = useCareerOS();
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [result, setResult] = React.useState<IdentityOptimizationResult | null>(null);
  const [source, setSource] = React.useState<"gemini" | "deterministic">("deterministic");
  const [applied, setApplied] = React.useState(false);
  const [copied, setCopied] = React.useState<string | null>(null);

  const runOptimize = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    setApplied(false);
    try {
      const res = await fetch("/api/ai/identity", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentName: state.profile.name,
          degree: state.profile.degree,
          college: state.profile.college,
          targetRoleTitle: state.profile.targetRoleTitle,
          skills: state.skills.map((s) => s.name),
          projects: state.projects.map((p) => ({
            name: p.name,
            technologies: p.technologies,
            outcomes: p.outcomes,
          })),
          achievements: state.profile.achievements,
        }),
      });
      if (!res.ok) throw new Error("Failed");
      const json = (await res.json()) as {
        optimization: IdentityOptimizationResult;
        source: "gemini" | "deterministic";
      };
      setResult(json.optimization);
      setSource(json.source);
    } catch {
      setError("Could not optimize professional identity right now.");
    } finally {
      setLoading(false);
    }
  }, [state.profile, state.skills, state.projects]);

  const handleApplyToProfile = () => {
    if (!result) return;
    updateProfile({
      headline: result.headline,
      about: result.aboutSection,
    });
    const strength = computeIdentityStrength(
      { ...state.profile, headline: result.headline, about: result.aboutSection },
      state.skills,
      state.projects
    );
    addResumeVersion({
      name: `${state.profile.targetRoleTitle} AI-Optimized`,
      targetRole: state.profile.targetRoleTitle,
      headline: result.headline,
      summary: result.resumeSummary,
      linkedinSummary: result.linkedinSummary,
      bullets: result.achievementBullets,
      identityScore: strength.score,
    });
    setApplied(true);
  };

  const copyField = (key: string, value: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopied(key);
    setTimeout(() => setCopied(null), 1500);
  };

  return (
    <Card className="border-[#007BA7]/40 bg-[#111111]">
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <CardTitle className="flex items-center gap-2 text-base">
              <Sparkles className="h-4 w-4 text-[#00A6D6]" />
              AI Identity &amp; Resume Optimizer
            </CardTitle>
            <CardDescription>
              Synthesize role-aligned headlines, About narratives, LinkedIn summaries, and project bullets for{" "}
              <span className="text-[#00A6D6] font-medium">{state.profile.targetRoleTitle}</span>.
            </CardDescription>
          </div>
          <Button size="sm" onClick={() => void runOptimize()} disabled={loading}>
            <Sparkles className="h-3.5 w-3.5" />
            {result ? "Regenerate Assets" : "Generate AI Optimization"}
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {loading && (
          <AIAnalysisState
            message="Optimizing resume & professional identity..."
            subtext={`Aligning your skills and 3 projects with ${state.profile.targetRoleTitle} expectations.`}
          />
        )}

        {error && <ModuleErrorState message={error} onRetry={() => void runOptimize()} />}

        {result && !loading && (
          <div className="space-y-4 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge variant={source === "gemini" ? "cyan" : "neutral"}>
                {source === "gemini" ? "AI-Generated (Gemini)" : "Structured Identity Synthesis"}
              </Badge>
              <Button size="sm" variant="cyan" onClick={handleApplyToProfile}>
                <CheckCircle2 className="h-3.5 w-3.5" />
                {applied ? "Applied & Saved Version!" : "Apply to Profile & Save Version"}
              </Button>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              {[
                { key: "headline", title: "Professional Headline", value: result.headline },
                { key: "resume", title: "Resume Summary", value: result.resumeSummary },
                { key: "about", title: "About Section", value: result.aboutSection },
                { key: "linkedin", title: "LinkedIn Summary", value: result.linkedinSummary },
              ].map((block) => (
                <div
                  key={block.key}
                  className="rounded-xl border border-white/[0.08] bg-[#050505] p-3.5 space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-white">{block.title}</span>
                    <button
                      type="button"
                      onClick={() => copyField(block.key, block.value)}
                      className="inline-flex items-center gap-1 text-[11px] text-[#00A6D6] hover:text-[#7DD3FC] cursor-pointer"
                    >
                      {copied === block.key ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                      {copied === block.key ? "Copied" : "Copy"}
                    </button>
                  </div>
                  <p className="text-[#A7B0BE] leading-relaxed">{block.value}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-white/[0.08] bg-[#050505] p-3.5 space-y-1.5">
                <p className="font-semibold text-white">Optimized Project Descriptions</p>
                {result.projectDescriptions.map((pd) => (
                  <p key={pd.name} className="text-[#A7B0BE]">
                    <strong className="text-[#00A6D6]">{pd.name}:</strong> {pd.description}
                  </p>
                ))}
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-[#050505] p-3.5 space-y-1.5">
                <p className="font-semibold text-white">Achievement Bullets</p>
                <ul className="space-y-1 text-[#A7B0BE]">
                  {result.achievementBullets.map((b) => (
                    <li key={b}>• {b}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function IdentityWithAI() {
  return <IdentityWorkspace aiOptimizerSlot={<IdentityOptimizerPanel />} />;
}
