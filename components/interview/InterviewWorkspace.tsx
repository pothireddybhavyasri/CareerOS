"use client";

import * as React from "react";
import {
  ArrowRight,
  CheckCircle2,
  MessageSquareCheck,
  Send,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label, Select, Textarea } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { AIAnalysisState, ModuleErrorState } from "@/components/ui/state-views";
import { COMPANIES_CATALOG } from "@/data/companies";
import { INTERVIEW_QUESTIONS_CATALOG } from "@/data/interview-questions";
import { CAREER_ROLES_CATALOG } from "@/data/roles";
import { useCareerOS } from "@/lib/context/CareerOSContext";
import { findRoleByIdOrTitle } from "@/lib/engine/skill-matching";
import type {
  InterviewEvaluation,
  InterviewQuestion,
  SkillLevel,
} from "@/types/career";

export function InterviewWorkspace() {
  const { state, addInterviewAttempt, pushNotification } = useCareerOS();

  const activeRole = React.useMemo(
    () => findRoleByIdOrTitle(state.profile.targetRoleId),
    [state.profile.targetRoleId]
  );

  const [roleSlugOverride, setRoleSlugOverride] = React.useState<string | null>(null);
  const roleSlug = roleSlugOverride ?? activeRole.slug;
  const setRoleSlug = (next: string) => setRoleSlugOverride(next);
  const [company, setCompany] = React.useState("All");
  const [difficulty, setDifficulty] = React.useState<"All" | SkillLevel>("All");
  const [kind, setKind] = React.useState<"All" | InterviewQuestion["kind"]>("All");
  const [questionIndex, setQuestionIndex] = React.useState(0);
  const [answer, setAnswer] = React.useState("");
  const [validationError, setValidationError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [apiError, setApiError] = React.useState<string | null>(null);
  const [latestEvaluation, setLatestEvaluation] =
    React.useState<InterviewEvaluation | null>(null);

  const filteredQuestions = React.useMemo(() => {
    const exact = INTERVIEW_QUESTIONS_CATALOG.filter((q) => {
      if (q.roleSlug !== roleSlug && roleSlug !== "all") return false;
      if (company !== "All" && q.company !== company && q.company !== "General")
        return false;
      if (difficulty !== "All" && q.difficulty !== difficulty) return false;
      if (kind !== "All" && q.kind !== kind) return false;
      return true;
    });
    if (exact.length > 0) return exact;
    return INTERVIEW_QUESTIONS_CATALOG.filter((q) => q.roleSlug === roleSlug).length > 0
      ? INTERVIEW_QUESTIONS_CATALOG.filter((q) => q.roleSlug === roleSlug)
      : INTERVIEW_QUESTIONS_CATALOG.slice(0, 8);
  }, [roleSlug, company, difficulty, kind]);

  const currentQuestion =
    filteredQuestions[questionIndex % filteredQuestions.length] ??
    INTERVIEW_QUESTIONS_CATALOG[0];

  const handleEvaluate = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setValidationError(null);
    setApiError(null);

    if (answer.trim().length < 15) {
      setValidationError(
        "Write at least 15 characters explaining your approach so CareerOS can evaluate depth and structure."
      );
      return;
    }

    setLoading(true);
    try {
      const selectedRoleTitle =
        CAREER_ROLES_CATALOG.find((r) => r.slug === roleSlug)?.title ??
        state.profile.targetRoleTitle;
      const res = await fetch("/api/ai/interview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          roleTitle: selectedRoleTitle,
          company: company === "All" ? currentQuestion.company : company,
          kind: currentQuestion.kind,
          difficulty: currentQuestion.difficulty,
          question: currentQuestion.question,
          keyConcepts: currentQuestion.keyConcepts,
          userAnswer: answer,
          studentProjects: state.projects.map((p) => p.name),
        }),
      });
      if (!res.ok) throw new Error("Eval failed");
      const json = (await res.json()) as { evaluation: InterviewEvaluation };
      setLatestEvaluation(json.evaluation);

      addInterviewAttempt({
        questionId: currentQuestion.id,
        questionText: currentQuestion.question,
        company: company === "All" ? currentQuestion.company : company,
        roleTitle: selectedRoleTitle,
        kind: currentQuestion.kind,
        difficulty: currentQuestion.difficulty,
        userAnswer: answer,
        evaluation: json.evaluation,
      });

      pushNotification({
        title: `Interview answer scored ${json.evaluation.score}/100`,
        description: `Completed ${currentQuestion.kind} practice for ${selectedRoleTitle}.`,
        priority: "low",
        category: "interview",
        actionLabel: "View Analytics",
        actionRoute: "/analytics",
      });
    } catch {
      setApiError("Could not evaluate your answer right now. Try retrying.");
    } finally {
      setLoading(false);
    }
  };

  const handleNextQuestion = () => {
    setQuestionIndex((i) => i + 1);
    setAnswer("");
    setLatestEvaluation(null);
    setValidationError(null);
    setApiError(null);
  };

  const avgScore =
    state.interviewAttempts.length > 0
      ? Math.round(
          state.interviewAttempts.reduce((s, a) => s + a.evaluation.score, 0) /
            state.interviewAttempts.length
        )
      : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge variant="cyan">07B • Interview Prep</Badge>
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
            AI Interview Simulator &amp; Rubric Evaluator
          </h1>
          <p className="mt-1 text-sm text-[#A7B0BE]">
            Practice questions grounded in your target role, skills, target companies, and projects ({state.projects.map((p) => p.name).slice(0, 3).join(", ")}).
          </p>
        </div>
        <div className="rounded-2xl border border-white/[0.08] bg-[#0A0A0A] px-4 py-2.5 text-xs flex items-center gap-4">
          <div>
            <p className="text-[#A7B0BE]">Attempts</p>
            <p className="font-bold text-white">{state.interviewAttempts.length}</p>
          </div>
          <div className="h-6 w-px bg-[#111111]" />
          <div>
            <p className="text-[#A7B0BE]">Avg Score</p>
            <p className="font-bold text-[#00A6D6]">{avgScore}%</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4 sm:p-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-1.5">
            <Label htmlFor="int-role">Target Role</Label>
            <Select
              id="int-role"
              value={roleSlug}
              onChange={(e) => {
                setRoleSlug(e.target.value);
                setQuestionIndex(0);
              }}
            >
              {CAREER_ROLES_CATALOG.map((r) => (
                <option key={r.id} value={r.slug}>
                  {r.title}
                </option>
              ))}
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="int-company">Company Focus</Label>
            <Select
              id="int-company"
              value={company}
              onChange={(e) => {
                setCompany(e.target.value);
                setQuestionIndex(0);
              }}
            >
              <option value="All">All Companies</option>
              {COMPANIES_CATALOG.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="int-diff">Difficulty</Label>
            <Select
              id="int-diff"
              value={difficulty}
              onChange={(e) => {
                setDifficulty(e.target.value as typeof difficulty);
                setQuestionIndex(0);
              }}
            >
              <option value="All">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="int-kind">Interview Type</Label>
            <Select
              id="int-kind"
              value={kind}
              onChange={(e) => {
                setKind(e.target.value as typeof kind);
                setQuestionIndex(0);
              }}
            >
              <option value="All">All Types</option>
              <option value="Technical">Technical</option>
              <option value="Project Deep-Dive">Project Deep-Dive</option>
              <option value="System Design">System Design</option>
              <option value="Behavioral">Behavioral</option>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Active Question & Answer Form */}
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        <Card className="lg:col-span-7 border-[#007BA7]/35">
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                <Badge>{currentQuestion.kind}</Badge>
                <Badge variant="violet">{currentQuestion.difficulty}</Badge>
                <Badge variant="neutral">{currentQuestion.company}</Badge>
              </div>
              <span className="text-xs text-[#A7B0BE]">
                Question {(questionIndex % filteredQuestions.length) + 1} of{" "}
                {filteredQuestions.length}
              </span>
            </div>
            <CardTitle className="pt-2 text-lg sm:text-xl leading-snug">
              {currentQuestion.question}
            </CardTitle>
            <CardDescription>
              Try structuring your explanation around tradeoffs, edge cases, or one of your real builds.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={(e) => void handleEvaluate(e)} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="int-answer">Your Response</Label>
                <Textarea
                  id="int-answer"
                  className="min-h-[160px]"
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder="Write your technical or STAR-structured answer here..."
                />
                {validationError && (
                  <p className="text-xs text-red-400">{validationError}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <Button type="button" variant="outline" onClick={handleNextQuestion}>
                  Skip / Next Question
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
                <Button type="submit" disabled={loading}>
                  <Send className="h-3.5 w-3.5" />
                  {loading ? "Evaluating..." : "Submit for AI Evaluation"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Evaluation Feedback Column */}
        <div className="lg:col-span-5 space-y-4">
          {loading && (
            <AIAnalysisState
              message="Evaluating correctness, clarity, structure & depth..."
              subtext="Comparing against key engineering concepts and company rubric."
            />
          )}

          {apiError && (
            <ModuleErrorState message={apiError} onRetry={() => void handleEvaluate()} />
          )}

          {latestEvaluation && !loading && (
            <Card className="border-[#00A6D6]/40 bg-[#111111]">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Sparkles className="h-4 w-4 text-[#00A6D6]" />
                    Evaluation Breakdown
                  </CardTitle>
                  <Badge variant={latestEvaluation.source === "gemini" ? "cyan" : "neutral"}>
                    {latestEvaluation.source === "gemini" ? "AI-Evaluated (Gemini)" : "Rubric Fallback"}
                  </Badge>
                </div>
                <div className="flex items-baseline gap-2 pt-2">
                  <span className="text-3xl font-extrabold text-[#00A6D6]">
                    {latestEvaluation.score}/100
                  </span>
                  <span className="text-xs text-[#A7B0BE]">Overall Score</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 text-xs">
                <div className="space-y-2">
                  {[
                    { label: "Correctness", val: latestEvaluation.correctness },
                    { label: "Clarity", val: latestEvaluation.clarity },
                    { label: "Structure", val: latestEvaluation.structure },
                    { label: "Technical Depth", val: latestEvaluation.technicalDepth },
                    { label: "Communication", val: latestEvaluation.communication },
                  ].map((metric) => (
                    <div key={metric.label} className="space-y-1">
                      <div className="flex justify-between">
                        <span className="text-[#A7B0BE]">{metric.label}</span>
                        <span className="font-semibold text-white">{metric.val}%</span>
                      </div>
                      <Progress value={metric.val} />
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-[#050505] p-3.5 space-y-1.5">
                  <p className="font-semibold text-[#00A6D6]">Strengths</p>
                  <ul className="space-y-1 text-[#A7B0BE]">
                    {latestEvaluation.strengths.map((s) => (
                      <li key={s}>• {s}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-[#050505] p-3.5 space-y-1.5">
                  <p className="font-semibold text-[#FF4F8B]">Areas to Strengthen</p>
                  <ul className="space-y-1 text-[#A7B0BE]">
                    {latestEvaluation.weaknesses.map((w) => (
                      <li key={w}>• {w}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-[#007BA7]/35 bg-[#050505] p-3.5 space-y-1.5">
                  <p className="font-semibold text-[#00A6D6]">Stronger Answer Blueprint</p>
                  <p className="text-[#F8FAFC] leading-relaxed">
                    {latestEvaluation.betterAnswer}
                  </p>
                </div>

                <Button onClick={handleNextQuestion} className="w-full" size="sm">
                  Next Question
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </CardContent>
            </Card>
          )}

          {!latestEvaluation && !loading && (
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <MessageSquareCheck className="h-4 w-4 text-[#00A6D6]" />
                  Recent Practice History
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2.5 text-xs">
                {state.interviewAttempts.slice(0, 3).map((att) => (
                  <div
                    key={att.id}
                    className="rounded-xl border border-white/[0.08] bg-[#050505] p-3 space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <Badge variant="neutral" className="text-[10px]">
                        {att.kind} • {att.company}
                      </Badge>
                      <span className="font-bold text-[#00A6D6] inline-flex items-center gap-1">
                        <CheckCircle2 className="h-3 w-3 text-[#00A6D6]" />
                        {att.evaluation.score}/100
                      </span>
                    </div>
                    <p className="text-[#A7B0BE] line-clamp-2">{att.questionText}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
