import { matchAllOpportunities } from "@/lib/engine/opportunity-matcher";
import { evaluateRoleMatch, findRoleByIdOrTitle } from "@/lib/engine/skill-matching";
import type { CareerOSState, NextBestAction } from "@/types/career";

export function deriveNextBestActions(state: CareerOSState): NextBestAction[] {
  const role = findRoleByIdOrTitle(state.profile.targetRoleId);
  const roleEval = evaluateRoleMatch(state.profile, state.skills, role);
  const topGap = roleEval.gaps.find((g) => g.status !== "met");
  const nextRoadmapNode =
    state.roadmapNodes.find((n) => n.status === "in_progress") ??
    state.roadmapNodes.find((n) => n.status === "not_started");
  const topProject = state.projects[0];
  const interviewApp = state.applications.find(
    (a) => a.status === "Interview" || a.status === "Assessment"
  );
  const topOpportunity = matchAllOpportunities(state.profile, state.skills)[0];

  const actions: NextBestAction[] = [];

  if (topGap || nextRoadmapNode) {
    const label = topGap?.skillName ?? nextRoadmapNode?.title ?? "Binary Trees & DSA";
    actions.push({
      id: `nba-skill-${label}`,
      title: `Complete ${label === "DSA" ? "Binary Trees & Core DSA" : label}`,
      description: topGap
        ? `Bridge ${topGap.skillName} (${topGap.currentLevel} → ${topGap.requiredLevel}) for ${role.title}.`
        : `Advance active roadmap milestone for ${role.title}.`,
      priority: "High",
      estimatedMinutes: 75,
      expectedImpact: "+4 readiness",
      actionLabel: "Start Task",
      actionType: "START_TASK",
      targetRoute: "/learn",
      targetId: nextRoadmapNode?.id,
    });
  }

  if (topProject) {
    const topImprovement =
      topProject.analysis?.improvements[0]?.recommendation ??
      "Add REST API validation, tests, and architecture README";
    actions.push({
      id: `nba-proj-${topProject.id}`,
      title: `Strengthen ${topProject.name}`,
      description: topImprovement,
      priority: "High",
      estimatedMinutes: 60,
      expectedImpact: "+3 readiness",
      actionLabel: "Improve Project",
      actionType: "IMPROVE_PROJECT",
      targetRoute: "/build",
      targetId: topProject.id,
    });
  }

  actions.push({
    id: "nba-identity-bullets",
    title: "Improve resume project bullets",
    description: `Align quantified project outcomes with ${role.title} ATS keywords.`,
    priority: "Medium",
    estimatedMinutes: 30,
    expectedImpact: "+2 readiness",
    actionLabel: "Improve",
    actionType: "IMPROVE_IDENTITY",
    targetRoute: "/identity",
  });

  if (interviewApp) {
    actions.push({
      id: `nba-int-${interviewApp.id}`,
      title: `Prepare for ${interviewApp.company} (${interviewApp.status})`,
      description: interviewApp.nextAction,
      priority: "High",
      estimatedMinutes: 45,
      expectedImpact: "+4 readiness",
      actionLabel: "Prepare",
      actionType: "PREPARE_INTERVIEW",
      targetRoute: "/interview",
    });
  } else if (topOpportunity) {
    actions.push({
      id: `nba-opp-${topOpportunity.opportunity.id}`,
      title: `Prepare for ${topOpportunity.opportunity.organization}`,
      description: `${topOpportunity.opportunity.title} (${topOpportunity.matchPercentage}% match, due ${topOpportunity.opportunity.deadline}).`,
      priority: "Medium",
      estimatedMinutes: 25,
      expectedImpact: "+3 readiness",
      actionLabel: "Apply",
      actionType: "PREPARE_OPPORTUNITY",
      targetRoute: "/opportunities",
    });
  }

  return actions.slice(0, 4);
}
