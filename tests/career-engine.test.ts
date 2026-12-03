import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { COMPANIES_CATALOG } from "@/data/companies";
import { DEMO_STUDENT_PROFILE, DEMO_USER_SKILLS } from "@/data/demo-profile";
import { createInitialDemoState } from "@/data/demo-state";
import { INTERVIEW_QUESTIONS_CATALOG } from "@/data/interview-questions";
import { OPPORTUNITIES_CATALOG } from "@/data/opportunities";
import {
  DEMO_STUDENT_PROJECTS,
  PROJECT_BLUEPRINTS_CATALOG,
} from "@/data/projects";
import { LEARNING_RESOURCES_CATALOG } from "@/data/resources";
import { CAREER_ROLES_CATALOG } from "@/data/roles";
import { SKILLS_CATALOG } from "@/data/skills";
import { computeIdentityStrength } from "@/lib/engine/identity-score";
import { deriveNextBestActions } from "@/lib/engine/next-actions";
import { deriveContextualNotifications } from "@/lib/engine/notifications";
import {
  matchAllOpportunities,
  matchOpportunityToStudent,
} from "@/lib/engine/opportunity-matcher";
import { computeCareerReadiness } from "@/lib/engine/readiness";
import { generateRoadmapForRole } from "@/lib/engine/roadmap-generator";
import {
  computeAllCareerMatches,
  evaluateRoleMatch,
  findRoleByIdOrTitle,
  levelToNumeric,
} from "@/lib/engine/skill-matching";
import { onboardingFullSchema } from "@/lib/validation/onboarding-schema";
import {
  dateStringSchema,
  safeUrlSchema,
  scoreRangeSchema,
} from "@/lib/validation/schemas";
import type { CareerOSState } from "@/types/career";

function buildTestState(targetRoleId = "role-swe"): CareerOSState {
  const role = findRoleByIdOrTitle(targetRoleId);
  const profile = {
    ...DEMO_STUDENT_PROFILE,
    targetRoleId: role.id,
    targetRoleTitle: role.title,
  };
  return {
    profile,
    skills: DEMO_USER_SKILLS,
    roadmapNodes: generateRoadmapForRole(role.id, DEMO_USER_SKILLS),
    learningProgress: [
      {
        resourceId: "res-dsa-trees",
        status: "in_progress",
        bookmarked: true,
        minutesLogged: 35,
        updatedAt: "2026-12-01T00:00:00.000Z",
      },
    ],
    projects: DEMO_STUDENT_PROJECTS,
    applications: [
      {
        id: "app-1",
        company: "Atlassian",
        role: "Software Engineer Intern",
        appliedDate: "2026-11-26",
        deadline: "2026-12-20",
        resumeVersion: "SWE-v2.1",
        atsScore: 84,
        notes: "",
        status: "Interview",
        nextAction: "Practice Java & DSA",
      },
    ],
    resumeVersions: [],
    interviewAttempts: [],
    agentMessages: [],
    notifications: [],
    bookmarkedOpportunityIds: [],
    lastReadinessTrend: [],
  };
}

describe("CareerOS Seed Catalog Minimums", () => {
  it("contains rich non-trivial seed datasets across all 8 building blocks", () => {
    assert.ok(CAREER_ROLES_CATALOG.length >= 10);
    assert.ok(SKILLS_CATALOG.length >= 25);
    assert.ok(OPPORTUNITIES_CATALOG.length >= 12);
    assert.ok(COMPANIES_CATALOG.length >= 10);
    assert.ok(DEMO_STUDENT_PROJECTS.length >= 3);
    assert.ok(PROJECT_BLUEPRINTS_CATALOG.length >= 6);
    assert.ok(LEARNING_RESOURCES_CATALOG.length >= 15);
    assert.ok(INTERVIEW_QUESTIONS_CATALOG.length >= 12);
  });
});

