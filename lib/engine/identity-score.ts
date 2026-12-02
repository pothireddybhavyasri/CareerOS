import type { StudentProfile, StudentProject, UserSkill } from "@/types/career";

export interface IdentityScorePart {
  label: string;
  points: number;
  maxPoints: number;
  explanation: string;
}

export interface IdentityStrengthResult {
  score: number;
  breakdown: IdentityScorePart[];
}

export function computeIdentityStrength(
  profile: StudentProfile,
  skills: UserSkill[],
  projects: StudentProject[]
): IdentityStrengthResult {
  const headlinePts =
    profile.headline.trim().length >= 30
      ? 12
      : profile.headline.trim().length >= 10
      ? 7
      : 2;

  const aboutPts =
    profile.about.trim().length >= 120
      ? 15
      : profile.about.trim().length >= 50
      ? 10
      : 4;

  const skillsPts = Math.min(18, skills.length * 2);

  const projectsPts = Math.min(25, projects.length * 7 + (projects.some((p) => p.outcomes.trim().length > 20) ? 4 : 0));

  const linksCount = [
    profile.githubUrl,
    profile.linkedinUrl,
    profile.portfolioUrl,
  ].filter((u) => u.trim().startsWith("http")).length;
  const linksPts = linksCount * 4; // max 12

  const credCount = profile.certifications.length + profile.achievements.length;
  const credPts = Math.min(10, credCount * 2);

  const expPts = profile.experienceSummary.trim().length >= 40 ? 8 : 3;

  const score = Math.min(
    100,
    headlinePts + aboutPts + skillsPts + projectsPts + linksPts + credPts + expPts
  );

  return {
    score,
    breakdown: [
      {
        label: "Headline & Positioning",
        points: headlinePts,
        maxPoints: 12,
        explanation: "Role-specific headline clearly stating target domain and core stack.",
      },
      {
        label: "About & Narrative",
        points: aboutPts,
        maxPoints: 15,
        explanation: "Concise story linking academics, builds, and target engineering focus.",
      },
      {
        label: "Verified Skills Coverage",
        points: skillsPts,
        maxPoints: 18,
        explanation: `${skills.length} tracked skills across languages, frameworks, and CS fundamentals.`,
      },
      {
        label: "Project Evidence & Outcomes",
        points: projectsPts,
        maxPoints: 25,
        explanation: `${projects.length} documented builds with measurable challenges and outcomes.`,
      },
      {
        label: "GitHub / LinkedIn / Portfolio Links",
        points: linksPts,
        maxPoints: 12,
        explanation: `${linksCount}/3 public engineering proof URLs connected.`,
      },
      {
        label: "Certifications & Achievements",
        points: credPts,
        maxPoints: 10,
        explanation: `${credCount} listed certifications and hackathon/academic milestones.`,
      },
      {
        label: "Experience Summary",
        points: expPts,
        maxPoints: 8,
        explanation: "Clear leadership or engineering delivery summary.",
      },
    ],
  };
}
