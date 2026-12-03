import { NextResponse } from "next/server";
import { z } from "zod";
import { generateStructuredJSON } from "@/lib/ai/gemini-client";
import { parseJsonRequest } from "@/lib/api/route-utils";
import { discoverInsightResponseSchema } from "@/lib/validation/ai-responses";

const discoverRequestSchema = z.object({
  studentName: z.string().min(1).max(80),
  degree: z.string().max(120),
  targetRoleTitle: z.string().min(2).max(80),
  matchPercentage: z.number().min(0).max(100),
  interests: z.array(z.string().max(60)).max(15),
  matchingSkills: z.array(z.string().max(60)).max(30),
  missingSkills: z.array(z.string().max(60)).max(30),
  goals: z.string().max(500),
});

interface DiscoverInsightResponse {
  strategicSummary: string;
  whyTargetFits: string;
  pivotComparison: string;
  thirtyDayPlan: string[];
}

export async function POST(req: Request) {
  try {
    const parsed = await parseJsonRequest(
      req,
      discoverRequestSchema,
      "Invalid discovery request payload."
    );
    if (!parsed.ok) {
      return parsed.response;
    }

    const input = parsed.data;
    const { data, source } = await generateStructuredJSON<DiscoverInsightResponse>({
      systemInstruction:
        "You are the CareerOS Career Strategist. Be concise, practical, honest about skill gaps, and avoid exaggerated claims.",
      prompt: `Student: ${input.studentName} (${input.degree})
Target Role: ${input.targetRoleTitle} (${input.matchPercentage}% skill alignment)
Interests: ${input.interests.join(", ")}
Matching skills: ${input.matchingSkills.join(", ")}
Missing/gap skills: ${input.missingSkills.join(", ")}
Goal: ${input.goals}

Provide a JSON career strategy with strategicSummary, whyTargetFits, pivotComparison (how switching target role changes priorities), and 3 concrete items in thirtyDayPlan.`,
      schema: {
        type: "object",
        properties: {
          strategicSummary: { type: "string" },
          whyTargetFits: { type: "string" },
          pivotComparison: { type: "string" },
          thirtyDayPlan: { type: "array", items: { type: "string" } },
        },
        required: [
          "strategicSummary",
          "whyTargetFits",
          "pivotComparison",
          "thirtyDayPlan",
        ],
      },
      zodValidator: discoverInsightResponseSchema,
      fallback: () => ({
        strategicSummary: `${input.studentName} shows ${input.matchPercentage}% alignment for ${input.targetRoleTitle} based on existing skills in ${input.matchingSkills.slice(0, 4).join(", ") || "core foundations"}.`,
        whyTargetFits: `Your interests (${input.interests.slice(0, 3).join(", ")}) reinforce ${input.targetRoleTitle}, and your active engineering builds provide verifiable proof once key gaps are closed.`,
        pivotComparison: `Switching roles reweights your roadmap immediately: closing ${input.missingSkills.slice(0, 2).join(" and ") || "advanced depth"} unlocks the largest jump in interview and opportunity match scores.`,
        thirtyDayPlan: [
          `Weeks 1-2: Focus on ${input.missingSkills[0] ?? "core role fundamentals"} with structured practice.`,
          `Week 3: Ship a measurable feature or test suite demonstrating ${input.missingSkills[1] ?? "architecture depth"}.`,
          `Week 4: Run 2 targeted mock interviews and update resume bullets for ${input.targetRoleTitle}.`,
        ],
      }),
    });

    return NextResponse.json({ insight: data, source });
  } catch {
    return NextResponse.json(
      { error: "Could not generate career recommendation right now." },
      { status: 500 }
    );
  }
}