describe("CareerOS Connected Career Engine", () => {
  it("recomputes roadmap, gaps, readiness, opportunities, and next actions when target role changes", () => {
    const sweState = buildTestState("role-swe");
    const aiState = buildTestState("role-ai");

    assert.notEqual(
      sweState.roadmapNodes[0]?.title,
      aiState.roadmapNodes[0]?.title
    );

    const sweReadiness = computeCareerReadiness(sweState);
    const aiReadiness = computeCareerReadiness(aiState);
    assert.ok(sweReadiness.overall >= 45 && sweReadiness.overall <= 99);
    assert.ok(aiReadiness.overall >= 40 && aiReadiness.overall <= 99);
    assert.notEqual(sweReadiness.skillsScore, aiReadiness.skillsScore);

    const sweTopOpp = matchAllOpportunities(sweState.profile, sweState.skills)[0];
    const aiTopOpp = matchAllOpportunities(aiState.profile, aiState.skills)[0];
    assert.ok(sweTopOpp.matchPercentage > 0);
    assert.ok(aiTopOpp.matchPercentage > 0);

    const sweActions = deriveNextBestActions(sweState);
    const aiActions = deriveNextBestActions(aiState);
    assert.ok(sweActions.length >= 3);
    assert.ok(aiActions.length >= 3);
    assert.notEqual(sweActions[0].description, aiActions[0].description);
  });

  it("ranks career matches and computes transparent identity strength", () => {
    const matches = computeAllCareerMatches(DEMO_STUDENT_PROFILE, DEMO_USER_SKILLS);
    assert.equal(matches.length, CAREER_ROLES_CATALOG.length);
    assert.ok(matches[0].matchPercentage >= matches[matches.length - 1].matchPercentage);

    const identity = computeIdentityStrength(
      DEMO_STUDENT_PROFILE,
      DEMO_USER_SKILLS,
      DEMO_STUDENT_PROJECTS
    );
    assert.ok(identity.score >= 70 && identity.score <= 100);
    assert.equal(identity.breakdown.length, 7);
  });

  it("handles empty skill profiles, zero projects, and Offer status boundaries cleanly", () => {
    assert.equal(levelToNumeric("None"), 0);
    assert.equal(levelToNumeric("Beginner"), 1);
    assert.equal(levelToNumeric("Intermediate"), 2);
    assert.equal(levelToNumeric("Advanced"), 3);

    // Unknown role falls back to first catalog role safely
    const fallbackRole = findRoleByIdOrTitle("nonexistent-role-xyz");
    assert.equal(fallbackRole.id, CAREER_ROLES_CATALOG[0].id);

    const emptyState: CareerOSState = {
      ...buildTestState("role-swe"),
      profile: {
        ...DEMO_STUDENT_PROFILE,
        headline: "",
        about: "",
        experienceSummary: "",
        githubUrl: "",
        linkedinUrl: "",
        portfolioUrl: "",
        certifications: [],
        achievements: [],
        targetCompanies: [],
      },
      skills: [],
      roadmapNodes: generateRoadmapForRole("role-swe", []),
      learningProgress: [],
      projects: [],
      applications: [],
      interviewAttempts: [],
    };

    const emptyEval = evaluateRoleMatch(emptyState.profile, emptyState.skills, fallbackRole);
    assert.equal(emptyEval.matchingSkills.length, 0);
    assert.ok(emptyEval.missingSkills.length > 0);
    assert.ok(emptyEval.matchPercentage >= 0);

    const emptyReadiness = computeCareerReadiness(emptyState);
    assert.ok(emptyReadiness.overall >= 0 && emptyReadiness.overall <= 100);
    assert.equal(emptyReadiness.projectsScore, 0);
    assert.equal(emptyReadiness.applicationsScore, 0);

    // Offer status elevates application score over baseline
    const offerState: CareerOSState = {
      ...emptyState,
      applications: [
        {
          id: "app-offer",
          company: "Atlassian",
          role: "SWE",
          appliedDate: "2026-12-01",
          deadline: "2026-12-20",
          resumeVersion: "v1",
          atsScore: 90,
          notes: "",
          status: "Offer",
          nextAction: "Review offer",
        },
      ],
    };
    const offerReadiness = computeCareerReadiness(offerState);
    assert.equal(offerReadiness.applicationsScore, 40);
    assert.ok(offerReadiness.overall > emptyReadiness.overall);

    const emptyIdentity = computeIdentityStrength(emptyState.profile, [], []);
    assert.ok(emptyIdentity.score < 20);
  });

  it("preserves explicit roadmap node status overrides and respects opportunity target company bonuses", () => {
    const nodes = generateRoadmapForRole("role-swe", DEMO_USER_SKILLS, {
      "node-software-engineer-skill-dsa": "completed",
    });
    const dsaNode = nodes.find((n) => n.skillId === "skill-dsa");
    assert.equal(dsaNode?.status, "completed");

    const sampleOpp = OPPORTUNITIES_CATALOG[0];
    const withoutBonus = matchOpportunityToStudent(
      sampleOpp,
      { ...DEMO_STUDENT_PROFILE, targetCompanies: [] },
      DEMO_USER_SKILLS
    );
    const withBonus = matchOpportunityToStudent(
      sampleOpp,
      { ...DEMO_STUDENT_PROFILE, targetCompanies: [sampleOpp.organization] },
      DEMO_USER_SKILLS
    );
    assert.ok(withBonus.matchPercentage >= withoutBonus.matchPercentage);
  });

  it("deduplicates contextual notifications and caps at 6 items", () => {
    const demoState = createInitialDemoState();
    const alerts = deriveContextualNotifications(demoState);
    assert.ok(alerts.length > 0 && alerts.length <= 6);
    const ids = new Set(alerts.map((a) => a.id));
    assert.equal(ids.size, alerts.length);
  });
});

describe("CareerOS Validation Schemas", () => {
  it("validates URLs, dates, score ranges, and onboarding payloads", () => {
    assert.equal(safeUrlSchema.safeParse("https://github.com/test").success, true);
    assert.equal(safeUrlSchema.safeParse("not-a-url").success, false);
    assert.equal(dateStringSchema.safeParse("2026-12-04").success, true);
    assert.equal(dateStringSchema.safeParse("12/04/2026").success, false);
    assert.equal(scoreRangeSchema.safeParse(85).success, true);
    assert.equal(scoreRangeSchema.safeParse(120).success, false);

    const validOnboarding = onboardingFullSchema.safeParse({
      name: "Bhavya Sri",
      college: "ACE Engineering College",
      degree: "B.Tech CSE",
      year: "3rd Year",
      location: "Hyderabad",
      interests: ["Software Engineering", "AI/ML"],
      skills: [{ name: "Java", level: "Intermediate" }],
      targetRoleTitle: "Software Engineer",
      targetCompanies: "Google, Atlassian",
      preferredIndustry: "Cloud & AI SaaS",
      preferredLocation: "Hyderabad",
    });
    assert.equal(validOnboarding.success, true);
  });
});
