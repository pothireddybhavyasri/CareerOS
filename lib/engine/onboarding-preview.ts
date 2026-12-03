import { DEMO_STUDENT_PROFILE } from "@/data/demo-profile";
import { generateRoadmapForRole } from "@/lib/engine/roadmap-generator";
import { resolveUserSkill } from "@/lib/engine/state-transitions";
import {
  computeAllCareerMatches,
  evaluateRoleMatch,
  findRoleByIdOrTitle,
} from "@/lib/engine/skill-matching";
import type { SkillLevel, StudentProfile, UserSkill } from "@/types/career";

export interface OnboardingSkillInput {
  name: string;
  level: SkillLevel;
}

export interface OnboardingPreviewMetrics {
  readiness: number;
  topMatches: Array<{ role: string; match: number }>;
  topGaps: string[];
  initialRoadmap: string[];
  firstActions: string[];
}

/**
 * Computes live career readiness preview, top role matches, skill gaps,
 * roadmap preview, and first actions during Onboarding Step 5 using the
 * shared matching and roadmap engines (no hardcoded role branch logic).
 */
export function computeOnboardingPreview(
  skillsInput: OnboardingSkillInput[],
  targetRoleTitle?: string,
  interestsInput?: string[]
): OnboardingPreviewMetrics {
  const userSkills: UserSkill[] = skillsInput
    .map((s) => resolveUserSkill(s.name, s.level))
    .filter((s): s is UserSkill => s !== null);

  const targetRole = findRoleByIdOrTitle(targetRoleTitle ?? "Software Engineer");
  const tempProfile: StudentProfile = {
    ...DEMO_STUDENT_PROFILE,
    targetRoleId: targetRole.id,
    targetRoleTitle: targetRole.title,
    interests: interestsInput && interestsInput.length > 0 ? interestsInput : DEMO_STUDENT_PROFILE.interests,
  };

  const targetMatch = evaluateRoleMatch(tempProfile, userSkills, targetRole);
  const allMatches = computeAllCareerMatches(tempProfile, userSkills);
  const roadmap = generateRoadmapForRole(targetRole.id, userSkills);

  const advCount = userSkills.filter((s) => s.level === "Advanced").length;
  const intCount = userSkills.filter((s) => s.level === "Intermediate").length;
  const readiness = Math.min(
    88,
    Math.max(
      36,
      Math.round(
        24 +
          targetMatch.matchPercentage * 0.35 +
          Math.min(20, userSkills.length * 2) +
          advCount * 3 +
          intCount * 1.5
      )
    )
  );

  // Ensure the selected target role is represented in the top preview matches alongside top role alternatives
  const topThree = allMatches.slice(0, 3);
  const hasTargetInTop = topThree.some((m) => m.role.id === targetRole.id);
  const orderedMatches = hasTargetInTop
    ? topThree
    : [targetMatch, ...allMatches.filter((m) => m.role.id !== targetRole.id).slice(0, 2)];

  const gapItems = targetMatch.gaps.filter((g) => g.status !== "met");
  const topGaps =
    gapItems.length > 0
      ? gapItems.slice(0, 3).map((g) => g.skillName)
      : ["System Design Case Studies", "Automated Testing & CI/CD", "Mock Technical Interviews"];

  const initialRoadmap = roadmap.slice(0, 5).map((node) => node.title);

  const activeMilestones = roadmap
    .filter((n) => n.status !== "completed")
    .slice(0, 3);

  const firstActions =
    activeMilestones.length > 0
      ? activeMilestones.map(
          (node) => `${node.title} — ${Math.max(30, Math.round(node.estimatedHours * 10))} min`
        )
      : [
          `Review ${targetRole.title} mock interview questions — 45 min`,
          "Optimize GitHub portfolio README metrics — 30 min",
          "Explore top-matched internship openings — 20 min",
        ];

  return {
    readiness,
    topMatches: orderedMatches.map((m) => ({
      role: m.role.title,
      match: m.matchPercentage,
    })),
    topGaps,
    initialRoadmap,
    firstActions,
  };
}
