import { computeIdentityStrength } from "@/lib/engine/identity-score";
import { evaluateRoleMatch, findRoleByIdOrTitle } from "@/lib/engine/skill-matching";
import type { CareerOSState, ReadinessBreakdown } from "@/types/career";

/**
 * Deterministic CareerOS Readiness heuristic:
 * Skills 25% + Learning 15% + Projects 20% + Identity 10% + Applications 15% + Interview Prep 15%.
 * Always labeled "AI-assisted progress indicator".
 */
export function computeCareerReadiness(state: CareerOSState): ReadinessBreakdown {
  const role = findRoleByIdOrTitle(state.profile.targetRoleId);
  const roleMatch = evaluateRoleMatch(state.profile, state.skills, role);

  // 1. Skills (0-100) -> 25%
  const skillsScore = Math.min(100, Math.max(20, roleMatch.matchPercentage));

  // 2. Learning (0-100) -> 15% (completed roadmap nodes + completed/active learning resources)
  const completedNodes = state.roadmapNodes.filter(
    (n) => n.status === "completed"
  ).length;
  const activeNodes = state.roadmapNodes.filter(
    (n) => n.status === "in_progress"
  ).length;
  const roadmapPart =
    state.roadmapNodes.length > 0
      ? ((completedNodes + activeNodes * 0.4) / state.roadmapNodes.length) * 60
      : 20;
  const completedResources = state.learningProgress.filter(
    (l) => l.status === "completed"
  ).length;
  const inProgressResources = state.learningProgress.filter(
    (l) => l.status === "in_progress"
  ).length;
  const resourcePart = Math.min(40, completedResources * 14 + inProgressResources * 7);
  const learningScore = Math.min(100, Math.round(roadmapPart + resourcePart));

  // 3. Projects (0-100) -> 20%
  const projectScores = state.projects.map((p) =>
    p.analysis
      ? (p.analysis.technicalDepth +
          p.analysis.resumeValue +
          p.analysis.interviewValue) /
        3
      : 68
  );
  const avgProjectQuality =
    projectScores.length > 0
      ? projectScores.reduce((a, b) => a + b, 0) / projectScores.length
      : 0;
  const projectsScore = Math.min(
    100,
    Math.round(Math.min(35, state.projects.length * 12) + avgProjectQuality * 0.65)
  );

  // 4. Professional Identity (0-100) -> 10%
  const identityScore = computeIdentityStrength(
    state.profile,
    state.skills,
    state.projects
  ).score;

  // 5. Applications (0-100) -> 15%
  const appPoints = state.applications.reduce((sum, app) => {
    if (app.status === "Offer") return sum + 40;
    if (app.status === "Final Round" || app.status === "Interview") return sum + 28;
    if (app.status === "Assessment") return sum + 20;
    if (app.status === "Applied") return sum + 14;
    if (app.status === "Saved") return sum + 8;
    return sum + 4;
  }, 0);
  const applicationsScore = Math.min(100, Math.round(appPoints));

  // 6. Interview Preparation (0-100) -> 15%
  const avgInterview =
    state.interviewAttempts.length > 0
      ? state.interviewAttempts.reduce((s, a) => s + a.evaluation.score, 0) /
        state.interviewAttempts.length
      : 45;
  const interviewScore = Math.min(
    100,
    Math.round(
      Math.min(25, state.interviewAttempts.length * 8) + avgInterview * 0.75
    )
  );

  const overall = Math.min(
    99,
    Math.round(
      skillsScore * 0.25 +
        learningScore * 0.15 +
        projectsScore * 0.2 +
        identityScore * 0.1 +
        applicationsScore * 0.15 +
        interviewScore * 0.15
    )
  );

  const stageLabel =
    overall >= 80
      ? "Interview & Offer Ready"
      : overall >= 62
      ? "Active Portfolio & Pipeline Stage"
      : overall >= 45
      ? "Foundation & Skill Building"
      : "Career Discovery Stage";

  return {
    overall,
    skillsScore,
    learningScore,
    projectsScore,
    identityScore,
    applicationsScore,
    interviewScore,
    stageLabel,
    indicatorNote: "AI-assisted progress indicator",
  };
}
