import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import { POST as agentPOST } from "@/app/api/agent/route";
import { POST as discoverPOST } from "@/app/api/ai/discover/route";
import { POST as identityPOST } from "@/app/api/ai/identity/route";
import { POST as interviewPOST } from "@/app/api/ai/interview/route";
import { POST as learningPOST } from "@/app/api/ai/learning/route";
import { POST as opportunitiesPOST } from "@/app/api/ai/opportunities/route";
import { POST as projectsPOST } from "@/app/api/ai/projects/route";
import { GET as authCallbackGET } from "@/app/auth/callback/route";

let savedGeminiKey: string | undefined;
let savedSupabaseUrl: string | undefined;
let savedSupabaseKey: string | undefined;

beforeEach(() => {
  savedGeminiKey = process.env.GEMINI_API_KEY;
  savedSupabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  savedSupabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  delete process.env.GEMINI_API_KEY;
  delete process.env.NEXT_PUBLIC_SUPABASE_URL;
  delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
});

afterEach(() => {
  if (savedGeminiKey !== undefined) process.env.GEMINI_API_KEY = savedGeminiKey;
  if (savedSupabaseUrl !== undefined) {
    process.env.NEXT_PUBLIC_SUPABASE_URL = savedSupabaseUrl;
  }
  if (savedSupabaseKey !== undefined) {
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = savedSupabaseKey;
  }
});

