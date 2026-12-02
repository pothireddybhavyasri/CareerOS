"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  Bookmark,
  Briefcase,
  Calendar,
  CheckCircle2,
  MapPin,
  Sparkles,
  Target,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { ModuleEmptyState } from "@/components/ui/state-views";
import { useCareerOS } from "@/lib/context/CareerOSContext";
import { matchAllOpportunities } from "@/lib/engine/opportunity-matcher";
import { cn } from "@/lib/utils/cn";
import type { OpportunityCategory, OpportunityMatch } from "@/types/career";

const CATEGORIES: Array<"All" | OpportunityCategory> = [
  "All",
  "Internships",
  "Jobs",
  "Hackathons",
  "Competitions",
  "Scholarships",
  "Events",
];

export function OpportunitiesWorkspace({
  onPrepareOpportunity,
  prepModalSlot,
}: {
  onPrepareOpportunity?: (match: OpportunityMatch) => void;
  prepModalSlot?: React.ReactNode;
}) {
  const router = useRouter();
  const {
    state,
    addApplication,
    toggleBookmarkOpportunity,
    pushNotification,
  } = useCareerOS();

  const [category, setCategory] = React.useState<"All" | OpportunityCategory>("All");
  const [search, setSearch] = React.useState("");
  const [trackedIds, setTrackedIds] = React.useState<Set<string>>(
    () =>
      new Set(
        state.applications
          .map((a) => a.opportunityId)
          .filter((id): id is string => Boolean(id))
      )
  );

  const matches = React.useMemo(
    () => matchAllOpportunities(state.profile, state.skills),
    [state.profile, state.skills]
  );

  const filtered = React.useMemo(() => {
    return matches.filter((m) => {
      if (category !== "All" && m.opportunity.category !== category) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          m.opportunity.title.toLowerCase().includes(q) ||
          m.opportunity.organization.toLowerCase().includes(q) ||
          m.opportunity.requiredSkills.some((s) => s.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [matches, category, search]);

  const handleTrackOpportunity = (match: OpportunityMatch) => {
    addApplication({
      company: match.opportunity.organization,
      role: match.opportunity.title,
      appliedDate: new Date().toISOString().slice(0, 10),
      deadline: match.opportunity.deadline,
      resumeVersion: state.resumeVersions[0]?.name ?? "SWE-v2.1",
      atsScore: match.matchPercentage,
      notes: `Matched via CareerOS Opportunities (${match.matchPercentage}% skill fit).`,
      status: "Saved",
      nextAction: match.howToPrepare[0] ?? "Review role requirements",
      opportunityId: match.opportunity.id,
    });
    setTrackedIds((prev) => new Set(prev).add(match.opportunity.id));
    pushNotification({
      title: `Saved to Application Tracker: ${match.opportunity.organization}`,
      description: `${match.opportunity.title} added with ${match.matchPercentage}% match.`,
      priority: "low",
      category: "opportunity",
      actionLabel: "Open Tracker",
      actionRoute: "/applications",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge variant="success">05 • Opportunities</Badge>
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
            Opportunities Marketplace
          </h1>
          <p className="mt-1 text-sm text-[#A7B0BE]">
            Where can I participate? Transparent skill matching across demo internships, jobs, hackathons, competitions, scholarships, and events.
          </p>
        </div>
        <Badge variant="violet">
          All listings below are clearly marked Demo Opportunity
        </Badge>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-medium transition-colors cursor-pointer",
                category === cat
                  ? "border-[#00A6D6] bg-[#007BA7]/20 text-white"
                  : "border-white/[0.08] bg-[#0A0A0A] text-[#A7B0BE] hover:text-white"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search company, role, or skill..."
          className="sm:w-64"
          aria-label="Search opportunities"
        />
      </div>

      {filtered.length === 0 ? (
        <ModuleEmptyState
          title="No opportunities match your filter"
          description="Clear your search text or switch back to All categories to view all 22 matched demo opportunities."
          actionLabel="Reset Filters"
          onAction={() => {
            setCategory("All");
            setSearch("");
          }}
          icon={<Target className="h-5 w-5" />}
        />
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          {filtered.map((m) => {
            const opp = m.opportunity;
            const bookmarked = state.bookmarkedOpportunityIds.includes(opp.id);
            const tracked = trackedIds.has(opp.id);

            return (
              <Card key={opp.id} className="flex flex-col justify-between">
                <CardHeader className="pb-3">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Badge variant="neutral">Demo Opportunity</Badge>
                        <Badge>{opp.category}</Badge>
                        <Badge variant="violet">{opp.mode}</Badge>
                      </div>
                      <CardTitle className="text-lg pt-1">{opp.title}</CardTitle>
                      <p className="text-xs font-medium text-[#00A6D6]">
                        {opp.organization}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="text-right">
                        <span className="text-xl font-extrabold text-[#00A6D6]">
                          {m.matchPercentage}%
                        </span>
                        <p className="text-[10px] text-[#A7B0BE]">Match</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleBookmarkOpportunity(opp.id)}
                        aria-label={bookmarked ? "Remove bookmark" : "Bookmark opportunity"}
                        className={cn(
                          "rounded-lg p-1.5 transition-colors cursor-pointer",
                          bookmarked
                            ? "bg-[#FF2D75]/15 text-[#FF4F8B]"
                            : "text-[#A7B0BE] hover:bg-[#111111] hover:text-white"
                        )}
                      >
                        <Bookmark className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <Progress value={m.matchPercentage} className="mt-2" />
                </CardHeader>

                <CardContent className="space-y-4 text-xs">
                  <div className="flex flex-wrap items-center gap-4 text-[#A7B0BE]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" /> {opp.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" /> Deadline: {opp.deadline}
                    </span>
                  </div>

                  {/* Matched vs Missing */}
                  <div className="grid gap-2 sm:grid-cols-2">
                    <div className="rounded-xl border border-white/[0.08] bg-[#050505] p-3 space-y-1.5">
                      <p className="font-semibold text-[#00A6D6]">Matched Skills</p>
                      <div className="flex flex-wrap gap-1">
                        {m.matchedSkills.length > 0 ? (
                          m.matchedSkills.map((sk) => (
                            <Badge key={sk} variant="success" className="text-[10px]">
                              {sk}
                            </Badge>
                          ))
                        ) : (
                          <span className="text-[#6B7280]">None yet</span>
                        )}
                      </div>
                    </div>
                    <div className="rounded-xl border border-white/[0.08] bg-[#050505] p-3 space-y-1.5">
                      <p className="font-semibold text-[#FF4F8B]">Missing / To Improve</p>
                      <div className="flex flex-wrap gap-1">
                        {m.missingSkills.length > 0 ? (
                          m.missingSkills.map((sk) => (
                            <Badge key={sk} variant="warning" className="text-[10px]">
                              {sk}
                            </Badge>
                          ))
                        ) : (
                          <Badge variant="success" className="text-[10px]">
                            Full overlap!
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Explainable sections */}
                  <div className="rounded-xl border border-white/[0.08] bg-[#050505] p-3.5 space-y-2">
                    <div>
                      <p className="font-semibold text-white">Why this matches you</p>
                      <p className="text-[#A7B0BE]">{m.whyMatches}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#FF4F8B]">What should you improve?</p>
                      <p className="text-[#A7B0BE]">{m.whatToImprove}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#00A6D6]">How should you prepare?</p>
                      <ul className="space-y-0.5 text-[#A7B0BE]">
                        {m.howToPrepare.map((step) => (
                          <li key={step}>• {step}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <Button
                      size="sm"
                      onClick={() =>
                        onPrepareOpportunity
                          ? onPrepareOpportunity(m)
                          : router.push("/interview")
                      }
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Prepare for this
                    </Button>

                    {tracked ? (
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => router.push("/applications")}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#00A6D6]" />
                        Tracked in Pipeline
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleTrackOpportunity(m)}
                      >
                        <Briefcase className="h-3.5 w-3.5" />
                        Track Application
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {prepModalSlot}
    </div>
  );
}
