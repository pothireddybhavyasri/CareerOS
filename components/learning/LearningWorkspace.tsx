"use client";

import * as React from "react";
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  GraduationCap,
  Play,
  Plus,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Select } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { ModuleEmptyState } from "@/components/ui/state-views";
import { LEARNING_RESOURCES_CATALOG } from "@/data/resources";
import { useCareerOS } from "@/lib/context/CareerOSContext";
import { evaluateRoleMatch, findRoleByIdOrTitle } from "@/lib/engine/skill-matching";
import { cn } from "@/lib/utils/cn";
import type { SkillLevel } from "@/types/career";

export function LearningWorkspace({
  aiLearningSlot,
}: {
  aiLearningSlot?: React.ReactNode;
}) {
  const {
    state,
    upsertUserSkill,
    setLearningStatus,
    toggleLearningBookmark,
    pushNotification,
  } = useCareerOS();

  const [filterMode, setFilterMode] = React.useState<"recommended" | "all" | "bookmarked" | "completed">("recommended");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [newSkill, setNewSkill] = React.useState("");
  const [newLevel, setNewLevel] = React.useState<SkillLevel>("Beginner");

  const activeRole = React.useMemo(
    () => findRoleByIdOrTitle(state.profile.targetRoleId),
    [state.profile.targetRoleId]
  );

  const roleEvaluation = React.useMemo(
    () => evaluateRoleMatch(state.profile, state.skills, activeRole),
    [state.profile, state.skills, activeRole]
  );

  const progressMap = React.useMemo(() => {
    const map = new Map(state.learningProgress.map((p) => [p.resourceId, p]));
    return map;
  }, [state.learningProgress]);

  const gapSkillIds = React.useMemo(
    () => new Set(roleEvaluation.gaps.filter((g) => g.status !== "met").map((g) => g.skillId)),
    [roleEvaluation.gaps]
  );

  const prioritizedResources = React.useMemo(() => {
    return LEARNING_RESOURCES_CATALOG.filter((res) => {
      const p = progressMap.get(res.id);
      if (filterMode === "bookmarked" && !p?.bookmarked) return false;
      if (filterMode === "completed" && p?.status !== "completed") return false;
      if (filterMode === "recommended") {
        const matchesGap = gapSkillIds.has(res.skillId);
        const matchesRoleSkill = activeRole.requiredSkills.some(
          (r) => r.skillId === res.skillId
        );
        if (!matchesGap && !matchesRoleSkill) return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          res.title.toLowerCase().includes(q) ||
          res.skillName.toLowerCase().includes(q) ||
          res.source.toLowerCase().includes(q)
        );
      }
      return true;
    }).sort((a, b) => {
      const aGap = gapSkillIds.has(a.skillId) ? 1 : 0;
      const bGap = gapSkillIds.has(b.skillId) ? 1 : 0;
      return bGap - aGap;
    });
  }, [filterMode, searchQuery, progressMap, gapSkillIds, activeRole.requiredSkills]);

  const totalMinutesLogged = state.learningProgress.reduce(
    (sum, item) => sum + item.minutesLogged,
    0
  );
  const completedCount = state.learningProgress.filter(
    (item) => item.status === "completed"
  ).length;

  const reactPath = LEARNING_RESOURCES_CATALOG.find(
    (r) => r.id === "res-react-advanced"
  )?.pathSteps ?? [];

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkill.trim()) return;
    upsertUserSkill(newSkill, newLevel);
    setNewSkill("");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge variant="cyan">03 • Learn &amp; Upskill</Badge>
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
            Skill Gaps &amp; Personalized Learning
          </h1>
          <p className="mt-1 text-sm text-[#A7B0BE]">
            What should I learn? Every resource explains why it bridges a gap for{" "}
            <span className="font-semibold text-[#00A6D6]">{activeRole.title}</span>.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-[#0A0A0A] px-4 py-2.5 text-xs">
          <div>
            <p className="text-[#A7B0BE]">Logged Study</p>
            <p className="font-bold text-white">{(totalMinutesLogged / 60).toFixed(1)} hrs</p>
          </div>
          <div className="h-6 w-px bg-[#111111]" />
          <div>
            <p className="text-[#A7B0BE]">Completed</p>
            <p className="font-bold text-[#00A6D6]">{completedCount} resources</p>
          </div>
        </div>
      </div>

      {/* Skill Gap Analyzer + Quick Skill Updater */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <GraduationCap className="h-4 w-4 text-[#00A6D6]" />
              Active Skill Gaps for {activeRole.title}
            </CardTitle>
            <CardDescription>
              Update your proficiency as you practice — CareerOS recalculates your gaps, roadmap, and readiness immediately.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {roleEvaluation.gaps.map((gap) => (
              <div
                key={gap.skillId}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#050505] px-3.5 py-2.5 text-xs"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-white">{gap.skillName}</span>
                    <Badge
                      variant={
                        gap.status === "met"
                          ? "success"
                          : gap.status === "upgrade"
                          ? "warning"
                          : "danger"
                      }
                      className="text-[10px]"
                    >
                      {gap.status === "met"
                        ? "Target Met"
                        : gap.status === "upgrade"
                        ? `${gap.currentLevel} → ${gap.requiredLevel}`
                        : `Missing → ${gap.requiredLevel}`}
                    </Badge>
                  </div>
                  <p className="mt-0.5 text-[11px] text-[#A7B0BE]">
                    Importance weight: {gap.weight}/10
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  {(["Beginner", "Intermediate", "Advanced"] as SkillLevel[]).map(
                    (lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => {
                          upsertUserSkill(gap.skillName, lvl);
                          pushNotification({
                            title: `Skill updated: ${gap.skillName}`,
                            description: `Proficiency set to ${lvl}. Readiness and skill gaps recalculated.`,
                            priority: "low",
                            category: "skill",
                            actionLabel: "View Dashboard",
                            actionRoute: "/dashboard",
                          });
                        }}
                        className={cn(
                          "rounded-lg border px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer",
                          gap.currentLevel === lvl
                            ? "border-[#00A6D6] bg-[#007BA7]/25 text-[#7DD3FC]"
                            : "border-white/[0.08] bg-[#0A0A0A] text-[#A7B0BE] hover:text-white"
                        )}
                      >
                        {lvl}
                      </button>
                    )
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Right: Structured Path + Add Custom Skill */}
        <div className="lg:col-span-5 space-y-5">
          <Card className="border-[#007BA7]/35 bg-[#0A0A0A]">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">
                Example Structured Path: React (Intermediate → Advanced)
              </CardTitle>
              <CardDescription>
                Step-by-step progression from fundamentals to production proof.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {reactPath.map((step, i) => (
                <div
                  key={step}
                  className="flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-[#050505] px-3 py-2 text-xs"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#007BA7]/20 text-[10px] font-bold text-[#00A6D6]">
                    {i + 1}
                  </span>
                  <span className="text-[#F8FAFC]">{step}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Log Additional Skill</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAddSkill} className="flex flex-col sm:flex-row gap-2">
                <Input
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  placeholder="e.g. Docker, TypeScript"
                  aria-label="Skill name"
                />
                <Select
                  value={newLevel}
                  onChange={(e) => setNewLevel(e.target.value as SkillLevel)}
                  aria-label="Skill level"
                  className="sm:w-36"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </Select>
                <Button type="submit" size="md" className="shrink-0">
                  <Plus className="h-4 w-4" />
                  Add
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* AI Personalized Learning Slot */}
      {aiLearningSlot}

      {/* Filter & Search Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "recommended", label: `Matched to ${activeRole.title}` },
            { id: "all", label: `All Catalog (${LEARNING_RESOURCES_CATALOG.length})` },
            { id: "bookmarked", label: "Bookmarked" },
            { id: "completed", label: "Completed" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterMode(tab.id as typeof filterMode)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                filterMode === tab.id
                  ? "border-[#00A6D6] bg-[#007BA7]/20 text-white"
                  : "border-white/[0.08] bg-[#0A0A0A] text-[#A7B0BE] hover:text-white"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <Input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search resources or skills..."
          className="sm:w-64"
          aria-label="Search learning resources"
        />
      </div>

      {/* Resource Cards */}
      {prioritizedResources.length === 0 ? (
        <ModuleEmptyState
          title="No matching learning resources"
          description="Try switching back to the matched role filter or clearing your search query."
          actionLabel="Show All Resources"
          onAction={() => {
            setFilterMode("all");
            setSearchQuery("");
          }}
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {prioritizedResources.map((res) => {
            const prog = progressMap.get(res.id);
            const status = prog?.status ?? "not_started";
            const bookmarked = prog?.bookmarked ?? false;
            const closesGap = gapSkillIds.has(res.skillId);

            return (
              <Card key={res.id} className="flex flex-col justify-between">
                <CardContent className="p-5 space-y-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      <Badge variant={closesGap ? "cyan" : "default"}>
                        {res.skillName}
                      </Badge>
                      <Badge variant="neutral">{res.difficulty}</Badge>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleLearningBookmark(res.id)}
                      aria-label={bookmarked ? "Remove bookmark" : "Bookmark resource"}
                      className={cn(
                        "rounded-lg p-1.5 transition-colors cursor-pointer",
                        bookmarked
                          ? "text-[#FF4F8B] bg-[#FF2D75]/15"
                          : "text-[#A7B0BE] hover:bg-[#111111] hover:text-white"
                      )}
                    >
                      <Bookmark className="h-4 w-4" />
                    </button>
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-white leading-snug">
                      {res.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#A7B0BE]">
                      {res.source} • {res.type} •{" "}
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {res.durationMinutes} min
                      </span>
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#007BA7]/30 bg-[#050505] p-3 text-xs space-y-1">
                    <p className="font-semibold text-[#00A6D6]">
                      Why am I learning this?
                    </p>
                    <p className="text-[#A7B0BE] leading-relaxed">
                      {closesGap
                        ? `${res.reasonTemplate} Directly reduces your ${res.skillName} gap for ${activeRole.title}.`
                        : res.reasonTemplate}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[11px] text-[#A7B0BE]">
                      <span>Status: {status.replace("_", " ")}</span>
                      <span>{prog?.minutesLogged ?? 0}m logged</span>
                    </div>
                    <Progress
                      value={
                        status === "completed"
                          ? 100
                          : status === "in_progress"
                          ? 55
                          : 0
                      }
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div className="flex gap-2">
                      {status !== "in_progress" && status !== "completed" && (
                        <Button
                          size="sm"
                          variant="cyan"
                          onClick={() => setLearningStatus(res.id, "in_progress", 25)}
                        >
                          <Play className="h-3.5 w-3.5" />
                          Start
                        </Button>
                      )}
                      {status !== "completed" ? (
                        <Button
                          size="sm"
                          onClick={() =>
                            setLearningStatus(res.id, "completed", res.durationMinutes)
                          }
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Complete
                        </Button>
                      ) : (
                        <Badge variant="success">
                          <CheckCircle2 className="h-3 w-3" />
                          Completed
                        </Badge>
                      )}
                    </div>
                    <a
                      href={res.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[#A7B0BE] hover:text-[#00A6D6]"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      Open
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
