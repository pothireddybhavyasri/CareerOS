import { NextResponse } from "next/server";
import { z } from "zod";
import { generateStructuredJSON } from "@/lib/ai/gemini-client";
import { parseJsonRequest } from "@/lib/api/route-utils";
import { learningPlanResponseSchema } from "@/lib/validation/ai-responses";

const learningRequestSchema = z.object({
  studentName: z.string().min(1).max(80),
  targetRoleTitle: z.string().min(2).max(80),
  topGaps: z.array(z.string().max(60)).max(12),
  upcomingCompanies: z.array(z.string().max(80)).max(10),
  weeklyHours: z.number().min(1).max(60).default(8),
});

interface LearningPlanResponse {
  focusHeadline: string;
  whyThisSequence: string;
  sessions: Array<{
    title: string;
    skill: string;
    durationMinutes: number;
    reason: string;
    deliverable: string;
  }>;
}

export async function POST(req: Request) {
  try {
    const parsed = await parseJsonRequest(
      req,
      learningRequestSchema,
      "Invalid learning plan request."
    );
    if (!parsed.ok) {
      return parsed.response;
    }

    const input = parsed.data;
    const { data, source } = await generateStructuredJSON<LearningPlanResponse>({
      systemInstruction:
        "You are CareerOS's Personalized Learning Strategist. Connect every study block directly to a real skill gap, project deliverable, or interview target.",
      prompt: `Student: ${input.studentName}
Target Role: ${input.targetRoleTitle}
Top skill gaps: ${input.topGaps.join(", ")}
Target/interview companies: ${input.upcomingCompanies.join(", ")}
Weekly study budget: ${input.weeklyHours} hours

Return JSON with focusHeadline, whyThisSequence, and 3 concrete study sessions (title, skill, durationMinutes, reason, deliverable).`,
      schema: {
        type: "object",
        properties: {
          focusHeadline: { type: "string" },
          whyThisSequence: { type: "string" },
          sessions: {
            type: "array",
            items: {
              type: "object",
              properties: {
                title: { type: "string" },
                skill: { type: "string" },
                durationMinutes: { type: "number" },
                reason: { type: "string" },
                deliverable: { type: "string" },
              },
              required: ["title", "skill", "durationMinutes", "reason", "deliverable"],
            },
          },
        },
        required: ["focusHeadline", "whyThisSequence", "sessions"],
      },
      zodValidator: learningPlanResponseSchema,
      fallback: () => ({
        focusHeadline: `${input.weeklyHours}-Hour High-Leverage Plan for ${input.targetRoleTitle}`,
        whyThisSequence: `Prioritizes your highest-weight gaps (${input.topGaps.slice(0, 2).join(" & ") || "core foundations"}) first so each session immediately upgrades interview readiness and project quality.`,
        sessions: [
          {
            title: `Deep-Dive Practice: ${input.topGaps[0] ?? "DSA & Trees"}`,
            skill: input.topGaps[0] ?? "DSA",
            durationMinutes: 75,
            reason: `Directly closes the top technical gap for ${input.targetRoleTitle} screens.`,
            deliverable: "Solve 4 targeted problems with documented time/space complexity notes.",
          },
          {
            title: `Applied Build: ${input.topGaps[1] ?? "REST APIs & Validation"}`,
            skill: input.topGaps[1] ?? "REST APIs",
            durationMinutes: 60,
            reason: "Converts passive reading into verifiable repository proof.",
            deliverable: "Add validated API endpoint or test suite to an active portfolio project.",
          },
          {
            title: `Architecture & Tradeoffs: ${input.topGaps[2] ?? "System Design"}`,
            skill: input.topGaps[2] ?? "System Design",
            durationMinutes: 45,
            reason: `Prepares you for follow-up engineering questions at ${input.upcomingCompanies[0] ?? "target companies"}.`,
            deliverable: "Write a 1-page caching & scaling breakdown for your top project.",
          },
        ],
      }),
    });

    return NextResponse.json({ plan: data, source });
  } catch {
    return NextResponse.json(
      { error: "Unable to generate personalized study plan." },
      { status: 500 }
    );
  }
}
