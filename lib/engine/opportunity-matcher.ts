import { OPPORTUNITIES_CATALOG } from "@/data/opportunities";
import type {
  Opportunity,
  OpportunityMatch,
  StudentProfile,
  UserSkill,
} from "@/types/career";

export function matchOpportunityToStudent(
  opportunity: Opportunity,
  profile: StudentProfile,
  userSkills: UserSkill[]
): OpportunityMatch {
  const userSkillNames = new Set(userSkills.map((s) => s.name.toLowerCase()));
  const matchedSkills: string[] = [];
  const missingSkills: string[] = [];

  for (const req of opportunity.requiredSkills) {
    const normalized = req.toLowerCase();
    const hasMatch =
      userSkillNames.has(normalized) ||
      (normalized.includes("rest") && userSkillNames.has("javascript")) ||
      (normalized.includes("oop") && userSkillNames.has("java"));
    if (hasMatch) {
      matchedSkills.push(req);
    } else {
      missingSkills.push(req);
    }
  }

  const skillRatio =
    opportunity.requiredSkills.length > 0
      ? matchedSkills.length / opportunity.requiredSkills.length
      : 0.5;

  const roleAligned = opportunity.targetRoleTags.some(
    (tag) =>
      tag.toLowerCase() === profile.targetRoleTitle.toLowerCase() ||
      tag.toLowerCase().includes(profile.targetRoleTitle.toLowerCase()) ||
      profile.targetRoleTitle.toLowerCase().includes(tag.toLowerCase())
  );

  const companyTargetBonus = profile.targetCompanies.some(
    (c) => c.toLowerCase() === opportunity.organization.toLowerCase()
  )
    ? 6
    : 0;

  const rawScore = Math.round(
    Math.min(
      96,
      Math.max(25, skillRatio * 74 + (roleAligned ? 16 : 4) + companyTargetBonus)
    )
  );

  const whyMatches =
    matchedSkills.length > 0
      ? `Matches your ${matchedSkills.slice(0, 3).join(", ")} skills${roleAligned ? ` and aligns directly with your ${profile.targetRoleTitle} goal` : ""}.`
      : `Good stretch opportunity to expand beyond your current stack into ${opportunity.category.toLowerCase()}.`;

  const whatToImprove =
    missingSkills.length > 0
      ? `Prioritize ${missingSkills.slice(0, 2).join(" and ")} before applying or interviewing.`
      : "Focus on project storytelling and timed mock practice to stand out.";

  const howToPrepare = [
    missingSkills[0]
      ? `Complete a focused module on ${missingSkills[0]} in Learn & Upskill.`
      : `Review core ${opportunity.requiredSkills[0] ?? "engineering"} patterns.`,
    `Tailor one bullet from your top project toward ${opportunity.organization}'s problem domain.`,
    `Run 2 ${opportunity.category === "Hackathons" ? "architecture pitch" : "technical interview"} drills before ${opportunity.deadline}.`,
  ];

  return {
    opportunity,
    matchPercentage: rawScore,
    matchedSkills,
    missingSkills,
    whyMatches,
    whatToImprove,
    howToPrepare,
  };
}

export function matchAllOpportunities(
  profile: StudentProfile,
  userSkills: UserSkill[]
): OpportunityMatch[] {
  return OPPORTUNITIES_CATALOG.map((opp) =>
    matchOpportunityToStudent(opp, profile, userSkills)
  ).sort((a, b) => b.matchPercentage - a.matchPercentage);
}
