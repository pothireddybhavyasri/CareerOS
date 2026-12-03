import { NextResponse } from "next/server";
import { z } from "zod";
import { runCareerAgent } from "@/lib/ai/career-agent";
import { parseJsonRequest } from "@/lib/api/route-utils";

const agentRequestSchema = z.object({
  prompt: z.string().trim().min(2, "Ask a question or choose a quick prompt").max(1000),
  context: z.object({
    studentName: z.string().max(100),
    degree: z.string().max(120),
    year: z.string().max(40),
    targetRoleTitle: z.string().max(80),
    targetCompanies: z.array(z.string().max(80)).max(20),
    readinessScore: z.number().min(0).max(100),
    skills: z
      .array(z.object({ name: z.string().max(80), level: z.string().max(30) }))
      .max(60),
    topGaps: z
      .array(
        z.object({
          skillName: z.string().max(80),
          currentLevel: z.string().max(30),
          requiredLevel: z.string().max(30),
        })
      )
      .max(20),
    activeRoadmapNodes: z
      .array(
        z.object({
          id: z.string().max(80),
          title: z.string().max(120),
          status: z.string().max(30),
          estimatedHours: z.number().min(0).max(500),
        })
      )
      .max(30),
    projects: z
      .array(
        z.object({
          id: z.string().max(80),
          name: z.string().max(120),
          status: z.string().max(30),
          topImprovement: z.string().max(300).optional(),
        })
      )
      .max(20),
    applications: z
      .array(
        z.object({
          company: z.string().max(80),
          role: z.string().max(100),
          status: z.string().max(30),
          deadline: z.string().max(40),
        })
      )
      .max(30),
    topOpportunities: z
      .array(
        z.object({
          id: z.string().max(80),
          title: z.string().max(120),
          organization: z.string().max(100),
          matchPercentage: z.number().min(0).max(100),
        })
      )
      .max(20),
    recentInterviewAvg: z.number().min(0).max(100),
  }),
});

export async function POST(req: Request) {
  try {
    const parsed = await parseJsonRequest(
      req,
      agentRequestSchema,
      "Please provide a valid prompt and career context."
    );
    if (!parsed.ok) {
      return parsed.response;
    }

    const result = await runCareerAgent(parsed.data.prompt, parsed.data.context);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "AI Career Agent encountered a temporary error." },
      { status: 500 }
    );
  }
}
