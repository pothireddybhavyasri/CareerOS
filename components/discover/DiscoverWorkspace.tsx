"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Compass,
  GitBranch,
  Sparkles,
  Target,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCareerOS } from "@/lib/context/CareerOSContext";
import {
  computeAllCareerMatches,
  type CareerMatchResult,
} from "@/lib/engine/skill-matching";
import { cn } from "@/lib/utils/cn";
import type { StudentProfile } from "@/types/career";

const WORK_STYLES: StudentProfile["preferredWorkStyle"][] = [
  "Builder",
  "Researcher",
  "Analyst",
  "Hybrid",
  "Collaborator",
];

export function DiscoverWorkspace({
  aiSlot,
}: {
  aiSlot?: (selectedRole: CareerMatchResult) => React.ReactNode;
}) {
  const { state, updateProfile, switchTargetRole } = useCareerOS();
  const [selectedCategory, setSelectedCategory] = React.useState<string>("All");
  const [expandedCardTab, setExpandedCardTab] = React.useState<
    Record<string, "why" | "missing" | "how">
  >({});

  const [interestsInput, setInterestsInput] = React.useState(
    state.profile.interests.join(", ")
  );
  const [strengthsInput, setStrengthsInput] = React.useState(
    state.profile.strengths.join(", ")
  );
  const [subjectsInput, setSubjectsInput] = React.useState(
    state.profile.preferredSubjects.join(", ")
  );

  React.useEffect(() => {
    setInterestsInput(state.profile.interests.join(", "));
    setStrengthsInput(state.profile.strengths.join(", "));
    setSubjectsInput(state.profile.preferredSubjects.join(", "));
  }, [state.profile.interests, state.profile.strengths, state.profile.preferredSubjects]);

  const matches = React.useMemo(
    () => computeAllCareerMatches(state.profile, state.skills),
    [state.profile, state.skills]
  );

  const categories = ["All", "Software Engineering", "AI/ML", "Data", "Cloud/DevOps", "Product", "Design", "Cybersecurity", "Research"];

  const filteredMatches =
    selectedCategory === "All"
      ? matches
      : matches.filter((m) => m.role.category === selectedCategory);

  const activeTargetMatch =
    matches.find((m) => m.role.id === state.profile.targetRoleId) ?? matches[0];

  const handleApplyDiscoveryInputs = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      interests: interestsInput.split(",").map((s) => s.trim()).filter(Boolean),
      strengths: strengthsInput.split(",").map((s) => s.trim()).filter(Boolean),
      preferredSubjects: subjectsInput.split(",").map((s) => s.trim()).filter(Boolean),
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge variant="cyan">01 • Discover</Badge>
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
            Career Discovery &amp; Fit Engine
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Where should I start? Inspect how your skills, interests, and strengths align across 15 career tracks.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/roadmap">
            <Button variant="secondary" size="sm">
              <GitBranch className="h-3.5 w-3.5" />
              Open Active Roadmap
            </Button>
          </Link>
        </div>
      </div>

      {/* Discovery Inputs Panel */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Compass className="h-4 w-4 text-cyan-300" />
            Discovery Signal Inputs
          </CardTitle>
          <CardDescription>
            Adjusting your discovery signals recalculates match scores deterministically across every role.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleApplyDiscoveryInputs} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="space-y-1.5">
              <Label htmlFor="disc-interests">Interests</Label>
              <Input
                id="disc-interests"
                value={interestsInput}
                onChange={(e) => setInterestsInput(e.target.value)}
                placeholder="AI, Full Stack Development, DSA"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="disc-strengths">Strengths</Label>
              <Input
                id="disc-strengths"
                value={strengthsInput}
                onChange={(e) => setStrengthsInput(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="disc-subjects">Preferred Subjects</Label>
              <Input
                id="disc-subjects"
                value={subjectsInput}
                onChange={(e) => setSubjectsInput(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="disc-workstyle">Preferred Work Style</Label>
              <Select
                id="disc-workstyle"
                value={state.profile.preferredWorkStyle}
                onChange={(e) =>
                  updateProfile({
                    preferredWorkStyle: e.target.value as StudentProfile["preferredWorkStyle"],
                  })
                }
              >
                {WORK_STYLES.map((ws) => (
                  <option key={ws} value={ws}>
                    {ws}
                  </option>
                ))}
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="disc-industry">Industry Preference</Label>
              <Input
                id="disc-industry"
                value={state.profile.preferredIndustry}
                onChange={(e) => updateProfile({ preferredIndustry: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="disc-goals">Career Goal</Label>
              <Textarea
                id="disc-goals"
                className="min-h-[40px] h-10 py-2"
                value={state.profile.goals}
                onChange={(e) => updateProfile({ goals: e.target.value })}
              />
            </div>
            <div className="sm:col-span-2 lg:col-span-3 flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap gap-1.5 text-xs text-slate-400">
                <span>Active skills ({state.skills.length}):</span>
                {state.skills.slice(0, 7).map((s) => (
                  <Badge key={s.skillId} variant="neutral" className="text-[10px]">
                    {s.name} ({s.level})
                  </Badge>
                ))}
              </div>
              <Button type="submit" size="sm">
                <Sparkles className="h-3.5 w-3.5" />
                Recalculate Career Matches
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* AI Career Recommendation Slot */}
      {aiSlot && activeTargetMatch && aiSlot(activeTargetMatch)}

      {/* Category Filter */}
      <div className="flex flex-wrap gap-1.5">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-medium transition-colors cursor-pointer",
              selectedCategory === cat
                ? "border-indigo-400 bg-indigo-500/20 text-white"
                : "border-slate-800 bg-[#0b1020] text-slate-400 hover:text-slate-200"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Career Match Cards */}
      <div className="grid gap-5 lg:grid-cols-2">
        {filteredMatches.map((match) => {
          const isTarget = match.role.id === state.profile.targetRoleId;
          const activeTab = expandedCardTab[match.role.id] ?? "why";

          return (
            <Card
              key={match.role.id}
              className={cn(
                "flex flex-col justify-between transition-colors",
                isTarget && "border-cyan-400/50 bg-[#0b1328]"
              )}
            >
              <CardHeader className="pb-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <Badge variant={isTarget ? "cyan" : "default"}>
                        {match.role.category}
                      </Badge>
                      {isTarget && (
                        <Badge variant="success">Active Target Role</Badge>
                      )}
                    </div>
                    <CardTitle className="mt-2 text-xl">
                      {match.role.title}
                    </CardTitle>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-extrabold text-cyan-300">
                      {match.matchPercentage}%
                    </span>
                    <p className="text-[11px] text-slate-400">match</p>
                  </div>
                </div>
                <Progress value={match.matchPercentage} className="mt-2" />
                <CardDescription className="pt-2">
                  {match.role.summary}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-indigo-400" />
                    Est. prep: <strong>{match.estimatedPrepWeeks} weeks</strong>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Target className="h-3.5 w-3.5 text-cyan-400" />
                    Next: <strong>{match.nextActionText}</strong>
                  </span>
                </div>

                {/* Why / Missing / How tabs */}
                <Tabs
                  value={activeTab}
                  onValueChange={(val) =>
                    setExpandedCardTab((prev) => ({
                      ...prev,
                      [match.role.id]: val as "why" | "missing" | "how",
                    }))
                  }
                >
                  <TabsList>
                    <TabsTrigger value="why">Why this career?</TabsTrigger>
                    <TabsTrigger value="missing">What&apos;s missing?</TabsTrigger>
                    <TabsTrigger value="how">How do I get there?</TabsTrigger>
                  </TabsList>

                  <TabsContent value="why" className="space-y-2.5 text-xs">
                    <p className="text-slate-300 leading-relaxed">{match.whyItFits}</p>
                    <div>
                      <p className="text-slate-400 mb-1.5">Matching skills:</p>
                      <div className="flex flex-wrap gap-1.5">
                        {match.matchingSkills.length > 0 ? (
                          match.matchingSkills.map((sk) => (
                            <Badge key={sk} variant="success">
                              <CheckCircle2 className="h-3 w-3" />
                              {sk}
                            </Badge>
                          ))
                        ) : (
                          <span className="text-slate-500">Fresh track — build core skills below</span>
                        )}
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="missing" className="space-y-2 text-xs">
                    <p className="text-slate-400">Skills to acquire or level up:</p>
                    <div className="flex flex-wrap gap-1.5">
                      {match.missingSkills.length > 0 ? (
                        match.missingSkills.map((sk) => (
                          <Badge key={sk} variant="warning">
                            {sk}
                          </Badge>
                        ))
                      ) : (
                        <Badge variant="success">All core skill targets met!</Badge>
                      )}
                    </div>
                  </TabsContent>

                  <TabsContent value="how" className="space-y-2 text-xs text-slate-300">
                    <p className="font-medium text-white">Recommended execution path:</p>
                    <ul className="space-y-1 list-disc pl-4 text-slate-300">
                      <li>Priority action: {match.nextActionText}</li>
                      <li>Build: {match.role.recommendedProjects[0]}</li>
                      <li>Interview focus: {match.role.interviewFocus.slice(0, 3).join(", ")}</li>
                    </ul>
                  </TabsContent>
                </Tabs>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-3">
                  <Button
                    size="sm"
                    variant={isTarget ? "secondary" : "primary"}
                    disabled={isTarget}
                    onClick={() => switchTargetRole(match.role.id)}
                  >
                    {isTarget ? "Current Target Role" : "Set as Target Role"}
                  </Button>
                  <Link href="/roadmap">
                    <Button size="sm" variant="ghost">
                      View Roadmap
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