function makeJsonRequest(body: unknown): Request {
  return new Request("http://localhost:3000/api/test", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

const VALID_AGENT_CONTEXT = {
  studentName: "Bhavya Sri",
  degree: "B.Tech CSE",
  year: "3rd Year",
  targetRoleTitle: "Software Engineer",
  targetCompanies: ["Atlassian", "Microsoft"],
  readinessScore: 68,
  skills: [
    { name: "Java", level: "Intermediate" },
    { name: "SQL", level: "Intermediate" },
  ],
  topGaps: [
    { skillName: "Data Structures", currentLevel: "Beginner", requiredLevel: "Advanced" },
    { skillName: "System Design", currentLevel: "None", requiredLevel: "Intermediate" },
  ],
  activeRoadmapNodes: [
    { id: "n-1", title: "Binary Trees", status: "in_progress", estimatedHours: 14 },
  ],
  projects: [
    {
      id: "p-1",
      name: "CloudCost Guardian",
      status: "Completed",
      topImprovement: "Add OpenAPI integration tests",
    },
  ],
  applications: [
    {
      company: "Atlassian",
      role: "SWE Intern",
      status: "Interview",
      deadline: "2026-12-20",
    },
  ],
  topOpportunities: [
    {
      id: "opp-1",
      title: "SWE Intern",
      organization: "Atlassian",
      matchPercentage: 84,
    },
  ],
  recentInterviewAvg: 78,
};

describe("CareerOS API Route Handlers — Success & Deterministic Fallback", () => {
  it("POST /api/agent returns contextual replies across user intents", async () => {
    const res = await agentPOST(
      makeJsonRequest({ prompt: "What should I do today?", context: VALID_AGENT_CONTEXT })
    );
    assert.equal(res.status, 200);
    const data = (await res.json()) as {
      reply: string;
      source: string;
      actionCards: unknown[];
    };
    assert.equal(data.source, "deterministic");
    assert.match(data.reply, /Software Engineer/);
    assert.ok(data.actionCards.length > 0);
  });

  it("POST /api/ai/discover returns role strategy and 30-day plan", async () => {
    const res = await discoverPOST(
      makeJsonRequest({
        studentName: "Bhavya Sri",
        degree: "B.Tech CSE",
        targetRoleTitle: "AI Engineer",
        matchPercentage: 64,
        interests: ["AI/ML"],
        matchingSkills: ["Python", "SQL"],
        missingSkills: ["PyTorch", "RAG Evaluation"],
        goals: "Land an applied AI internship.",
      })
    );
    assert.equal(res.status, 200);
    const data = (await res.json()) as {
      insight: { strategicSummary: string; thirtyDayPlan: string[] };
      source: string;
    };
    assert.equal(data.source, "deterministic");
    assert.ok(data.insight.strategicSummary.includes("AI Engineer"));
    assert.equal(data.insight.thirtyDayPlan.length, 3);
  });

  it("POST /api/ai/learning returns structured sessions linked to gaps", async () => {
    const res = await learningPOST(
      makeJsonRequest({
        studentName: "Bhavya Sri",
        targetRoleTitle: "Software Engineer",
        topGaps: ["Data Structures", "System Design"],
        upcomingCompanies: ["Atlassian"],
        weeklyHours: 8,
      })
    );
    assert.equal(res.status, 200);
    const data = (await res.json()) as {
      plan: { sessions: Array<{ title: string }> };
      source: string;
    };
    assert.equal(data.source, "deterministic");
    assert.equal(data.plan.sessions.length, 3);
  });

  it("POST /api/ai/projects evaluates project depth and provides improvements", async () => {
    const res = await projectsPOST(
      makeJsonRequest({
        projectName: "CloudCost Guardian",
        description: "Detects idle cloud resources and recommends rightsizing.",
        technologies: ["Python", "React", "SQL"],
        role: "Lead Developer",
        features: ["Cost telemetry parser", "Rule engine"],
        challenges: "Normalizing multi-region billing telemetry",
        outcomes: "Reduced simulated staging waste by 28%",
        targetRoleTitle: "Software Engineer",
      })
    );
    assert.equal(res.status, 200);
    const data = (await res.json()) as {
      analysis: {
        technicalDepth: number;
        improvements: unknown[];
        resumeBullets: string[];
        source: string;
      };
    };
    assert.equal(data.analysis.source, "deterministic");
    assert.ok(data.analysis.technicalDepth > 0);
    assert.ok(data.analysis.improvements.length >= 2);
    assert.ok(data.analysis.resumeBullets.length >= 2);
  });

  it("POST /api/ai/opportunities returns fit verdict and preparation checklist", async () => {
    const res = await opportunitiesPOST(
      makeJsonRequest({
        studentName: "Bhavya Sri",
        targetRoleTitle: "Software Engineer",
        opportunityTitle: "SWE Intern",
        organization: "Atlassian",
        category: "Internships",
        matchPercentage: 84,
        matchedSkills: ["Java", "SQL"],
        missingSkills: ["Docker"],
        projectNames: ["CloudCost Guardian"],
      })
    );
    assert.equal(res.status, 200);
    const data = (await res.json()) as {
      prep: { prepChecklist: unknown[]; likelyScreenTopics: unknown[] };
      source: string;
    };
    assert.equal(data.source, "deterministic");
    assert.ok(data.prep.prepChecklist.length >= 2);
    assert.ok(data.prep.likelyScreenTopics.length >= 2);
  });

  it("POST /api/ai/identity optimizes headline, summaries, and achievement bullets", async () => {
    const res = await identityPOST(
      makeJsonRequest({
        studentName: "Bhavya Sri",
        degree: "B.Tech CSE",
        college: "ACE Engineering College",
        targetRoleTitle: "Software Engineer",
        skills: ["Java", "React", "SQL"],
        projects: [
          {
            name: "CloudCost Guardian",
            technologies: ["Python", "SQL"],
            outcomes: "28% staging savings",
          },
        ],
        achievements: ["Built 3 full-stack systems"],
      })
    );
    assert.equal(res.status, 200);
    const data = (await res.json()) as {
      optimization: { headline: string; achievementBullets: string[] };
      source: string;
    };
    assert.equal(data.source, "deterministic");
    assert.match(data.optimization.headline, /Software Engineer/);
    assert.ok(data.optimization.achievementBullets.length > 0);
  });

  it("POST /api/ai/interview scores answers fairly across key concepts", async () => {
    const res = await interviewPOST(
      makeJsonRequest({
        roleTitle: "Software Engineer",
        company: "Atlassian",
        kind: "Technical",
        difficulty: "Intermediate",
        question: "Explain B-Tree vs Hash indexing in SQL databases.",
        keyConcepts: ["B-Tree", "range queries", "O(1) lookup"],
        userAnswer:
          "A B-Tree index supports sorted range queries in O(log n) time, whereas hash indexes give O(1) equality lookup without range ordering.",
        studentProjects: ["CloudCost Guardian"],
      })
    );
    assert.equal(res.status, 200);
    const data = (await res.json()) as {
      evaluation: {
        score: number;
        strengths: string[];
        betterAnswer: string;
        source: string;
      };
    };
    assert.equal(data.evaluation.source, "deterministic");
    assert.ok(data.evaluation.score >= 65 && data.evaluation.score <= 95);
    assert.ok(data.evaluation.strengths.length > 0);
    assert.ok(data.evaluation.betterAnswer.length > 10);
  });
});

describe("CareerOS API Route Handlers — Error & Security Boundaries", () => {
  it("returns 400 JSON (never 500) on malformed JSON across all 7 API routes", async () => {
    const handlers = [
      agentPOST,
      discoverPOST,
      learningPOST,
      projectsPOST,
      opportunitiesPOST,
      identityPOST,
      interviewPOST,
    ];
    for (const handler of handlers) {
      const res = await handler(makeJsonRequest("{invalid json"));
      assert.equal(res.status, 400);
      const data = (await res.json()) as { error?: string };
      assert.ok(typeof data.error === "string" && data.error.length > 0);
    }
  });

  it("rejects invalid schemas and oversized payloads with 400", async () => {
    const shortInterview = await interviewPOST(
      makeJsonRequest({
        roleTitle: "Software Engineer",
        company: "Atlassian",
        kind: "Technical",
        difficulty: "Intermediate",
        question: "Explain caching.",
        keyConcepts: ["TTL"],
        userAnswer: "too short",
        studentProjects: [],
      })
    );
    assert.equal(shortInterview.status, 400);

    const oversizedAgent = await agentPOST(
      makeJsonRequest({
        prompt: "Analyze skills",
        context: {
          ...VALID_AGENT_CONTEXT,
          targetCompanies: Array.from({ length: 25 }, (_, i) => `Co-${i}`),
        },
      })
    );
    assert.equal(oversizedAgent.status, 400);

    const badDiscover = await discoverPOST(
      makeJsonRequest({
        studentName: "",
        degree: "CSE",
        targetRoleTitle: "AI Engineer",
        matchPercentage: 150,
        interests: [],
        matchingSkills: [],
        missingSkills: [],
        goals: "",
      })
    );
    assert.equal(badDiscover.status, 400);
  });

  it("GET /auth/callback blocks open redirects and redirects to login when code is absent", async () => {
    const res = await authCallbackGET(
      new Request("http://localhost:3000/auth/callback?next=//evil.com")
    );
    assert.equal(res.status, 307);
    const location = res.headers.get("location") ?? "";
    assert.ok(!location.includes("evil.com"));
    assert.ok(location.endsWith("/login?error=auth_callback_failed"));
  });
});
