import { CAREER_ROLES_CATALOG } from "@/data/roles";
import type {
  CareerRole,
  SkillLevel,
  StudentProfile,
  UserSkill,
} from "@/types/career";

const LEVEL_SCORE: Record<SkillLevel, number> = {
  Beginner: 1,
  Intermediate: 2,
  Advanced: 3,
};

export function levelToNumeric(level: SkillLevel | "None"): number {
  if (level === "None") return 0;
  return LEVEL_SCORE[level];
}

export interface RoleSkillGap {
  skillId: string;
  skillName: string;
  currentLevel: SkillLevel | "None";
  requiredLevel: SkillLevel;
  weight: number;
  status: "met" | "upgrade" | "missing";
  gapDelta: number;
}

export interface CareerMatchResult {
  role: CareerRole;
  matchPercentage: number;
  matchingSkills: string[];
  missingSkills: string[];
  upgradeSkills: string[];
  gaps: RoleSkillGap[];
  whyItFits: string;
  estimatedPrepWeeks: number;
  nextActionText: string;
}

export function findRoleByIdOrTitle(idOrTitle: string): CareerRole {
  const normalized = idOrTitle.trim().toLowerCase();
  return (
    CAREER_ROLES_CATALOG.find(
      (r) =>
        r.id === idOrTitle ||
        r.slug === normalized ||
        r.title.toLowerCase() === normalized
    ) ?? CAREER_ROLES_CATALOG[0]
  );
}

export function evaluateRoleMatch(
  profile: StudentProfile,
  userSkills: UserSkill[],
  role: CareerRole
): CareerMatchResult {
  const skillMap = new Map<string, UserSkill>();
  for (const s of userSkills) {
    skillMap.set(s.skillId, s);
    skillMap.set(s.name.toLowerCase(), s);
  }

  let totalWeight = 0;
  let earnedWeight = 0;
  const matchingSkills: string[] = [];
  const missingSkills: string[] = [];
  const upgradeSkills: string[] = [];
  const gaps: RoleSkillGap[] = [];

  for (const req of role.requiredSkills) {
    totalWeight += req.weight;
    const found =
      skillMap.get(req.skillId) ?? skillMap.get(req.skillName.toLowerCase());
    const currentLevel: SkillLevel | "None" = found ? found.level : "None";
    const currentNum = levelToNumeric(currentLevel);
    const reqNum = levelToNumeric(req.requiredLevel);

    if (currentNum >= reqNum) {
      earnedWeight += req.weight;
      matchingSkills.push(req.skillName);
      gaps.push({
        skillId: req.skillId,
        skillName: req.skillName,
        currentLevel,
        requiredLevel: req.requiredLevel,
        weight: req.weight,
        status: "met",
        gapDelta: 0,
      });
    } else if (currentNum > 0) {
      const ratio = currentNum / reqNum;
      earnedWeight += req.weight * ratio * 0.85;
      matchingSkills.push(req.skillName);
      upgradeSkills.push(`${req.skillName} (${currentLevel} -> ${req.requiredLevel})`);
      gaps.push({
        skillId: req.skillId,
        skillName: req.skillName,
        currentLevel,
        requiredLevel: req.requiredLevel,
        weight: req.weight,
        status: "upgrade",
        gapDelta: reqNum - currentNum,
      });
    } else {
      missingSkills.push(req.skillName);
      gaps.push({
        skillId: req.skillId,
        skillName: req.skillName,
        currentLevel: "None",
        requiredLevel: req.requiredLevel,
        weight: req.weight,
        status: "missing",
        gapDelta: reqNum,
      });
    }
  }

  // Interest & goal alignment bonus (up to 15%)
  const interestText = [
    ...profile.interests,
    ...profile.preferredSubjects,
    profile.goals,
  ]
    .join(" ")
    .toLowerCase();

  let interestBonus = 0;
  if (
    role.category === "Software Engineering" &&
    (interestText.includes("software") ||
      interestText.includes("full stack") ||
      interestText.includes("dsa") ||
      interestText.includes("product"))
  ) {
    interestBonus += 12;
  } else if (
    role.category === "AI/ML" &&
    (interestText.includes("ai") || interestText.includes("ml"))
  ) {
    interestBonus += 14;
  } else if (
    role.category === "Data" &&
    (interestText.includes("data") || interestText.includes("sql"))
  ) {
    interestBonus += 12;
  } else if (interestText.includes(role.category.toLowerCase())) {
    interestBonus += 12;
  }

  const baseSkillPct = totalWeight > 0 ? (earnedWeight / totalWeight) * 85 : 40;
  const rawPct = Math.round(Math.min(97, Math.max(24, baseSkillPct + interestBonus)));

  const sortedGaps = [...gaps].sort(
    (a, b) => b.gapDelta * b.weight - a.gapDelta * a.weight
  );
  const topGap = sortedGaps.find((g) => g.status !== "met");

  const whyItFits =
    matchingSkills.length > 0
      ? `Aligns with your strengths in ${matchingSkills.slice(0, 3).join(", ")} and your focus on ${profile.interests.slice(0, 2).join(" & ") || role.category}.`
      : `Matches your interest direction in ${role.category} with a structured foundational path.`;

  const prepWeeks = Math.max(
    4,
    Math.round(
      role.estimatedPrepWeeks *
        Math.max(0.45, 1 - (earnedWeight / Math.max(1, totalWeight)) * 0.55)
    )
  );

  const nextActionText = topGap
    ? `Bridge ${topGap.skillName} (${topGap.currentLevel} -> ${topGap.requiredLevel})`
    : `Practice ${role.title} mock interviews`;

  return {
    role,
    matchPercentage: rawPct,
    matchingSkills,
    missingSkills: [...missingSkills, ...upgradeSkills],
    upgradeSkills,
    gaps: sortedGaps,
    whyItFits,
    estimatedPrepWeeks: prepWeeks,
    nextActionText,
  };
}

export function computeAllCareerMatches(
  profile: StudentProfile,
  userSkills: UserSkill[]
): CareerMatchResult[] {
  return CAREER_ROLES_CATALOG.map((role) =>
    evaluateRoleMatch(profile, userSkills, role)
  ).sort((a, b) => b.matchPercentage - a.matchPercentage);
}
