import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import { NextRequest } from "next/server";
import { updateProfileAction } from "@/actions/profile";
import { runCareerAgent, type AgentContextSnapshot } from "@/lib/ai/career-agent";
import {
  generateStructuredJSON,
  generateTextWithGemini,
  isGeminiConfigured,
  parseModelJson,
} from "@/lib/ai/gemini-client";
import {
  getStudentProfile,
  saveStudentProfile,
} from "@/lib/db/profile-repository";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { updateSessionAndGuardRoutes } from "@/lib/supabase/proxy";
import { DEMO_STUDENT_PROFILE } from "@/data/demo-profile";
import { z } from "zod";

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

const SAMPLE_CONTEXT: AgentContextSnapshot = {
  studentName: "Bhavya Sri",
  degree: "B.Tech CSE",
  year: "3rd Year",
  targetRoleTitle: "AI Engineer",
  targetCompanies: ["Google", "Atlassian"],
  readinessScore: 62,
  skills: [{ name: "Python", level: "Intermediate" }],
  topGaps: [
    { skillName: "PyTorch", currentLevel: "None", requiredLevel: "Intermediate" },
    { skillName: "LLM APIs", currentLevel: "Beginner", requiredLevel: "Intermediate" },
  ],
  activeRoadmapNodes: [
    { id: "n-ai-1", title: "PyTorch Tensors", status: "in_progress", estimatedHours: 16 },
  ],
  projects: [
    { id: "p-1", name: "CloudCost Guardian", status: "Completed" },
  ],
  applications: [
    { company: "Google", role: "AI Intern", status: "Assessment", deadline: "2026-12-18" },
  ],
  topOpportunities: [
    { id: "opp-2", title: "AI Engineering Intern", organization: "Google", matchPercentage: 76 },
  ],
  recentInterviewAvg: 78,
};

describe("Gemini Client Parsing & Deterministic Fallbacks", () => {
  it("parses clean JSON, markdown-fenced JSON, and validates schemas safely", () => {
    const schema = z.object({ ok: z.boolean(), count: z.number() });
    assert.deepEqual(
      parseModelJson('{"ok":true,"count":3}', schema),
      { ok: true, count: 3 }
    );
    assert.deepEqual(
      parseModelJson("```json\n{\"ok\": true, \"count\": 7}\n```", schema),
      { ok: true, count: 7 }
    );
    assert.deepEqual(
      parseModelJson("Here is your JSON:\n{\"ok\":false,\"count\":1}\nDone.", schema),
      { ok: false, count: 1 }
    );
    assert.equal(parseModelJson('{"ok":"yes","count":1}', schema), null);
    assert.equal(parseModelJson("not json at all", schema), null);
  });

  it("uses deterministic fallback cleanly when Gemini API key is unconfigured", async () => {
    assert.equal(isGeminiConfigured(), false);
    const structured = await generateStructuredJSON({
      systemInstruction: "Test",
      prompt: "Test",
      schema: {
        type: "object",
        properties: {
          status: { type: "string" },
          score: { type: "number" },
        },
        required: ["status", "score"],
      },
      fallback: () => ({ status: "fallback-ready", score: 75 }),
    });
    assert.equal(structured.source, "deterministic");
    assert.deepEqual(structured.data, { status: "fallback-ready", score: 75 });

    const text = await generateTextWithGemini({
      systemInstruction: "System",
      prompt: "Prompt",
      fallback: () => "Fallback recommendation text.",
    });
    assert.equal(text.source, "deterministic");
    assert.equal(text.text, "Fallback recommendation text.");
  });
});

describe("Career Agent Multi-Intent Reasoning", () => {
  it("addresses skill gaps, project improvements, readiness distance, and interview prep contextually", async () => {
    const gaps = await runCareerAgent("Analyze my skill gaps", SAMPLE_CONTEXT);
    assert.match(gaps.reply, /PyTorch/);
    assert.ok(gaps.actionCards.length > 0);

    const project = await runCareerAgent("Which project should I improve?", SAMPLE_CONTEXT);
    assert.match(project.reply, /CloudCost Guardian/);

    const distance = await runCareerAgent("How close am I to AI Engineer?", SAMPLE_CONTEXT);
    assert.match(distance.reply, /62%/);

    const interview = await runCareerAgent("Prepare me for my interview", SAMPLE_CONTEXT);
    assert.match(interview.reply, /Google/);
  });
});

describe("Supabase Auth Guard, Profile Repository & Server Actions", () => {
  it("detects unconfigured Supabase cleanly and serves Demo Mode without throwing", async () => {
    assert.equal(isSupabaseConfigured(), false);

    const req = new NextRequest("http://localhost:3000/dashboard");
    const res = await updateSessionAndGuardRoutes(req);
    assert.equal(res.status, 200);

    const loaded = await getStudentProfile();
    assert.equal(loaded.name, DEMO_STUDENT_PROFILE.name);

    const saved = await saveStudentProfile({ name: "Updated Demo" });
    assert.deepEqual(saved, { ok: true, persistedToSupabase: false });
  });

  it("validates server action updateProfileAction inputs and rejects invalid payloads", async () => {
    const invalid = await updateProfileAction({
      name: "A",
      college: "ACE Engineering College",
      degree: "B.Tech CSE",
      year: "3rd Year",
      location: "Hyderabad",
      targetRoleTitle: "Software Engineer",
      preferredIndustry: "Cloud",
      preferredLocation: "Hyderabad",
      goals: "Build systems",
      targetCompanies: ["Atlassian"],
      interests: ["AI/ML"],
    });
    assert.equal(invalid.ok, false);
    assert.ok(invalid.error);

    const valid = await updateProfileAction({
      name: "Bhavya Sri",
      college: "ACE Engineering College",
      degree: "B.Tech CSE",
      year: "3rd Year",
      location: "Hyderabad",
      targetRoleTitle: "AI Engineer",
      preferredIndustry: "Cloud & AI SaaS",
      preferredLocation: "Hyderabad",
      goals: "Build production AI applications",
      targetCompanies: ["Google", "Atlassian"],
      interests: ["AI/ML", "Software Engineering"],
    });
    assert.equal(valid.ok, true);
  });
});
