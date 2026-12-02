import { INTERVIEW_QUESTIONS_CATALOG } from "@/data/interview-questions";
import { LEARNING_RESOURCES_CATALOG } from "@/data/resources";
import { findRoleByIdOrTitle } from "@/lib/engine/skill-matching";
import type {
  RoadmapNode,
  RoadmapNodeStatus,
  SkillLevel,
  UserSkill,
} from "@/types/career";

const LEVEL_VALUE: Record<SkillLevel | "None", number> = {
  None: 0,
  Beginner: 1,
  Intermediate: 2,
  Advanced: 3,
};

export function generateRoadmapForRole(
  roleIdOrTitle: string,
  userSkills: UserSkill[],
  existingStatuses?: Record<string, RoadmapNodeStatus>
): RoadmapNode[] {
  const role = findRoleByIdOrTitle(roleIdOrTitle);
  const skillMap = new Map<string, UserSkill>();
  for (const s of userSkills) {
    skillMap.set(s.skillId, s);
    skillMap.set(s.name.toLowerCase(), s);
  }

  const nodes: RoadmapNode[] = role.requiredSkills.map((req, index) => {
    const userSkill =
      skillMap.get(req.skillId) ?? skillMap.get(req.skillName.toLowerCase());
    const currentLevel: SkillLevel | "None" = userSkill ? userSkill.level : "None";
    const met = LEVEL_VALUE[currentLevel] >= LEVEL_VALUE[req.requiredLevel];

    const matchingResources = LEARNING_RESOURCES_CATALOG.filter(
      (r) =>
        r.skillId === req.skillId ||
        r.skillName.toLowerCase() === req.skillName.toLowerCase()
    );

    const relatedQuestions = INTERVIEW_QUESTIONS_CATALOG.filter(
      (q) =>
        q.roleSlug === role.slug ||
        q.question.toLowerCase().includes(req.skillName.toLowerCase()) ||
        q.keyConcepts.some((k) =>
          k.toLowerCase().includes(req.skillName.toLowerCase())
        )
    )
      .slice(0, 3)
      .map((q) => q.question);

    const nodeId = `node-${role.slug}-${req.skillId}`;
    const defaultStatus: RoadmapNodeStatus = met
      ? "completed"
      : currentLevel !== "None"
      ? "in_progress"
      : "not_started";

    const status = existingStatuses?.[nodeId] ?? defaultStatus;

    const gapSummary = met
      ? `Target proficiency (${req.requiredLevel}) reached.`
      : currentLevel === "None"
      ? `Missing foundation -> build up to ${req.requiredLevel}.`
      : `Upgrade from ${currentLevel} -> ${req.requiredLevel}.`;

    return {
      id: nodeId,
      title: req.skillName,
      skillId: req.skillId,
      category: index < 2 ? "Core Foundation" : index < 5 ? "Applied Engineering" : "Role Differentiator",
      order: index + 1,
      currentLevel,
      targetLevel: req.requiredLevel,
      gapSummary,
      whyItMatters: `Core requirement (weight ${req.weight}/10) for ${role.title} roles and technical interviews.`,
      estimatedHours: met ? 2 : currentLevel === "None" ? 12 : 6,
      status,
      resourceIds: matchingResources.map((r) => r.id),
      recommendedProjectTitle:
        role.recommendedProjects[index % role.recommendedProjects.length] ??
        `Build a ${req.skillName} capstone feature`,
      interviewQuestions:
        relatedQuestions.length > 0
          ? relatedQuestions
          : [`How have you applied ${req.skillName} in a real project, and what tradeoffs did you make?`],
      prerequisites: index > 0 ? [role.requiredSkills[index - 1].skillName] : ["Career Profile"],
    };
  });

  // Always include final Interview Readiness capstone node
  const finalId = `node-${role.slug}-interview-capstone`;
  nodes.push({
    id: finalId,
    title: `${role.title} Interview Readiness`,
    skillId: "skill-dsa",
    category: "Career Execution",
    order: nodes.length + 1,
    currentLevel: "Beginner",
    targetLevel: "Advanced",
    gapSummary: "Complete mock interviews & refine project walkthroughs.",
    whyItMatters: `Converts your ${role.title} skills and projects into confident offer-ready performance.`,
    estimatedHours: 10,
    status: existingStatuses?.[finalId] ?? "in_progress",
    resourceIds: LEARNING_RESOURCES_CATALOG.slice(0, 2).map((r) => r.id),
    recommendedProjectTitle: role.recommendedProjects[0] ?? "Portfolio Capstone Walkthrough",
    interviewQuestions: role.interviewFocus.map(
      (topic) => `Deep-dive readiness check: ${topic}`
    ),
    prerequisites: nodes.slice(-2).map((n) => n.title),
  });

  return nodes;
}
