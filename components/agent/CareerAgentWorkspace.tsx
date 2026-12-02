"use client";

import * as React from "react";
import { Bot, Send, Sparkles, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { AIAnalysisState, ModuleErrorState } from "@/components/ui/state-views";
import { useCareerOS } from "@/lib/context/CareerOSContext";
import { matchAllOpportunities } from "@/lib/engine/opportunity-matcher";
import { evaluateRoleMatch, findRoleByIdOrTitle } from "@/lib/engine/skill-matching";
import { createClientId } from "@/lib/utils/id";
import { cn } from "@/lib/utils/cn";
import type { AgentActionCard, CareerAgentMessage } from "@/types/career";

const QUICK_PROMPTS = [
  "What should I learn this week?",
  "What should I do today?",
  "Analyze my skill gaps.",
  "Build my roadmap.",
  "Find opportunities for me.",
  "Improve my resume.",
  "Prepare me for my next interview.",
  "How close am I to becoming a Software Engineer?",
  "Which project should I improve?",
];

export function CareerAgentWorkspace({
  renderActionCard,
}: {
  renderActionCard?: (card: AgentActionCard) => React.ReactNode;
}) {
  const { state, appendAgentMessages } = useCareerOS();
  const [input, setInput] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [lastPrompt, setLastPrompt] = React.useState<string | null>(null);

  const activeRole = React.useMemo(
    () => findRoleByIdOrTitle(state.profile.targetRoleId),
    [state.profile.targetRoleId]
  );

  const roleEval = React.useMemo(
    () => evaluateRoleMatch(state.profile, state.skills, activeRole),
    [state.profile, state.skills, activeRole]
  );

  const topOpps = React.useMemo(
    () => matchAllOpportunities(state.profile, state.skills).slice(0, 4),
    [state.profile, state.skills]
  );

  const completedNodes = state.roadmapNodes.filter(
    (n) => n.status === "completed"
  ).length;
  const readinessScore = Math.min(
    96,
    Math.round(
      30 +
        Math.min(25, state.skills.length * 2.2) +
        (state.roadmapNodes.length > 0
          ? (completedNodes / state.roadmapNodes.length) * 20
          : 8) +
        Math.min(15, state.projects.length * 4) +
        Math.min(10, state.applications.length * 2)
    )
  );

  const sendPrompt = async (promptText: string) => {
    const clean = promptText.trim();
    if (!clean || loading) return;

    setLastPrompt(clean);
    setError(null);
    setLoading(true);
    setInput("");

    const userMsg: CareerAgentMessage = {
      id: createClientId("u"),
      role: "user",
      content: clean,
      createdAt: new Date().toISOString(),
    };

    const avgInterview =
      state.interviewAttempts.length > 0
        ? Math.round(
            state.interviewAttempts.reduce((s, a) => s + a.evaluation.score, 0) /
              state.interviewAttempts.length
          )
        : 0;

    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: clean,
          context: {
            studentName: state.profile.name,
            degree: state.profile.degree,
            year: state.profile.year,
            targetRoleTitle: state.profile.targetRoleTitle,
            targetCompanies: state.profile.targetCompanies,
            readinessScore,
            skills: state.skills.map((s) => ({ name: s.name, level: s.level })),
            topGaps: roleEval.gaps
              .filter((g) => g.status !== "met")
              .slice(0, 5)
              .map((g) => ({
                skillName: g.skillName,
                currentLevel: g.currentLevel,
                requiredLevel: g.requiredLevel,
              })),
            activeRoadmapNodes: state.roadmapNodes.map((n) => ({
              id: n.id,
              title: n.title,
              status: n.status,
              estimatedHours: n.estimatedHours,
            })),
            projects: state.projects.map((p) => ({
              id: p.id,
              name: p.name,
              status: p.status,
              topImprovement: p.analysis?.improvements[0]?.recommendation,
            })),
            applications: state.applications.map((a) => ({
              company: a.company,
              role: a.role,
              status: a.status,
              deadline: a.deadline,
            })),
            topOpportunities: topOpps.map((m) => ({
              id: m.opportunity.id,
              title: m.opportunity.title,
              organization: m.opportunity.organization,
              matchPercentage: m.matchPercentage,
            })),
            recentInterviewAvg: avgInterview,
          },
        }),
      });

      if (!res.ok) throw new Error("Agent error");
      const json = (await res.json()) as {
        reply: string;
        contextUsed: string[];
        actionCards: AgentActionCard[];
        source: "gemini" | "deterministic";
      };

      const assistantMsg: CareerAgentMessage = {
        id: createClientId("a"),
        role: "assistant",
        content: json.reply,
        contextUsed: json.contextUsed,
        actionCards: json.actionCards,
        source: json.source,
        createdAt: new Date().toISOString(),
      };

      appendAgentMessages([userMsg, assistantMsg]);
    } catch {
      setError("Could not get a response from the AI Career Agent.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge variant="cyan">08 • AI Career Agent</Badge>
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
            CareerOS AI Career Agent
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Make everything connected. Inspects your live profile, gaps, roadmap, projects, and deadlines to execute next actions.
          </p>
        </div>
        <Badge variant="violet">
          Active Context: {state.profile.targetRoleTitle} • {readinessScore}%
        </Badge>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Main Agent Conversation */}
        <Card className="lg:col-span-8 flex flex-col">
          <CardHeader className="border-b border-slate-800/80 pb-4">
            <CardTitle className="flex items-center gap-2 text-base">
              <Bot className="h-4 w-4 text-cyan-300" />
              Agent Command Thread
            </CardTitle>
          </CardHeader>

          <CardContent className="p-4 sm:p-6 space-y-5">
            {/* Suggested Quick Prompts */}
            <div className="flex flex-wrap gap-1.5">
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  disabled={loading}
                  onClick={() => void sendPrompt(q)}
                  className="rounded-full border border-slate-700/80 bg-[#070b18] px-3 py-1.5 text-xs text-slate-300 hover:border-indigo-400 hover:text-white transition-colors cursor-pointer disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Messages */}
            <div className="space-y-4 max-h-[540px] overflow-y-auto pr-1">
              {state.agentMessages.map((msg) => {
                const isUser = msg.role === "user";
                return (
                  <div
                    key={msg.id}
                    className={cn(
                      "rounded-2xl border p-4 space-y-3",
                      isUser
                        ? "border-slate-700/70 bg-[#0d142a] ml-6 sm:ml-12"
                        : "border-indigo-500/25 bg-[#070b18] mr-2 sm:mr-6"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                        {isUser ? (
                          <User className="h-3.5 w-3.5 text-slate-300" />
                        ) : (
                          <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
                        )}
                        {isUser ? state.profile.name : "CareerOS Agent"}
                      </span>
                      {msg.source && (
                        <Badge
                          variant={msg.source === "gemini" ? "cyan" : "neutral"}
                          className="text-[10px]"
                        >
                          {msg.source === "gemini"
                            ? "AI-Generated (Gemini)"
                            : "Context Engine"}
                        </Badge>
                      )}
                    </div>

                    <p className="text-sm text-slate-200 whitespace-pre-line leading-relaxed">
                      {msg.content}
                    </p>

                    {msg.contextUsed && msg.contextUsed.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {msg.contextUsed.map((ctxItem) => (
                          <span
                            key={ctxItem}
                            className="rounded-md border border-slate-800 bg-[#0b1020] px-2 py-0.5 text-[10px] text-slate-400"
                          >
                            {ctxItem}
                          </span>
                        ))}
                      </div>
                    )}

                    {msg.actionCards && msg.actionCards.length > 0 && (
                      <div className="grid gap-3 pt-1">
                        {msg.actionCards.map((card) =>
                          renderActionCard ? (
                            <React.Fragment key={card.id}>
                              {renderActionCard(card)}
                            </React.Fragment>
                          ) : (
                            <div
                              key={card.id}
                              className="rounded-xl border border-indigo-500/30 bg-[#0b1228] p-3.5 text-xs space-y-1.5"
                            >
                              <div className="flex items-center justify-between">
                                <Badge variant="cyan" className="text-[10px]">
                                  {card.category}
                                </Badge>
                                <span className="text-slate-400">
                                  {card.estimatedTime} • {card.impact} Impact
                                </span>
                              </div>
                              <p className="text-sm font-semibold text-white">
                                {card.title}
                              </p>
                              <p className="text-slate-300">{card.reason}</p>
                            </div>
                          )
                        )}
                      </div>
                    )}
                  </div>
                );
              })}

              {loading && (
                <AIAnalysisState
                  message="Inspecting profile, roadmap, projects, and deadlines..."
                  subtext="Synthesizing prioritized actions grounded in your live CareerOS state."
                />
              )}

              {error && (
                <ModuleErrorState
                  message={error}
                  onRetry={() => lastPrompt && void sendPrompt(lastPrompt)}
                />
              )}
            </div>

            {/* Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendPrompt(input);
              }}
              className="flex gap-2 border-t border-slate-800 pt-4"
            >
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask e.g. 'I have three hours today. What should I do?'"
                aria-label="Ask AI Career Agent"
              />
              <Button type="submit" disabled={loading || input.trim().length < 2}>
                <Send className="h-4 w-4" />
                Ask
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Right: Live Context Inspector */}
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle className="text-base">Live Context Grounding</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-xs">
            <div className="rounded-xl border border-slate-800 bg-[#070b18] p-3.5 space-y-1">
              <p className="text-slate-400">Target Role &amp; Companies</p>
              <p className="font-semibold text-white">{state.profile.targetRoleTitle}</p>
              <p className="text-cyan-300">{state.profile.targetCompanies.join(", ")}</p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#070b18] p-3.5 space-y-1.5">
              <p className="font-semibold text-white">Top Skill Gaps</p>
              {roleEval.gaps
                .filter((g) => g.status !== "met")
                .slice(0, 4)
                .map((g) => (
                  <div key={g.skillId} className="flex justify-between text-slate-300">
                    <span>{g.skillName}</span>
                    <span className="text-amber-300">
                      {g.currentLevel} → {g.requiredLevel}
                    </span>
                  </div>
                ))}
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#070b18] p-3.5 space-y-1.5">
              <p className="font-semibold text-white">Active Projects &amp; Pipeline</p>
              <p className="text-slate-300">
                Projects: {state.projects.map((p) => p.name).join(", ")}
              </p>
              <p className="text-slate-300">
                Applications: {state.applications.length} tracked (
                {state.applications.filter((a) => a.status === "Interview").length} in Interview)
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
