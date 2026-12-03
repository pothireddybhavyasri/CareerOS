import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import { ApiRequestError, isAbortError, postApiJson } from "@/lib/api/client";
import {
  careerAgentResponseSchema,
  discoverInsightResponseSchema,
  identityOptimizationResponseSchema,
  interviewEvaluationResponseSchema,
  learningPlanResponseSchema,
  opportunityPrepResponseSchema,
  projectAnalysisResponseSchema,
} from "@/lib/validation/ai-responses";

const originalFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = originalFetch;
});

describe("Shared API Client Fetch Utility (postApiJson)", () => {
  it("returns parsed JSON payload on HTTP 200 response", async () => {
    globalThis.fetch = (async () =>
      new Response(JSON.stringify({ ok: true, value: 42 }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })) as typeof fetch;

    const result = await postApiJson<{ ok: boolean; value: number }>(
      "/api/test",
      { hello: "world" }
    );
    assert.deepEqual(result, { ok: true, value: 42 });
  });

  it("extracts server error message on 400/500 responses and rejects invalid JSON payloads", async () => {
    globalThis.fetch = (async () =>
      new Response(JSON.stringify({ error: "Please complete your answer." }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      })) as typeof fetch;

    await assert.rejects(
      () => postApiJson("/api/ai/interview", {}),
      (err: unknown) =>
        err instanceof ApiRequestError &&
        err.status === 400 &&
        err.message === "Please complete your answer."
    );

    globalThis.fetch = (async () =>
      new Response("not-json-body", {
        status: 200,
        headers: { "Content-Type": "text/plain" },
      })) as typeof fetch;

    await assert.rejects(
      () => postApiJson("/api/ai/discover", {}),
      (err: unknown) => err instanceof ApiRequestError && err.status === 502
    );
  });

  it("aborts cleanly on timeout and external AbortController signals", async () => {
    globalThis.fetch = ((_url, init) =>
      new Promise((_resolve, reject) => {
        init?.signal?.addEventListener("abort", () => {
          reject(new DOMException("Aborted", "AbortError"));
        });
      })) as typeof fetch;

    await assert.rejects(
      () => postApiJson("/api/agent", {}, { timeoutMs: 25 }),
      (err: unknown) => err instanceof ApiRequestError && err.status === 408
    );

    const externalController = new AbortController();
    const pending = postApiJson(
      "/api/agent",
      {},
      { signal: externalController.signal, timeoutMs: 5000 }
    );
    externalController.abort();
    await assert.rejects(pending, (err: unknown) => isAbortError(err));
  });
});

describe("AI Structured Response Zod Schemas", () => {
  it("validates well-formed AI payloads and rejects incomplete or wrong-typed ones", () => {
    assert.equal(
      discoverInsightResponseSchema.safeParse({
        strategicSummary: "Strong fit for backend engineering roles.",
        whyTargetFits: "Your Java and SQL projects align closely.",
        pivotComparison: "Adding distributed caching elevates seniority.",
        thirtyDayPlan: ["Week 1: Trees & Graphs"],
      }).success,
      true
    );
    assert.equal(
      learningPlanResponseSchema.safeParse({
        focusHeadline: "8-Hour Study Sprint",
        whyThisSequence: "Focuses on highest-weight technical gaps first.",
        sessions: [
          {
            title: "Binary Trees",
            skill: "DSA",
            durationMinutes: 60,
            reason: "Top screening topic",
            deliverable: "Solve 4 problems",
          },
        ],
      }).success,
      true
    );
    assert.equal(
      projectAnalysisResponseSchema.safeParse({
        technicalDepth: 82,
        resumeValue: 84,
        portfolioValue: 80,
        interviewValue: 86,
        strengths: ["Clear SQL schema"],
        improvements: [
          { area: "testing", recommendation: "Add contract tests", priority: "High" },
        ],
        resumeBullets: ["Built anomaly rules reducing cost by 28%."],
        githubReadmeDraft: "# CloudCost Guardian\nTelemetry analyzer.",
        portfolioDescription: "Cloud billing governance platform for AWS workloads.",
        interviewQuestions: ["How would you scale ingestion?"],
        projectExplanation: "Detects idle resources across staging.",
        technologyExplanation: "Python and SQL balance clarity with fast rollups.",
      }).success,
      true
    );
    assert.equal(
      opportunityPrepResponseSchema.safeParse({
        fitVerdict: "84% baseline match across core stack.",
        projectPitchAngle: "Lead with CloudCost Guardian metrics.",
        prepChecklist: [{ step: "Review Docker compose", timeEstimate: "45m", priority: "High" }],
        likelyScreenTopics: ["SQL", "REST APIs"],
      }).success,
      true
    );
    assert.equal(
      identityOptimizationResponseSchema.safeParse({
        headline: "Software Engineer Candidate | Java & SQL",
        aboutSection: "Computer Science undergraduate building reliable systems.",
        resumeSummary: "Full-stack builder focused on cloud cost tools.",
        linkedinSummary: "3rd-year CSE student targeting SWE roles.",
        projectDescriptions: [{ name: "CloudCost Guardian", description: "Cost analyzer." }],
        achievementBullets: ["Top 5 hackathon finalist"],
      }).success,
      true
    );
    assert.equal(
      interviewEvaluationResponseSchema.safeParse({
        score: "eighty",
        correctness: 80,
      }).success,
      false
    );
    assert.equal(
      careerAgentResponseSchema.safeParse({
        reply: "Start with Binary Trees for 60 minutes today.",
        contextUsed: ["Target: Software Engineer"],
        actionCards: [
          {
            id: "c-1",
            category: "NEXT BEST ACTION",
            title: "Practice Binary Trees",
            reason: "Active skill gap in SWE roadmap",
            estimatedTime: "60m",
            impact: "High",
            actions: [{ label: "Start", type: "START_TASK", route: "/learn" }],
          },
        ],
      }).success,
      true
    );
  });
});
