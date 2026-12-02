import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { COMPANIES_CATALOG } from "@/data/companies";
import { DEMO_STUDENT_PROFILE, DEMO_USER_SKILLS } from "@/data/demo-profile";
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
import { matchAllOpportunities } from "@/lib/engine/opportunity-matcher";
import { computeCareerReadiness } from "@/lib/engine/readiness";
import { generateRoadmapForRole } from "@/lib/engine/roadmap-generator";
import {
  computeAllCareerMatches,
  findRoleByIdOrTitle,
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
    interviewAttempts: [
      {
        id: "att-1",
        questionId: "iq-6",
        questionText: "Walk through CloudCost Guardian",
        company: "General",
        roleTitle: "Software Engineer",
        kind: "Project Deep-Dive",
        difficulty: "Intermediate",
        userAnswer: "Normalized SQL schema with Python anomaly detection.",
        evaluation: {
          score: 78,
          correctness: 80,
          clarity: 78,
          structure: 76,
          technicalDepth: 77,
          communication: 79,
          strengths: ["Clear data flow"],
          weaknesses: ["Add latency metrics"],
          betterAnswer: "Describe indexing and caching.",
          followUpTip: "State thesis first.",
          source: "deterministic",
        },
        createdAt: "2026-12-01T00:00:00.000Z",
      },
    ],
    agentMessages: [],
    notifications: [],
    bookmarkedOpportunityIds: [],
    lastReadinessTrend: [],
  };
}

describe("CareerOS Seed Catalog Minimums", () => {
  it("contains required modular seed counts", () => {
    assert.ok(SKILLS_CATALOG.length >= 50, "Need >= 50 skills");
    assert.ok(CAREER_ROLES_CATALOG.length >= 15, "Need >= 15 roles");
    assert.ok(LEARNING_RESOURCES_CATALOG.length >= 30, "Need >= 30 resources");
    assert.ok(PROJECT_BLUEPRINTS_CATALOG.length >= 20, "Need >= 20 project blueprints");
    assert.ok(OPPORTUNITIES_CATALOG.length >= 20, "Need >= 20 opportunities");
    assert.ok(COMPANIES_CATALOG.length >= 20, "Need >= 20 companies");
    assert.ok(INTERVIEW_QUESTIONS_CATALOG.length >= 50, "Need >= 50 interview questions");
  });
});

describe("CareerOS Connected Career Engine", () => {
  it("computes readiness with required AI-assisted progress indicator label", () => {
    const sweState = buildTestState("role-swe");
    const readiness = computeCareerReadiness(sweState);
    assert.equal(readiness.indicatorNote, "AI-assisted progress indicator");
    assert.ok(readiness.overall >= 40 && readiness.overall <= 99);
  });

  it("adapts roadmap, gaps, opportunities, and next actions when target role switches from SWE to AI Engineer", () => {
    const sweState = buildTestState("role-swe");
    const aiState = buildTestState("role-ai");

    assert.notDeepEqual(
      sweState.roadmapNodes.map((n) => n.title),
      aiState.roadmapNodes.map((n) => n.title)
    );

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
