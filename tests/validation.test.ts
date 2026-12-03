import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  onboardingStep1Schema,
  onboardingStep2Schema,
  onboardingStep3Schema,
  onboardingStep4Schema,
} from "@/lib/validation/onboarding-schema";
import {
  applicationFormSchema,
  dateStringSchema,
  identityFormSchema,
  projectFormSchema,
  safeUrlSchema,
  sanitizeRedirectPath,
  settingsFormSchema,
  skillMutationSchema,
} from "@/lib/validation/schemas";

describe("CareerOS Security & Shared Form Validation", () => {
  it("sanitizes redirect paths to prevent open redirects", () => {
    assert.equal(sanitizeRedirectPath("/dashboard"), "/dashboard");
    assert.equal(sanitizeRedirectPath("/roadmap?node=1"), "/roadmap?node=1");
    assert.equal(sanitizeRedirectPath("//evil.com"), "/dashboard");
    assert.equal(sanitizeRedirectPath("https://evil.com/phish"), "/dashboard");
    assert.equal(sanitizeRedirectPath("/\\evil.com"), "/dashboard");
    assert.equal(sanitizeRedirectPath(null, "/login"), "/login");
  });

  it("blocks unsafe URL schemes and invalid dates", () => {
    assert.equal(safeUrlSchema.safeParse("").success, true);
    assert.equal(safeUrlSchema.safeParse("https://careeros.dev").success, true);
    assert.equal(safeUrlSchema.safeParse("http://localhost:3000").success, true);
    assert.equal(safeUrlSchema.safeParse("javascript:alert(1)").success, false);
    assert.equal(safeUrlSchema.safeParse("ftp://files.example.com").success, false);

    assert.equal(dateStringSchema.safeParse("2026-12-20").success, true);
    assert.equal(dateStringSchema.safeParse("20-12-2026").success, false);
  });

  it("validates shared project, application, identity, settings, and skill schemas", () => {
    assert.equal(
      skillMutationSchema.safeParse({ name: "Docker", level: "Intermediate" }).success,
      true
    );
    assert.equal(
      skillMutationSchema.safeParse({ name: "  ", level: "Intermediate" }).success,
      false
    );

    assert.equal(
      projectFormSchema.safeParse({
        name: "Telemetry Gateway",
        description: "Collects and aggregates service metrics.",
        technologiesText: "Go, PostgreSQL",
        githubUrl: "https://github.com/org/repo",
        liveUrl: "",
        role: "Lead Engineer",
        featuresText: "Batch ingestion, alerting",
        challenges: "Backpressure under spike load",
        outcomes: "Handled 5k req/sec cleanly",
        status: "Completed",
      }).success,
      true
    );
    assert.equal(
      projectFormSchema.safeParse({
        name: "X",
        description: "short",
        technologiesText: "Go",
        githubUrl: "bad-url",
        liveUrl: "",
        role: "Dev",
        featuresText: "a",
        challenges: "b",
        outcomes: "c",
        status: "Completed",
      }).success,
      false
    );

    assert.equal(
      applicationFormSchema.safeParse({
        company: "Atlassian",
        role: "Software Engineer Intern",
        appliedDate: "2026-12-01",
        deadline: "2026-12-20",
        resumeVersion: "SWE-v2.1",
        atsScore: 84,
        status: "Interview",
        notes: "Prep binary trees",
        nextAction: "Solve 5 tree problems",
      }).success,
      true
    );
    assert.equal(
      applicationFormSchema.safeParse({
        company: "Atlassian",
        role: "SWE",
        appliedDate: "12/01/2026",
        deadline: "2026-12-20",
        resumeVersion: "SWE-v2.1",
        atsScore: 120,
        status: "Interview",
        notes: "",
        nextAction: "Do prep",
      }).success,
      false
    );

    assert.equal(
      identityFormSchema.safeParse({
        headline: "Software Engineer • Java, React & SQL",
        about: "CS undergraduate building reliable full-stack systems and developer tooling.",
        experienceSummary: "Built 3 production-style web systems.",
        certificationsText: "AWS Cloud Foundations",
        achievementsText: "Hackathon finalist",
        githubUrl: "https://github.com/bhavya",
        linkedinUrl: "https://linkedin.com/in/bhavya",
        portfolioUrl: "",
      }).success,
      true
    );

    assert.equal(
      settingsFormSchema.safeParse({
        name: "Bhavya Sri",
        college: "ACE Engineering College",
        degree: "B.Tech CSE",
        year: "3rd Year",
        location: "Hyderabad, India",
        targetRoleTitle: "Software Engineer",
        preferredIndustry: "Cloud & AI SaaS",
        preferredLocation: "Hyderabad",
        targetCompaniesText: "Google, Atlassian",
        interestsText: "Software Engineering, AI/ML",
        goals: "Earn an SDE internship in 2027.",
      }).success,
      true
    );
  });

  it("enforces step-by-step onboarding validation rules", () => {
    assert.equal(
      onboardingStep1Schema.safeParse({
        name: "B",
        college: "ACE",
        degree: "CSE",
        year: "3rd Year",
        location: "Hyderabad",
      }).success,
      false
    );
    assert.equal(onboardingStep2Schema.safeParse({ interests: [] }).success, false);
    assert.equal(onboardingStep3Schema.safeParse({ skills: [] }).success, false);
    assert.equal(
      onboardingStep4Schema.safeParse({
        targetRoleTitle: "AI Engineer",
        targetCompanies: "Google",
        preferredIndustry: "Cloud & AI SaaS",
        preferredLocation: "Hyderabad",
      }).success,
      true
    );
  });
});
